import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginStart, loginSuccess, loginFailure, clearError } from '../store';
import { Eye, EyeOff, Zap, ArrowRight, Mail, Lock } from 'lucide-react';
import './Auth.css';

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, isLoggedIn } = useSelector(s => s.auth);
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => { if (isLoggedIn) navigate('/'); }, [isLoggedIn, navigate]);
  useEffect(() => { return () => dispatch(clearError()); }, [dispatch]);

  const validate = () => {
    const e = {};
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email address';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Minimum 6 characters';
    return e;
  };

  const handleChange = e => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors(prev => ({ ...prev, [e.target.name]: '' }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    dispatch(loginStart());
    setTimeout(() => {
      if (form.email === 'demo@smartitbox.in' && form.password === 'demo123') {
        dispatch(loginSuccess({ name: 'Demo User', email: form.email }));
      } else {
        dispatch(loginFailure('Invalid credentials. Try demo@smartitbox.in / demo123'));
      }
    }, 1200);
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-left-content">
          <Link to="/" className="auth-logo">
            <img src="https://www.smartitbox.in/logo.png" alt="" />
          </Link>
          <h2>Automate your business,<br />amplify your growth.</h2>
          <p>Join 150+ businesses using SMART ITBOX to streamline operations with intelligent automation solutions.</p>
          <div className="auth-features">
            {[
              'Google Sheets Automation',
              'WhatsApp API Integration',
              'Custom Web Applications',
              'Real-time Dashboards',
            ].map(f => (
              <div key={f} className="auth-feature">
                <span className="af-dot" />{f}
              </div>
            ))}
          </div>
          <div className="auth-testimonial">
            <p>"SMART ITBOX saved us 40+ hours per week in manual data entry alone."</p>
            <div className="at-author">
              <div className="at-avatar">R</div>
              <div>
                <strong>Rohit Mehta</strong>
                <span>Operations Manager, Delhi</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-wrap">
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <h1>Welcome Back</h1>
            <p style={{ color: '#666', marginTop: '8px', fontSize: '15px' }}>
              Sign in to your SMART ITBOX account
            </p>
          </div>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label>Email Address</label>
              <div className="input-wrap">
                <Mail size={16} />
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className={errors.email ? 'error' : ''}
                />
              </div>
              {errors.email && <span className="error-msg">{errors.email}</span>}
            </div>

            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label>Password</label>
                <a href="#!" style={{ fontSize: '13px', color: '#ff6b35' }}>Forgot password?</a>
              </div>
              <div className="input-wrap">
                <Lock size={16} />
                <input
                  type={showPwd ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={errors.password ? 'error' : ''}
                />
                <button type="button" className="pwd-toggle" onClick={() => setShowPwd(p => !p)}>
                  {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <span className="error-msg">{errors.password}</span>}
            </div>

            <button type="submit" className="btn-auth" disabled={loading}>
              {loading ? <span className="spinner" /> : <>Sign In <ArrowRight size={16} /></>}
            </button>
          </form>

          <div className="auth-divider"><span>or continue with</span></div>

          <div className="demo-hint">
            <p>Demo: <code>demo@smartitbox.in</code> / <code>demo123</code></p>
          </div>

          <p className="auth-switch">
            Don't have an account?{' '}
            <Link to="/register">Create one <ArrowRight size={13} /></Link>
          </p>
        </div>
      </div>
    </div>
  );
}
