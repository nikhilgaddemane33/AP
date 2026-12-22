import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DoctorsPage from './pages/DoctorsPage';
import PatientAppointmentsPage from './pages/PatientAppointmentsPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import { api, getSession, saveSession } from './api/client';

export default function App() {
  const [currentPath, setCurrentPath] = useState(
    () => window.location.pathname || '/'
  );
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [session, setSession] = useState(() => getSession()?.user ?? null);
  const [error, setError] = useState('');

  const showError = (err) => {
    if (err.status === 401) {
      setSession(null);
      saveSession(null);
    }
    setError(err.message);
  };

  useEffect(() => {
    api('/doctors').then(setDoctors).catch(showError);
  }, []);

  useEffect(() => {
    setAppointments([]);
    if (session) api('/appointments').then(setAppointments).catch(showError);
  }, [session, currentPath]);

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

  const startSession = ({ token, user }) => {
    saveSession({ token, user });
    setSession(user);
    setError('');
  };

  const handleLogin = async (role, identifier, password) => {
    startSession(await api('/auth/login', 'POST', { role, identifier, password }));
  };

  const handleRegister = async (patientData) => {
    startSession(await api('/auth/register', 'POST', patientData));
  };

  const handleLogout = () => {
    setSession(null);
    saveSession(null);
    navigate('/login');
  };

  const handleBookAppointment = async ({ doctor, date, timeSlot, reason }) => {
    const created = await api('/appointments', 'POST', {
      doctorId: doctor.id,
      date,
      timeSlot,
      reason,
    });
    setAppointments((list) => [created, ...list]);
  };

  const handleUpdateAppointmentStatus = async (id, status) => {
    try {
      const updated = await api(`/appointments/${id}`, 'PATCH', { status });
      setAppointments((list) => list.map((a) => (a.id === id ? updated : a)));
      setError('');
    } catch (err) {
      showError(err);
    }
  };

  const handleAddDoctor = async (docData) => {
    try {
      const created = await api('/doctors', 'POST', docData);
      setDoctors((list) => [...list, created]);
      setError('');
    } catch (err) {
      showError(err);
    }
  };

  const handleDeleteDoctor = async (id) => {
    try {
      await api(`/doctors/${id}`, 'DELETE');
      setDoctors((list) => list.filter((d) => d.id !== id));
      setError('');
    } catch (err) {
      showError(err);
    }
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
            onLogin={handleLogin}
          />
        );
      case '/register':
        return (
          <RegisterPage
            navigate={navigate}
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
      <main className="main-content">
        {error && <div className="form-error">{error}</div>}
        {renderPage()}
      </main>
      <footer className="footer">
        CarePulse Hospital Appointment Management System © 2026
      </footer>
    </div>
  );
}
