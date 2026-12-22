import express from 'express';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Doctor, Patient, Appointment } from './models.js';
import { seed } from './seed.js';

const app = express();
app.use(express.json({ limit: '20kb' }));

let ready;
function connect() {
  ready ??= (async () => {
    const missing = ['MONGODB_URI', 'JWT_SECRET', 'ADMIN_USERNAME', 'ADMIN_PASSWORD']
      .filter((k) => !process.env[k]);
    if (missing.length) throw new Error(`Missing environment variables: ${missing.join(', ')}`);
    await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
    await seed();
  })().catch((err) => {
    ready = undefined;
    throw err;
  });
  return ready;
}

app.use(async (req, res, next) => {
  await connect();
  next();
});

const fail = (res, code, message) => res.status(code).json({ error: message });
const text = (v, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

function signIn(res, user) {
  const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: '1d' });
  res.json({ token, user });
}

const requireRole = (...roles) => (req, res, next) => {
  try {
    const token = (req.headers.authorization || '').replace('Bearer ', '');
    req.user = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return fail(res, 401, 'Please sign in again.');
  }
  if (!roles.includes(req.user.role)) return fail(res, 403, 'You are not allowed to do this.');
  next();
};

const patientUser = (p) => ({ id: p.id, name: p.name, email: p.email, role: 'PATIENT' });

app.post('/api/auth/register', async (req, res) => {
  const name = text(req.body?.name);
  const email = text(req.body?.email).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  if (!name || !email.includes('@') || password.length < 6) {
    return fail(res, 400, 'Name, a valid email and a password of 6+ characters are required.');
  }
  if (await Patient.exists({ email })) return fail(res, 409, 'An account with this email already exists.');
  const patient = await Patient.create({
    name,
    email,
    phone: text(req.body.phone) || 'Not provided',
    passwordHash: await bcrypt.hash(password, 10),
  });
  signIn(res, patientUser(patient));
});

app.post('/api/auth/login', async (req, res) => {
  const identifier = text(req.body?.identifier);
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (req.body?.role === 'ADMIN') {
    if (identifier !== process.env.ADMIN_USERNAME || password !== process.env.ADMIN_PASSWORD) {
      return fail(res, 401, 'Invalid administrator username or password.');
    }
    return signIn(res, { id: 'admin-1', name: identifier, username: identifier, role: 'ADMIN' });
  }

  const patient = await Patient.findOne({ email: identifier.toLowerCase() });
  if (!patient || !(await bcrypt.compare(password, patient.passwordHash))) {
    return fail(res, 401, 'Invalid patient email or password.');
  }
  signIn(res, patientUser(patient));
});

app.get('/api/doctors', async (req, res) => {
  res.json(await Doctor.find().sort({ createdAt: 1 }));
});

app.post('/api/doctors', requireRole('ADMIN'), async (req, res) => {
  const b = req.body ?? {};
  const doc = {
    name: text(b.name),
    specialty: text(b.specialty),
    qualification: text(b.qualification),
    experience: Number(b.experience),
    fee: Number(b.fee),
    availability: text(b.availability),
    bio: text(b.bio, 500),
    room: text(b.room),
  };
  if (!doc.name || !doc.specialty || !doc.qualification || !(doc.experience >= 0) || !(doc.fee >= 0)) {
    return fail(res, 400, 'Please fill in all doctor details correctly.');
  }
  res.status(201).json(await Doctor.create(doc));
});

app.delete('/api/doctors/:id', requireRole('ADMIN'), async (req, res) => {
  await Doctor.deleteOne({ _id: req.params.id });
  res.status(204).end();
});

app.get('/api/appointments', requireRole('ADMIN', 'PATIENT'), async (req, res) => {
  const filter = req.user.role === 'ADMIN' ? {} : { patientId: req.user.id };
  res.json(await Appointment.find(filter).sort({ createdAt: -1 }));
});

app.post('/api/appointments', requireRole('PATIENT'), async (req, res) => {
  const date = text(req.body?.date);
  const timeSlot = text(req.body?.timeSlot);
  const doctor = await Doctor.findById(text(req.body?.doctorId));
  if (!doctor || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !timeSlot) {
    return fail(res, 400, 'Choose a doctor, date and time slot.');
  }
  if (await Appointment.exists({ doctorId: doctor.id, date, timeSlot, status: { $ne: 'Cancelled' } })) {
    return fail(res, 409, 'That time slot is already booked. Please choose another.');
  }
  const appointment = await Appointment.create({
    patientId: req.user.id,
    patientName: req.user.name,
    patientEmail: req.user.email,
    doctorId: doctor.id,
    doctorName: doctor.name,
    specialty: doctor.specialty,
    fee: doctor.fee,
    date,
    timeSlot,
    reason: text(req.body.reason, 500) || 'General consultation',
  });
  res.status(201).json(appointment);
});

app.patch('/api/appointments/:id', requireRole('ADMIN', 'PATIENT'), async (req, res) => {
  const status = req.body?.status;
  const isAdmin = req.user.role === 'ADMIN';
  const allowed = isAdmin ? ['Confirmed', 'Completed', 'Cancelled'] : ['Cancelled'];
  if (!allowed.includes(status)) return fail(res, 403, 'That status change is not allowed.');
  const filter = { _id: req.params.id, status: { $in: ['Pending', 'Confirmed'] } };
  if (!isAdmin) filter.patientId = req.user.id;
  const updated = await Appointment.findOneAndUpdate(filter, { status }, { returnDocument: 'after' });
  if (!updated) return fail(res, 404, 'Appointment not found or already closed.');
  res.json(updated);
});

app.use('/api', (req, res) => fail(res, 404, 'Not found.'));

app.use((err, req, res, next) => {
  console.error(err);
  fail(res, err.status || 500, err.status ? 'Invalid request.' : 'Server error. Check the server logs.');
});

export default app;
