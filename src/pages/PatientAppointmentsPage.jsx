import React from 'react';

export default function PatientAppointmentsPage({
  session,
  appointments,
  navigate,
  onUpdateStatus,
}) {
  if (!session || session.role !== 'PATIENT') {
    return (
      <div className="panel" style={{ maxWidth: 520, margin: '2rem auto', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '0.5rem' }}>Patient Login Required</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
          Please sign in with a patient account to view your appointments.
        </p>
        <button
          type="button"
          className="btn btn-gradient"
          onClick={() => navigate('/login')}
        >
          Go to Login
        </button>
      </div>
    );
  }

  const myAppointments = appointments.filter(
    (a) => a.patientId === session.id
  );

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '1.5rem',
        }}
      >
        <div>
          <h1 className="page-title">My Appointments</h1>
          <p className="page-subtitle" style={{ marginBottom: 0 }}>
            Track your scheduled consultations and status updates.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-teal"
          onClick={() => navigate('/doctors')}
        >
          + Book New Appointment
        </button>
      </div>

      <div className="panel">
        {myAppointments.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
              You have not booked any appointments yet.
            </p>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => navigate('/doctors')}
            >
              Browse Doctors
            </button>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Doctor</th>
                  <th>Specialty</th>
                  <th>Date &amp; Time</th>
                  <th>Reason</th>
                  <th>Fee</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {myAppointments.map((apt) => (
                  <tr key={apt.id}>
                    <td>
                      <strong>{apt.doctorName}</strong>
                    </td>
                    <td>{apt.specialty}</td>
                    <td>
                      {apt.date} <br />
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                        {apt.timeSlot}
                      </span>
                    </td>
                    <td>{apt.reason}</td>
                    <td>₹{apt.fee}</td>
                    <td>
                      <span
                        className={`status-badge status-${apt.status.toLowerCase()}`}
                      >
                        {apt.status}
                      </span>
                    </td>
                    <td>
                      {(apt.status === 'Pending' || apt.status === 'Confirmed') && (
                        <button
                          type="button"
                          className="btn btn-danger-soft btn-sm"
                          onClick={() => onUpdateStatus(apt.id, 'Cancelled')}
                        >
                          Cancel
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
