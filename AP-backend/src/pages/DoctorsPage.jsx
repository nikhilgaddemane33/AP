import React, { useMemo, useState } from 'react';
import { X } from 'lucide-react';

const TIME_SLOTS = [
  '09:30 AM',
  '10:30 AM',
  '11:30 AM',
  '02:00 PM',
  '03:30 PM',
  '04:30 PM',
];

export default function DoctorsPage({
  doctors,
  session,
  navigate,
  onBookAppointment,
}) {
  const [searchInput, setSearchInput] = useState('');
  const [appliedQuery, setAppliedQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [detailsDoctor, setDetailsDoctor] = useState(null);
  const [bookingDoctor, setBookingDoctor] = useState(null);

  const [date, setDate] = useState('2026-12-24');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [reason, setReason] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState('');
  const [bookingError, setBookingError] = useState('');

  const specialties = useMemo(() => {
    const set = new Set(doctors.map((d) => d.specialty));
    return ['All', ...Array.from(set)];
  }, [doctors]);

  const filteredDoctors = useMemo(() => {
    const q = (appliedQuery || searchInput).trim().toLowerCase();
    return doctors.filter((doc) => {
      const matchesSpec =
        selectedSpecialty === 'All' || doc.specialty === selectedSpecialty;
      const matchesQuery =
        !q ||
        doc.name.toLowerCase().includes(q) ||
        doc.specialty.toLowerCase().includes(q) ||
        doc.qualification.toLowerCase().includes(q);
      return matchesSpec && matchesQuery;
    });
  }, [doctors, appliedQuery, searchInput, selectedSpecialty]);

  const handleSearch = (e) => {
    e.preventDefault();
    setAppliedQuery(searchInput);
  };

  const openBooking = (doctor) => {
    if (!session) {
      navigate('/login');
      return;
    }
    if (session.role === 'ADMIN') {
      alert('Admin accounts manage appointments. Please sign in as a Patient to book.');
      return;
    }
    setBookingSuccess('');
    setBookingError('');
    setReason('');
    setBookingDoctor(doctor);
  };

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    if (!bookingDoctor) return;
    setBookingError('');
    try {
      await onBookAppointment({
        doctor: bookingDoctor,
        date,
        timeSlot,
        reason: reason.trim() || 'General consultation',
      });
      setBookingSuccess(
        `Appointment booked with ${bookingDoctor.name} on ${date} at ${timeSlot}!`
      );
    } catch (err) {
      setBookingError(err.message);
    }
  };

  return (
    <div>
      <h1 className="page-title">Our Specialists</h1>
      <p className="page-subtitle">
        Choose from our experienced doctors and book your appointment online.
      </p>

      <form className="filter-bar" onSubmit={handleSearch}>
        <input
          type="text"
          className="form-input"
          placeholder="Search by name, specialty..."
          value={searchInput}
          onChange={(e) => {
            setSearchInput(e.target.value);
            setAppliedQuery(e.target.value);
          }}
        />

        <select
          className="form-select"
          value={selectedSpecialty}
          onChange={(e) => setSelectedSpecialty(e.target.value)}
          aria-label="Filter by specialization"
        >
          {specialties.map((spec) => (
            <option key={spec} value={spec}>
              {spec === 'All' ? 'All Specializations' : spec}
            </option>
          ))}
        </select>

        <button type="submit" className="btn btn-soft-sky">
          Search
        </button>
      </form>

      {filteredDoctors.length === 0 ? (
        <div className="panel" style={{ textAlign: 'center', padding: '2.5rem' }}>
          <p style={{ color: 'var(--text-muted)' }}>
            No specialists matched your search.
          </p>
        </div>
      ) : (
        <div className="doctors-grid">
          {filteredDoctors.map((doc) => (
            <article key={doc.id} className="doctor-card">
              <span className="specialty-pill">{doc.specialty}</span>
              <h2 className="doctor-name">{doc.name}</h2>
              <p className="doctor-qual">{doc.qualification}</p>

              <hr className="card-divider" />

              <div className="doctor-meta">
                <div>
                  <strong>Experience:</strong> {doc.experience} years
                </div>
                <div>
                  <strong>Consultation Fee:</strong> ₹{doc.fee}
                </div>
                <div>
                  <strong>Availability:</strong> {doc.availability}
                </div>
              </div>

              <div className="card-actions">
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setDetailsDoctor(doc)}
                >
                  View Details
                </button>
                <button
                  type="button"
                  className="btn btn-teal btn-sm"
                  onClick={() => openBooking(doc)}
                >
                  Book Appointment
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Doctor Details Modal */}
      {detailsDoctor && (
        <div
          className="modal-backdrop"
          onClick={() => setDetailsDoctor(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="specialty-pill" style={{ marginBottom: 0 }}>
                {detailsDoctor.specialty}
              </span>
              <button
                type="button"
                className="modal-close"
                onClick={() => setDetailsDoctor(null)}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <h2 className="doctor-name" style={{ fontSize: '1.35rem' }}>
              {detailsDoctor.name}
            </h2>
            <p className="doctor-qual" style={{ minHeight: 'auto', marginBottom: '1rem' }}>
              {detailsDoctor.qualification}
            </p>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-soft)', marginBottom: '1rem' }}>
              {detailsDoctor.bio}
            </p>
            <div className="doctor-meta" style={{ marginBottom: '1.25rem' }}>
              <div>
                <strong>Experience:</strong> {detailsDoctor.experience} years
              </div>
              <div>
                <strong>Consultation Fee:</strong> ₹{detailsDoctor.fee}
              </div>
              <div>
                <strong>Availability:</strong> {detailsDoctor.availability}
              </div>
              <div>
                <strong>Location:</strong> {detailsDoctor.room}
              </div>
            </div>
            <div className="card-actions">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setDetailsDoctor(null)}
              >
                Close
              </button>
              <button
                type="button"
                className="btn btn-teal"
                onClick={() => {
                  const doc = detailsDoctor;
                  setDetailsDoctor(null);
                  openBooking(doc);
                }}
              >
                Book Appointment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Book Appointment Modal */}
      {bookingDoctor && (
        <div
          className="modal-backdrop"
          onClick={() => setBookingDoctor(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                Book Appointment
              </h2>
              <button
                type="button"
                className="modal-close"
                onClick={() => setBookingDoctor(null)}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              Specialist: <strong>{bookingDoctor.name}</strong> ({bookingDoctor.specialty}) — Fee: ₹{bookingDoctor.fee}
            </p>

            {bookingSuccess ? (
              <div>
                <div className="form-success">{bookingSuccess}</div>
                <div className="card-actions">
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setBookingDoctor(null)}
                  >
                    Done
                  </button>
                  <button
                    type="button"
                    className="btn btn-teal"
                    onClick={() => {
                      setBookingDoctor(null);
                      navigate('/appointments');
                    }}
                  >
                    View My Appointments
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleConfirmBooking}>
                {bookingError && <div className="form-error">{bookingError}</div>}
                <div className="form-group">
                  <label className="form-label" htmlFor="book-date">
                    Preferred Date
                  </label>
                  <input
                    id="book-date"
                    type="date"
                    className="form-input"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="book-slot">
                    Time Slot
                  </label>
                  <select
                    id="book-slot"
                    className="form-select"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="book-reason">
                    Reason / Symptoms
                  </label>
                  <textarea
                    id="book-reason"
                    rows={3}
                    className="form-textarea"
                    placeholder="Briefly describe your symptoms or checkup reason..."
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                  />
                </div>

                <div className="card-actions">
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setBookingDoctor(null)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-gradient">
                    Confirm Booking
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
