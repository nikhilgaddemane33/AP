import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DoctorsPage from './pages/DoctorsPage';
import PatientAppointmentsPage from './pages/PatientAppointmentsPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import {
  getAppointments,
  getDoctors,
  getPatients,
  getSession,
  saveAppointments,
  saveDoctors,
  savePatients,
  saveSession,
} from './data/store';

export default function App() {
  const [currentPath, setCurrentPath] = useState(
    () => window.location.pathname || '/'
  );
  const [doctors, setDoctors] = useState(() => getDoctors());
  const [patients, setPatients] = useState(() => getPatients());
  const [appointments, setAppointments] = useState(() => getAppointments());
  const [session, setSession] = useState(() => getSession());

  useEffect(() => {
    const onPopState = () => setCurrentPath(window.location.pathname || '/');
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (path) => {
    if (path !== currentPath) {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLogin = (newSession) => {
    setSession(newSession);
    saveSession(newSession);
  };

  const handleLogout = () => {
    setSession(null);
    saveSession(null);
    navigate('/login');
  };

  const handleRegister = (patientData) => {
    const newPatient = {
      id: `pat-${Date.now()}`,
      ...patientData,
    };
    const updated = [...patients, newPatient];
    setPatients(updated);
    savePatients(updated);
    handleLogin({
      id: newPatient.id,
      name: newPatient.name,
      email: newPatient.email,
      role: 'PATIENT',
    });
  };

  const handleBookAppointment = ({ doctor, date, timeSlot, reason }) => {
    if (!session || session.role !== 'PATIENT') return;
    const newApt = {
      id: `apt-${Date.now()}`,
      patientId: session.id,
      patientName: session.name,
      patientEmail: session.email,
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      fee: doctor.fee,
      date,
      timeSlot,
      reason,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    const updated = [newApt, ...appointments];
    setAppointments(updated);
    saveAppointments(updated);
  };

  const handleUpdateAppointmentStatus = (aptId, status) => {
    const updated = appointments.map((apt) =>
      apt.id === aptId ? { ...apt, status } : apt
    );
    setAppointments(updated);
    saveAppointments(updated);
  };

  const handleAddDoctor = (docData) => {
    const newDoc = {
      id: `doc-${Date.now()}`,
      ...docData,
    };
    const updated = [...doctors, newDoc];
    setDoctors(updated);
    saveDoctors(updated);
  };

  const handleDeleteDoctor = (docId) => {
    const updated = doctors.filter((d) => d.id !== docId);
    setDoctors(updated);
    saveDoctors(updated);
  };

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return (
          <HomePage
            navigate={navigate}
            session={session}
            doctorsCount={doctors.length}
          />
        );
      case '/login':
        return (
          <LoginPage
            navigate={navigate}
            patients={patients}
            onLogin={handleLogin}
          />
        );
      case '/register':
        return (
          <RegisterPage
            navigate={navigate}
            patients={patients}
            onRegister={handleRegister}
          />
        );
      case '/doctors':
        return (
          <DoctorsPage
            doctors={doctors}
            session={session}
            navigate={navigate}
            onBookAppointment={handleBookAppointment}
          />
        );
      case '/appointments':
        return (
          <PatientAppointmentsPage
            session={session}
            appointments={appointments}
            navigate={navigate}
            onUpdateStatus={handleUpdateAppointmentStatus}
          />
        );
      case '/admin':
        return (
          <AdminDashboardPage
            session={session}
            navigate={navigate}
            appointments={appointments}
            doctors={doctors}
            onUpdateStatus={handleUpdateAppointmentStatus}
            onAddDoctor={handleAddDoctor}
            onDeleteDoctor={handleDeleteDoctor}
          />
        );
      default:
        return (
          <HomePage
            navigate={navigate}
            session={session}
            doctorsCount={doctors.length}
          />
        );
    }
  };

  return (
    <div className="app-shell">
      <Navbar
        currentPath={currentPath}
        navigate={navigate}
        session={session}
        onLogout={handleLogout}
      />
      <main className="main-content">{renderPage()}</main>
      <footer className="footer">
        CarePulse Hospital Appointment Management System © 2026
      </footer>
    </div>
  );
}
