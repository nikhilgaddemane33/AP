import React, { useState } from 'react';
import { ShieldAlert } from 'lucide-react';

export default function AdminDashboardPage({
  session,
  navigate,
  appointments,
  doctors,
  onUpdateStatus,
  onAddDoctor,
  onDeleteDoctor,
}) {
  const [activeTab, setActiveTab] = useState('appointments'); // 'appointments' | 'doctors'
  const [statusFilter, setStatusFilter] = useState('All');

  // Add Doctor form state
  const [docName, setDocName] = useState('');
  const [specialty, setSpecialty] = useState('Cardiology');
  const [qualification, setQualification] = useState('');
  const [experience, setExperience] = useState('8');
  const [fee, setFee] = useState('700');
  const [availability, setAvailability] = useState('Mon - Fri, 09:00 AM - 05:00 PM');
  const [formMsg, setFormMsg] = useState('');

  // Strict Admin Authorization Check
  if (!session || session.role !== 'ADMIN') {
    return (
      <div
        className="panel"
        style={{ maxWidth: 520, margin: '2rem auto', textAlign: 'center', padding: '2.25rem' }}
      >
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: '50%',
            background: 'var(--red-bg)',
            color: 'var(--red-text)',
            display: 'grid',
            placeItems: 'center',
            margin: '0 auto 1rem',
          }}
        >
          <ShieldAlert size={26} />
        </div>
        <h2 style={{ marginBottom: '0.4rem' }}>Admin Authorization Required</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.35rem', fontSize: '0.94rem' }}>
          This area is restricted to authorized hospital administrators only.
          Please sign in with admin credentials.
        </p>
        <button
          type="button"
          className="btn btn-gradient"
          onClick={() => navigate('/login')}
        >
          Go to Admin Login
        </button>
      </div>
    );
  }

  const pendingCount = appointments.filter((a) => a.status === 'Pending').length;
  const confirmedCount = appointments.filter((a) => a.status === 'Confirmed').length;

  const visibleAppointments =
    statusFilter === 'All'
      ? appointments
      : appointments.filter((a) => a.status === statusFilter);

  const handleCreateDoctor = (e) => {
    e.preventDefault();
    if (!docName.trim() || !qualification.trim()) return;
    onAddDoctor({
      name: docName.trim().startsWith('Dr.') ? docName.trim() : `Dr. ${docName.trim()}`,
      specialty,
      qualification: qualification.trim(),
      experience: Number(experience) || 5,
      fee: Number(fee) || 500,
      availability: availability.trim(),
      bio: `Specialist in ${specialty} at CarePulse Hospital.`,
      room: 'Block A, Room 105',
    });
    setDocName('');
    setQualification('');
    setFormMsg('Specialist added to directory.');
    setTimeout(() => setFormMsg(''), 3000);
  };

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
          <h1 className="page-title">Admin Dashboard</h1>
          <p className="page-subtitle" style={{ marginBottom: 0 }}>
            Authorized Administrator: <strong>{session.username}</strong>
          </p>
        </div>

        <div className="auth-tabs" style={{ marginBottom: 0, minWidth: 280 }}>
          <button
            type="button"
            className={`auth-tab ${activeTab === 'appointments' ? 'active' : ''}`}
            onClick={() => setActiveTab('appointments')}
          >
            Appointments ({appointments.length})
          </button>
          <button
            type="button"
            className={`auth-tab ${activeTab === 'doctors' ? 'active' : ''}`}
            onClick={() => setActiveTab('doctors')}
          >
            Doctors ({doctors.length})
          </button>
        </div>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-label">Total Appointments</div>
          <div className="kpi-value">{appointments.length}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Pending Approval</div>
          <div className="kpi-value" style={{ color: '#b45309' }}>
            {pendingCount}
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Confirmed Visits</div>
          <div className="kpi-value" style={{ color: 'var(--primary-blue)' }}>
            {confirmedCount}
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Active Specialists</div>
          <div className="kpi-value" style={{ color: 'var(--primary-teal)' }}>
            {doctors.length}
          </div>
        </div>
      </div>

      {activeTab === 'appointments' ? (
        <div className="panel">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.75rem',
              marginBottom: '1rem',
            }}
          >
            <h2 style={{ fontSize: '1.15rem', fontWeight: 700 }}>
              All Patient Appointments
            </h2>
            <select
              className="form-select"
              style={{ maxWidth: 180 }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Date &amp; Time</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Admin Actions</th>
                </tr>
              </thead>
              <tbody>
                {visibleAppointments.map((apt) => (
                  <tr key={apt.id}>
                    <td>
                      <strong>{apt.patientName}</strong>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        {apt.patientEmail}
                      </div>
                    </td>
                    <td>
                      {apt.doctorName}
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        {apt.specialty}
                      </div>
                    </td>
                    <td>
                      {apt.date}
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        {apt.timeSlot}
                      </div>
                    </td>
                    <td>{apt.reason}</td>
                    <td>
                      <span
                        className={`status-badge status-${apt.status.toLowerCase()}`}
                      >
                        {apt.status}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                        {apt.status === 'Pending' && (
                          <button
                            type="button"
                            className="btn btn-teal btn-sm"
                            onClick={() => onUpdateStatus(apt.id, 'Confirmed')}
                          >
                            Approve
                          </button>
                        )}
                        {(apt.status === 'Pending' || apt.status === 'Confirmed') && (
                          <button
                            type="button"
                            className="btn btn-soft-sky btn-sm"
                            onClick={() => onUpdateStatus(apt.id, 'Completed')}
                          >
                            Complete
                          </button>
                        )}
                        {apt.status !== 'Cancelled' && apt.status !== 'Completed' && (
                          <button
                            type="button"
                            className="btn btn-danger-soft btn-sm"
                            onClick={() => onUpdateStatus(apt.id, 'Cancelled')}
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
          <div className="panel">
            <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '1rem' }}>
              Add New Specialist
            </h2>
            {formMsg && <div className="form-success">{formMsg}</div>}
            <form onSubmit={handleCreateDoctor}>
              <div className="form-group">
                <label className="form-label">Doctor Name</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Dr. Kavita Rao"
                  value={docName}
                  onChange={(e) => setDocName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Specialization</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Cardiology"
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Qualification</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="MBBS, MD"
                  value={qualification}
                  onChange={(e) => setQualification(e.target.value)}
                  required
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div className="form-group">
                  <label className="form-label">Experience (yrs)</label>
                  <input
                    type="number"
                    className="form-input"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Fee (₹)</label>
                  <input
                    type="number"
                    className="form-input"
                    value={fee}
                    onChange={(e) => setFee(e.target.value)}
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Availability</label>
                <input
                  type="text"
                  className="form-input"
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-gradient" style={{ width: '100%' }}>
                Add Specialist
              </button>
            </form>
          </div>

          <div className="panel">
            <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '1rem' }}>
              Manage Specialists
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {doctors.map((doc) => (
                <div
                  key={doc.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.75rem 0.9rem',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-md)',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{doc.name}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      {doc.specialty} • ₹{doc.fee}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-danger-soft btn-sm"
                    onClick={() => onDeleteDoctor(doc.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
