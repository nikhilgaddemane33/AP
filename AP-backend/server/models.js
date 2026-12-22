import mongoose from 'mongoose';
import { randomUUID } from 'node:crypto';

function model(name, fields) {
  const schema = new mongoose.Schema(
    { _id: { type: String, default: () => randomUUID() }, ...fields },
    { timestamps: true, versionKey: false }
  );
  schema.set('toJSON', {
    transform: (_, ret) => {
      ret.id = ret._id;
      delete ret._id;
      delete ret.passwordHash;
      return ret;
    },
  });
  return mongoose.models[name] || mongoose.model(name, schema);
}

export const Doctor = model('Doctor', {
  name: String, specialty: String, qualification: String, experience: Number,
  fee: Number, availability: String, bio: String, room: String,
});

export const Patient = model('Patient', {
  name: String, email: { type: String, unique: true }, phone: String, passwordHash: String,
});

export const Appointment = model('Appointment', {
  patientId: String, patientName: String, patientEmail: String, doctorId: String,
  doctorName: String, specialty: String, fee: Number, date: String, timeSlot: String,
  reason: String, status: { type: String, default: 'Pending' },
});
