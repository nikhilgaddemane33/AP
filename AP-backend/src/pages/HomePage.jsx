import React from 'react';
import { CalendarCheck, ShieldCheck, Stethoscope, Clock } from 'lucide-react';

export default function HomePage({ navigate, session, doctorsCount }) {
  return (
    <div>
      <section className="hero-card">
        <div>
          <div className="hero-badge">CarePulse Hospital Portal</div>
          <h1 className="hero-title">
            Trusted Healthcare &amp; Instant Appointment Booking
          </h1>
          <p className="hero-desc">
            Browse experienced specialists, check real-time consultation fees and
            availability, and book your hospital visit online in seconds.
          </p>
          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-gradient"
              onClick={() => navigate('/doctors')}
            >
              Browse Specialists
            </button>
            {!session && (
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => navigate('/login')}
              >
                Patient / Admin Login
              </button>
            )}
            {session?.role === 'PATIENT' && (
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => navigate('/appointments')}
              >
                My Appointments
              </button>
            )}
            {session?.role === 'ADMIN' && (
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => navigate('/admin')}
              >
                Open Admin Dashboard
              </button>
            )}
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat-box">
            <div className="stat-value">{doctorsCount}+</div>
            <div className="stat-label">Specialist Doctors</div>
          </div>
          <div className="stat-box">
            <div className="stat-value">6+</div>
            <div className="stat-label">Medical Departments</div>
          </div>
          <div className="stat-box">
            <div className="stat-value">24/7</div>
            <div className="stat-label">Online Booking</div>
          </div>
          <div className="stat-box">
            <div className="stat-value">100%</div>
            <div className="stat-label">Role-Protected Portal</div>
          </div>
        </div>
      </section>

      <section className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">
            <Stethoscope size={22} />
          </div>
          <h3>Verified Specialists</h3>
          <p>
            Search doctors by name or specialization and view qualifications,
            consultation fees, and clinic hours.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">
            <CalendarCheck size={22} />
          </div>
          <h3>Patient Appointment Portal</h3>
          <p>
            Patients can register, sign in, book preferred time slots, and track
            or cancel upcoming visits anytime.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">
            <ShieldCheck size={22} />
          </div>
          <h3>Admin Authorization</h3>
          <p>
            Dedicated hospital administrator login to approve appointments,
            update visit statuses, and manage specialists.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">
            <Clock size={22} />
          </div>
          <h3>Zero-Wait Scheduling</h3>
          <p>
            Pick a date and time slot that works for you with instant booking
            confirmation tracking.
          </p>
        </div>
      </section>
    </div>
  );
}
