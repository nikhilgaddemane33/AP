import React from 'react';

export default function Navbar({ currentPath, navigate, session, onLogout }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="brand" onClick={() => navigate('/')}>
          <div className="brand-icon">+</div>
          <span>CarePulse Hospital</span>
        </div>

        <nav className="nav-links" aria-label="Primary Navigation">
          <button
            type="button"
            className={`nav-link ${currentPath === '/' ? 'active' : ''}`}
            onClick={() => navigate('/')}
          >
            Home
          </button>
          <button
            type="button"
            className={`nav-link ${currentPath === '/doctors' ? 'active' : ''}`}
            onClick={() => navigate('/doctors')}
          >
            Doctors
          </button>

          {session?.role === 'PATIENT' && (
            <button
              type="button"
              className={`nav-link ${currentPath === '/appointments' ? 'active' : ''}`}
              onClick={() => navigate('/appointments')}
            >
              My Appointments
            </button>
          )}

          {session?.role === 'ADMIN' && (
            <button
              type="button"
              className={`nav-link ${currentPath === '/admin' ? 'active' : ''}`}
              onClick={() => navigate('/admin')}
            >
              Admin Dashboard
            </button>
          )}
        </nav>

        <div className="nav-actions">
          {session ? (
            <>
              <span
                className={`role-badge ${
                  session.role === 'ADMIN' ? 'admin' : 'patient'
                }`}
              >
                {session.role}
              </span>
              <span className="user-name">{session.name}</span>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={onLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => navigate('/login')}
              >
                Login
              </button>
              <button
                type="button"
                className="btn btn-teal btn-sm"
                onClick={() => navigate('/register')}
              >
                Register
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
