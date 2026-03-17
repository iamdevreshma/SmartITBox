import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { submitStart, submitSuccess, resetContact } from '../store';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, ArrowRight } from 'lucide-react';
import './Contact.css';

const subjects = ['General Inquiry', 'Partnership', 'Support', 'Sales', 'Feedback', 'Other'];

const infoCards = [
  {
    icon: <Mail size={20} />,
    label: 'Email us',
    value: 'ceo@smartitbox.in',
    href: 'mailto:ceo@smartitbox.in',
    note: "We'll respond within 24 hours",
  },
  {
    icon: <Phone size={20} />,
    label: 'Call us',
    value: '+91 8178740797',
    href: 'tel:+918178740797',
    note: 'Mon–Fri from 9am to 5pm',
  },
  {
    icon: <MapPin size={20} />,
    label: 'Visit us',
    value: 'Noida, Sector 63',
    note: 'Block A Skytex, Plot 64, A Block, Sector 63, Noida',
  },
  {
    icon: <Clock size={20} />,
    label: 'Office hours',
    value: 'Monday – Friday',
    note: '9:00 AM – 6:00 PM IST',
  },
];

export default function Contact() {
  const dispatch = useDispatch();
  const { submitted, loading } = useSelector(s => s.contact);

  const [form, setForm] = useState({
    name: '', email: '', company: '', subject: '', message: '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email address';
    if (!form.subject) e.subject = 'Please select a subject';
    if (!form.message.trim()) e.message = 'Message is required';
    else if (form.message.trim().length < 10) e.message = 'Minimum 10 characters';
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
    dispatch(submitStart());
    setTimeout(() => dispatch(submitSuccess()), 1500);
  };

  if (submitted) {
    return (
      <main className="contact-page">
        <div className="success-screen">
          <CheckCircle size={64} color="#22c55e" />
          <h2>Message Sent!</h2>
          <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
          <button
            className="btn-primary"
            onClick={() => dispatch(resetContact())}
            style={{ display: 'inline-flex', gap: '8px', alignItems: 'center' }}
          >
            Send Another Message <ArrowRight size={16} />
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="contact-page">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Contact</span>
          </div>
          <div className="badge">Get in Touch</div>
          <h1>
            Contact Us<br />
            <span className="gradient-text">Let's Start Your Project</span>
          </h1>
          <p>
            Ready to transform your business with automation? Reach out to our team
            for a free consultation and discover how we can help you achieve your goals.
          </p>
          <a href="#contact-form" className="btn-primary">
            Schedule a Call <ArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* Main */}
      <section className="section contact-section" id="contact-form">
        <div className="container">
          <div className="contact-layout">

            {/* Info cards */}
            <div className="contact-info-col">
              <h3>Contact Information</h3>
              <div className="contact-cards">
                {infoCards.map((card, i) => (
                  <div key={i} className="contact-info-card">
                    <div className="ci-icon">{card.icon}</div>
                    <div>
                      <p className="ci-label">{card.label}</p>
                      {card.href
                        ? <a href={card.href} className="ci-value">{card.value}</a>
                        : <p className="ci-value">{card.value}</p>
                      }
                      <p className="ci-note">{card.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name <span className="required">*</span></label>
                  <input
                    type="text" name="name" value={form.name}
                    onChange={handleChange} placeholder="Your full name"
                    className={errors.name ? 'error' : ''}
                  />
                  {errors.name && <span className="error-msg">{errors.name}</span>}
                </div>
                <div className="form-group">
                  <label>Email Address <span className="required">*</span></label>
                  <input
                    type="email" name="email" value={form.email}
                    onChange={handleChange} placeholder="your@email.com"
                    className={errors.email ? 'error' : ''}
                  />
                  {errors.email && <span className="error-msg">{errors.email}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Company</label>
                  <input
                    type="text" name="company" value={form.company}
                    onChange={handleChange} placeholder="Your company name"
                  />
                </div>
                <div className="form-group">
                  <label>Subject <span className="required">*</span></label>
                  <select
                    name="subject" value={form.subject}
                    onChange={handleChange}
                    className={errors.subject ? 'error' : ''}
                  >
                    <option value="">Select a subject</option>
                    {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {errors.subject && <span className="error-msg">{errors.subject}</span>}
                </div>
              </div>

              <div className="form-group">
                <label>Message <span className="required">*</span></label>
                <textarea
                  name="message" value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project and what you'd like to achieve..."
                  rows={5}
                  className={errors.message ? 'error' : ''}
                />
                <div className="textarea-footer">
                  <span className="char-count">{form.message.length} / 10 min</span>
                </div>
                {errors.message && <span className="error-msg">{errors.message}</span>}
              </div>

              <p className="form-note">* Required fields</p>

              <button type="submit" className="btn-submit" disabled={loading}>
                {loading
                  ? <span className="spinner" />
                  : <><Send size={16} /> Send Message</>
                }
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
