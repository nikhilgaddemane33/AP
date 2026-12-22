import React, { useState } from 'react';
import { Shield, User } from 'lucide-react';
import { ADMIN_CREDENTIALS } from '../data/store';

export default function LoginPage({ navigate, patients, onLogin }) {
  const [loginMode, setLoginMode] = useState('PATIENT'); // 'PATIENT' | 'ADMIN'
  const [emailOrUsername, setEmailOrUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleModeSwitch = (mode) => {
    setLoginMode(mode);
    setEmailOrUsername('');
    setPassword('');
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const identifier = emailOrUsername.trim();
    if (!identifier || !password) {
      setError('Please enter your credentials to continue.');
      return;
    }

    if (loginMode === 'ADMIN') {
      if (
        identifier === ADMIN_CREDENTIALS.username &&
        password === ADMIN_CREDENTIALS.password
      ) {
        onLogin({
          id: 'admin-1',
          name: 'admin12',
          username: 'admin12',
          role: 'ADMIN',
        });
        navigate('/admin');
      } else {
        setError('Invalid administrator username or password.');
      }
      return;
    }

    // Patient login (supports email or registered name)
    const matched = patients.find(
      (p) =>
        (p.email.toLowerCase() === identifier.toLowerCase() ||
          p.name.toLowerCase() === identifier.toLowerCase()) &&
        p.password === password
    );

    if (!matched) {
      setError('Invalid patient email/username or password.');
      return;
    }

    onLogin({
      id: matched.id,
      name: matched.name,
      email: matched.email,
      role: 'PATIENT',
    });
    navigate('/doctors');
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h1 className="auth-title">Sign In</h1>
        <p className="auth-subtitle">
          {loginMode === 'PATIENT'
            ? 'Login as a Patient to book and manage appointments.'
            : 'Login as a Hospital Administrator with admin authorization.'}
        </p>

        <div className="auth-tabs" role="tablist" aria-label="Login Role">
          <button
            type="button"
            role="tab"
            aria-selected={loginMode === 'PATIENT'}
            className={`auth-tab ${loginMode === 'PATIENT' ? 'active' : ''}`}
            onClick={() => handleModeSwitch('PATIENT')}
          >
            <User size={16} />
            Patient Login
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={loginMode === 'ADMIN'}
            className={`auth-tab ${loginMode === 'ADMIN' ? 'active' : ''}`}
            onClick={() => handleModeSwitch('ADMIN')}
          >
            <Shield size={16} />
            Admin Login
          </button>
        </div>

        {error && <div className="form-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="login-identifier">
              {loginMode === 'ADMIN' ? 'Admin Username' : 'Email Address'}
            </label>
            <input
              id="login-identifier"
              type={loginMode === 'ADMIN' ? 'text' : 'text'}
              className="form-input"
              placeholder={
                loginMode === 'ADMIN'
                  ? 'Enter admin username'
                  : 'Enter your email'
              }
              value={emailOrUsername}
              onChange={(e) => setEmailOrUsername(e.target.value)}
              autoComplete="username"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="login-password">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              className="form-input"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>

          <button
            type="submit"
            className="btn btn-gradient"
            style={{ width: '100%', padding: '0.72rem 1.25rem', marginTop: '0.35rem' }}
          >
            {loginMode === 'ADMIN' ? 'Login as Admin' : 'Login'}
          </button>
        </form>

        {loginMode === 'PATIENT' ? (
          <>
            <p className="auth-footer-text">
              New patient?{' '}
              <button
                type="button"
                className="auth-link"
                onClick={() => navigate('/register')}
              >
                Create an account
              </button>
            </p>
            <div className="demo-hint">
              <strong>Demo Patient:</strong> <code>tan@carepulse.com</code> /{' '}
              <code>patient123</code>
            </div>
          </>
        ) : (
          <div className="demo-hint">
            <strong>Admin Authorization:</strong> Restricted to hospital
            administrators only.
          </div>
        )}
      </div>
    </div>
  );
}
