import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerStart, registerSuccess, registerFailure, clearError } from '../store';
import { Eye, EyeOff, Zap, ArrowRight, Mail, Lock, User, Building, CheckCircle } from 'lucide-react';
import './Auth.css';

const industries = [
  'Technology', 'Manufacturing', 'Retail', 'Healthcare',
  'Finance', 'Education', 'Real Estate', 'Logistics', 'Other',
];

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, isLoggedIn } = useSelector(s => s.auth);

  const [form, setForm] = useState({
    name: '', email: '', company: '', industry: '',
    password: '', confirm: '', agree: false,
  });
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => { if (isLoggedIn) navigate('/'); }, [isLoggedIn, navigate]);
  useEffect(() => { return () => dispatch(clearError()); }, [dispatch]);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email address';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 8) e.password = 'Minimum 8 characters';
    if (!form.confirm) e.confirm = 'Please confirm your password';
    else if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    if (!form.agree) e.agree = 'You must accept the terms to continue';
    return e;
  };

  const handleChange = e => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm(prev => ({ ...prev, [e.target.name]: val }));
    if (errors[e.target.name]) setErrors(prev => ({ ...prev, [e.target.name]: '' }));
  };

  const getStrength = pwd => {
    if (!pwd) return 0;
    let s = 0;
    if (pwd.length >= 8) s++;
    if (/[A-Z]/.test(pwd)) s++;
    if (/[0-9]/.test(pwd)) s++;
    if (/[^A-Za-z0-9]/.test(pwd)) s++;
    return s;
  };

  const strength = getStrength(form.password);
  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'][strength];
  const strengthColor = ['', '#ef4444', '#f59e0b', '#3b82f6', '#22c55e'][strength];

  const handleSubmit = e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    dispatch(registerStart());
    setTimeout(() => {
      dispatch(registerSuccess({ name: form.name, email: form.email }));
    }, 1200);
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-left-content">
          <Link to="/" className="auth-logo">
            <img src="https://www.smartitbox.in/logo.png" alt="" />
          </Link>
          <h2>Start automating your<br />business today.</h2>
          <p>
            Get access to powerful automation tools used by 150+ businesses across India.
            No credit card required to get started.
          </p>
          <div className="auth-benefits">
            {[
              'Free consultation with our experts',
              'Custom automation solutions',
              '24/7 support after deployment',
              'Dedicated account manager',
            ].map((b, i) => (
              <div key={i} className="auth-benefit">
                <CheckCircle size={18} color="#22c55e" />
                <span>{b}</span>
              </div>
            ))}
          </div>
          <div className="auth-social-proof">
            <div className="asp-avatars">
              {['R', 'P', 'A', 'S', 'M'].map((l, i) => (
                <div key={i} className="asp-avatar">{l}</div>
              ))}
            </div>
            <p><strong>150+ businesses</strong> already using SMART ITBOX</p>
          </div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-wrap">
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <h1>Create Account</h1>
            <p style={{ color: '#666', marginTop: '8px', fontSize: '15px' }}>
              Start your automation journey today
            </p>
          </div>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-row-2">
              <div className="form-group">
                <label>Full Name <span style={{ color: '#ff6b35' }}>*</span></label>
                <div className="input-wrap">
                  <User size={16} />
                  <input
                    type="text" name="name" value={form.name}
                    onChange={handleChange} placeholder="Your full name"
                    className={errors.name ? 'error' : ''}
                  />
                </div>
                {errors.name && <span className="error-msg">{errors.name}</span>}
              </div>
              <div className="form-group">
                <label>Email Address <span style={{ color: '#ff6b35' }}>*</span></label>
                <div className="input-wrap">
                  <Mail size={16} />
                  <input
                    type="email" name="email" value={form.email}
                    onChange={handleChange} placeholder="your@email.com"
                    className={errors.email ? 'error' : ''}
                  />
                </div>
                {errors.email && <span className="error-msg">{errors.email}</span>}
              </div>
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label>Company <span style={{ color: '#555', fontSize: '12px' }}>(optional)</span></label>
                <div className="input-wrap">
                  <Building size={16} />
                  <input
                    type="text" name="company" value={form.company}
                    onChange={handleChange} placeholder="Company name"
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Industry <span style={{ color: '#555', fontSize: '12px' }}>(optional)</span></label>
                <div className="input-wrap">
                  <Building size={16} />
                  <select name="industry" value={form.industry} onChange={handleChange}>
                    <option value="">Select industry</option>
                    {industries.map(ind => (
                      <option key={ind} value={ind}>{ind}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="form-group">
              <label>Password <span style={{ color: '#ff6b35' }}>*</span></label>
              <div className="input-wrap">
                <Lock size={16} />
                <input
                  type={showPwd ? 'text' : 'password'}
                  name="password" value={form.password}
                  onChange={handleChange} placeholder="Min. 8 characters"
                  className={errors.password ? 'error' : ''}
                />
                <button type="button" className="pwd-toggle" onClick={() => setShowPwd(p => !p)}>
                  {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {form.password && (
                <div className="strength-bar">
                  <div className="strength-segments">
                    {[1, 2, 3, 4].map(n => (
                      <div
                        key={n}
                        className="seg"
                        style={{ background: n <= strength ? strengthColor : '#1a1a1a' }}
                      />
                    ))}
                  </div>
                  <span style={{ fontSize: '12px', color: strengthColor, minWidth: '36px' }}>
                    {strengthLabel}
                  </span>
                </div>
              )}
              {errors.password && <span className="error-msg">{errors.password}</span>}
            </div>

            <div className="form-group">
              <label>Confirm Password <span style={{ color: '#ff6b35' }}>*</span></label>
              <div className="input-wrap">
                <Lock size={16} />
                <input
                  type={showConfirm ? 'text' : 'password'}
                  name="confirm" value={form.confirm}
                  onChange={handleChange} placeholder="Repeat your password"
                  className={errors.confirm ? 'error' : ''}
                />
                <button type="button" className="pwd-toggle" onClick={() => setShowConfirm(p => !p)}>
                  {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.confirm && <span className="error-msg">{errors.confirm}</span>}
            </div>

            <div className="form-group">
              <label className="checkbox-label">
                <input type="checkbox" name="agree" checked={form.agree} onChange={handleChange} />
                <span>
                  I agree to the{' '}
                  <Link to="/policies/privacy" style={{ color: '#ff6b35' }}>Privacy Policy</Link>
                  {' '}and{' '}
                  <Link to="/cookies" style={{ color: '#ff6b35' }}>Cookie Policy</Link>
                </span>
              </label>
              {errors.agree && <span className="error-msg">{errors.agree}</span>}
            </div>

            <button type="submit" className="btn-auth" disabled={loading}>
              {loading
                ? <span className="spinner" />
                : <>Create Account <ArrowRight size={16} /></>
              }
            </button>
          </form>

          <p className="auth-switch">
            Already have an account?{' '}
            <Link to="/login">Sign in <ArrowRight size={13} /></Link>
          </p>
        </div>
      </div>
    </div>
  );
}
