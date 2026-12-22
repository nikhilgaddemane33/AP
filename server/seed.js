import bcrypt from 'bcryptjs';
import { Appointment, Doctor, Patient } from './models.js';

const INITIAL_DOCTORS = [
  {
    id: 'doc-1',
    name: 'Dr. Aarav Sharma',
    specialty: 'Cardiology',
    qualification: 'MD, DM (Cardiology)',
    experience: 15,
    fee: 900,
    availability: 'Mon - Fri, 09:00 AM - 05:00 PM',
    bio: 'Senior Interventional Cardiologist specializing in preventive cardiology, echocardiography, and complex coronary care.',
    room: 'Block A, Room 204',
  },
  {
    id: 'doc-2',
    name: 'Dr. Priya Nair',
    specialty: 'Dermatology',
    qualification: 'MBBS, MD (Dermatology)',
    experience: 9,
    fee: 600,
    availability: 'Mon - Sat, 10:00 AM - 04:00 PM',
    bio: 'Clinical and cosmetic dermatologist experienced in eczema, acne management, allergies, and skin rejuvenation.',
    room: 'Block B, Room 108',
  },
  {
    id: 'doc-3',
    name: 'Dr. Vikram Mehta',
    specialty: 'Orthopedics',
    qualification: 'MS (Orthopedics), Fellowship in Joint Replacement',
    experience: 16,
    fee: 750,
    availability: 'Tue - Sat, 09:00 AM - 05:00 PM',
    bio: 'Orthopedic surgeon focused on sports injuries, arthroscopy, spine care, and minimally invasive joint replacement.',
    room: 'Block C, Room 302',
  },
  {
    id: 'doc-4',
    name: 'Dr. Ananya Verma',
    specialty: 'Pediatrics',
    qualification: 'MBBS, MD (Pediatrics)',
    experience: 11,
    fee: 550,
    availability: 'Mon - Sat, 09:30 AM - 04:30 PM',
    bio: 'Dedicated pediatrician providing newborn care, immunizations, growth monitoring, and childhood respiratory care.',
    room: 'Block A, Room 112',
  },
  {
    id: 'doc-5',
    name: 'Dr. Rohan Kulkarni',
    specialty: 'Neurology',
    qualification: 'MD, DM (Neurology)',
    experience: 13,
    fee: 950,
    availability: 'Mon - Fri, 10:00 AM - 06:00 PM',
    bio: 'Consultant neurologist treating migraines, epilepsy, stroke rehabilitation, and peripheral nerve disorders.',
    room: 'Block B, Room 315',
  },
  {
    id: 'doc-6',
    name: 'Dr. Meera Iyer',
    specialty: 'General Medicine',
    qualification: 'MBBS, MD (Internal Medicine)',
    experience: 12,
    fee: 500,
    availability: 'Mon - Sat, 08:30 AM - 03:30 PM',
    bio: 'Internal medicine specialist managing diabetes, hypertension, thyroid disorders, and preventive health checkups.',
    room: 'Block A, Room 101',
  },
];

export async function seed() {
  if (!(await Doctor.exists({}))) {
    await Doctor.bulkWrite(
      INITIAL_DOCTORS.map(({ id, ...doc }) => ({
        updateOne: { filter: { _id: id }, update: { $setOnInsert: doc }, upsert: true },
      }))
    );
  }
  await Patient.updateOne(
    { email: 'tan@carepulse.com' },
    {
      $setOnInsert: {
        _id: 'pat-1',
        name: 'tan',
        phone: '+91 98765 43210',
        passwordHash: await bcrypt.hash('patient123', 10),
      },
    },
    { upsert: true }
  );

  // Fixed ids, so a cancelled sample stays cancelled after a restart.
  const samples = [
    ['apt-1001', 'doc-1', 'Dr. Aarav Sharma', 'Cardiology', 900, '2026-12-24', '10:30 AM', 'Routine cardiac checkup and ECG review', 'Confirmed'],
    ['apt-1002', 'doc-2', 'Dr. Priya Nair', 'Dermatology', 600, '2026-12-26', '11:30 AM', 'Seasonal skin allergy consultation', 'Pending'],
  ];
  for (const [id, doctorId, doctorName, specialty, fee, date, timeSlot, reason, status] of samples) {
    await Appointment.updateOne(
      { _id: id },
      {
        $setOnInsert: {
          patientId: 'pat-1', patientName: 'tan', patientEmail: 'tan@carepulse.com',
          doctorId, doctorName, specialty, fee, date, timeSlot, reason, status,
        },
      },
      { upsert: true }
    );
  }
}
