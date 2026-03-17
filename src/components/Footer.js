import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Zap, MapPin, Phone, Mail, Send, ArrowRight } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = e => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(''); }
  };

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-grid">

            {/* Brand */}
            <div className="footer-brand">
              <Link to="/" className="footer-logo">
                <img src="https://www.smartitbox.in/logo2.png" alt="" />
              </Link>
              <p>
                We help businesses transform their operations with intelligent automation
                and custom software solutions. Empowering growth through technology innovation.
              </p>
              <div className="footer-socials">
                {['in', 'tw', 'fb', 'ig'].map((s, i) => (
                  <a key={i} href="#!" className="social-icon" aria-label={s}>{s}</a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-col">
              <h4>Quick Links</h4>
              <ul>
                {[
                  { to: '/', label: 'Home' },
                  { to: '/about', label: 'About Us' },
                  { to: '/certificate', label: 'Certificate' },
                  { to: '/contact', label: 'Contact' },
                ].map(l => (
                  <li key={l.to}>
                    <Link to={l.to}><ArrowRight size={12} />{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="footer-col">
              <h4>Services</h4>
              <ul>
                {[
                  'Google Sheets Automation',
                  'WhatsApp Integration',
                  'Web Development',
                  'Custom Software',
                  'Business Automation',
                ].map(s => (
                  <li key={s}>
                    <a href="#!"><ArrowRight size={12} />{s}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact + Newsletter */}
            <div className="footer-col">
              <h4>Get in Touch</h4>
              <div className="contact-items">
                <div className="contact-item">
                  <MapPin size={14} />
                  <span>Block A Skytex, Plot 64, A Block, Sector 63, Noida</span>
                </div>
                <div className="contact-item">
                  <Phone size={14} />
                  <a href="tel:+918178740797">+91 8178740797</a>
                </div>
                <div className="contact-item">
                  <Mail size={14} />
                  <a href="mailto:ceo@smartitbox.in">ceo@smartitbox.in</a>
                </div>
              </div>

              <h4 style={{ marginTop: '24px' }}>Stay Updated</h4>
              <p style={{ fontSize: '13px', color: '#555', marginBottom: '12px', lineHeight: '1.6' }}>
                Subscribe for the latest updates, tips, and insights on business automation.
              </p>
              {subscribed ? (
                <p style={{ fontSize: '13px', color: '#22c55e', fontWeight: '600' }}>
                  ✓ Thanks for subscribing!
                </p>
              ) : (
                <form className="subscribe-form" onSubmit={handleSubscribe}>
                  <input
                    type="email"
                    placeholder="Email address"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                  />
                  <button type="submit"><Send size={14} /></button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>© 2024 Smart ITBox. All rights reserved.</p>
          <div className="footer-legal">
            <Link to="/policies/privacy">Privacy Policy</Link>
            <Link to="/cookies">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
