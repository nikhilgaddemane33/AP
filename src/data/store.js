const STORAGE_KEYS = {
  DOCTORS: 'carepulse_doctors_v1',
  PATIENTS: 'carepulse_patients_v1',
  APPOINTMENTS: 'carepulse_appointments_v1',
  SESSION: 'carepulse_session_v1',
};

export const ADMIN_CREDENTIALS = {
  username: 'admin12',
  password: 'admin@123',
};

export const INITIAL_DOCTORS = [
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

const INITIAL_PATIENTS = [
  {
    id: 'pat-1',
    name: 'tan',
    email: 'tan@carepulse.com',
    phone: '+91 98765 43210',
    password: 'patient123',
  },
];

const INITIAL_APPOINTMENTS = [
  {
    id: 'apt-1001',
    patientId: 'pat-1',
    patientName: 'tan',
    patientEmail: 'tan@carepulse.com',
    doctorId: 'doc-1',
    doctorName: 'Dr. Aarav Sharma',
    specialty: 'Cardiology',
    fee: 900,
    date: '2026-12-24',
    timeSlot: '10:30 AM',
    reason: 'Routine cardiac checkup and ECG review',
    status: 'Confirmed',
    createdAt: '2026-12-22T09:00:00.000Z',
  },
  {
    id: 'apt-1002',
    patientId: 'pat-1',
    patientName: 'tan',
    patientEmail: 'tan@carepulse.com',
    doctorId: 'doc-2',
    doctorName: 'Dr. Priya Nair',
    specialty: 'Dermatology',
    fee: 600,
    date: '2026-12-26',
    timeSlot: '11:30 AM',
    reason: 'Seasonal skin allergy consultation',
    status: 'Pending',
    createdAt: '2026-12-22T10:30:00.000Z',
  },
];

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getDoctors() {
  const existing = readJson(STORAGE_KEYS.DOCTORS, null);
  if (!existing) {
    writeJson(STORAGE_KEYS.DOCTORS, INITIAL_DOCTORS);
    return INITIAL_DOCTORS;
  }
  return existing;
}

export function saveDoctors(doctors) {
  writeJson(STORAGE_KEYS.DOCTORS, doctors);
}

export function getPatients() {
  const existing = readJson(STORAGE_KEYS.PATIENTS, null);
  if (!existing) {
    writeJson(STORAGE_KEYS.PATIENTS, INITIAL_PATIENTS);
    return INITIAL_PATIENTS;
  }
  return existing;
}

export function savePatients(patients) {
  writeJson(STORAGE_KEYS.PATIENTS, patients);
}

export function getAppointments() {
  const existing = readJson(STORAGE_KEYS.APPOINTMENTS, null);
  if (!existing) {
    writeJson(STORAGE_KEYS.APPOINTMENTS, INITIAL_APPOINTMENTS);
    return INITIAL_APPOINTMENTS;
  }
  return existing;
}

export function saveAppointments(appointments) {
  writeJson(STORAGE_KEYS.APPOINTMENTS, appointments);
}

export function getSession() {
  return readJson(STORAGE_KEYS.SESSION, null);
}

export function saveSession(session) {
  if (!session) {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
  } else {
    writeJson(STORAGE_KEYS.SESSION, session);
  }
}
