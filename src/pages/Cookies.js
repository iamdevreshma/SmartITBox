import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, Settings, BarChart2, Shield, CheckCircle } from 'lucide-react';
import './Policy.css';

const cookieTypes = [
  {
    icon: <Shield size={20} />,
    title: 'Essential Cookies',
    required: true,
    desc: 'These cookies are necessary for the website to function and cannot be switched off. They are usually only set in response to actions you take such as setting privacy preferences, logging in, or filling in forms.',
    examples: ['Session management cookies', 'Authentication cookies', 'Security tokens', 'Load balancing cookies'],
  },
  {
    icon: <BarChart2 size={20} />,
    title: 'Analytics Cookies',
    required: false,
    desc: 'These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our site. They help us understand which pages are most popular and how visitors move around the site.',
    examples: ['Google Analytics cookies', 'Page view tracking', 'User behaviour analysis', 'Performance monitoring'],
  },
  {
    icon: <Settings size={20} />,
    title: 'Functional Cookies',
    required: false,
    desc: 'These cookies enable enhanced functionality and personalisation. They may be set by us or by third-party providers whose services we have added to our pages.',
    examples: ['Language preference cookies', 'UI customisation preferences', 'Remember login state', 'Form data retention'],
  },
];

export default function Cookies() {
  const [prefs, setPrefs] = useState({ analytics: true, functional: true });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <main>
      <section className="page-hero policy-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Cookie Policy</span>
          </div>
          <div className="badge"><Cookie size={13} /> Cookie Policy</div>
          <h1>Cookie Policy</h1>
          <p>
            Last updated: December 2024 &nbsp;·&nbsp; Learn how SMART ITBOX uses cookies
            and similar technologies on our website.
          </p>
        </div>
      </section>

      <section className="section policy-section">
        <div className="container">
          <div className="policy-layout">

            {/* Sidebar */}
            <div className="policy-toc">
              <div className="toc-card">
                <h4>Quick Navigation</h4>
                <ul>
                  <li><a href="#what-are"><span>1.</span>What Are Cookies</a></li>
                  <li><a href="#types"><span>2.</span>Types of Cookies</a></li>
                  <li><a href="#manage"><span>3.</span>Managing Cookies</a></li>
                  <li><a href="#preferences"><span>4.</span>Your Preferences</a></li>
                </ul>
              </div>

              {/* Live preferences widget */}
              <div className="cookie-widget">
                <h4><Settings size={16} /> Cookie Preferences</h4>
                <div className="cookie-toggle-group">
                  <div className="cookie-toggle">
                    <div>
                      <p><strong>Essential</strong></p>
                      <p>Always active</p>
                    </div>
                    <div className="toggle-on">ON</div>
                  </div>

                  <div className="cookie-toggle">
                    <div>
                      <p><strong>Analytics</strong></p>
                      <p>Performance tracking</p>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={prefs.analytics}
                        onChange={e => setPrefs(p => ({ ...p, analytics: e.target.checked }))}
                      />
                      <span className="toggle-track" />
                    </label>
                  </div>

                  <div className="cookie-toggle">
                    <div>
                      <p><strong>Functional</strong></p>
                      <p>Enhanced features</p>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={prefs.functional}
                        onChange={e => setPrefs(p => ({ ...p, functional: e.target.checked }))}
                      />
                      <span className="toggle-track" />
                    </label>
                  </div>
                </div>

                <button className="btn-save-prefs" onClick={handleSave}>
                  {saved
                    ? <><CheckCircle size={14} /> Saved!</>
                    : 'Save Preferences'
                  }
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="policy-content">
              <div className="policy-intro">
                <p>
                  This Cookie Policy explains how SMART ITBOX uses cookies and similar
                  tracking technologies when you visit our website. By continuing to use
                  our site, you consent to our use of cookies as described in this policy.
                </p>
              </div>

              <div id="what-are" className="policy-block">
                <div className="policy-block-header">
                  <div className="policy-icon"><Cookie size={20} /></div>
                  <h3>What Are Cookies?</h3>
                </div>
                <div className="policy-sub">
                  <p>
                    Cookies are small text files stored on your device when you visit a website.
                    They are widely used to make websites work more efficiently, provide a better
                    user experience, and give website owners information about how their site is
                    being used.
                  </p>
                  <p style={{ marginTop: '12px' }}>
                    Cookies can be "persistent" — stored on your computer until you delete them
                    or they expire — or "session" cookies that are deleted when you close your
                    browser.
                  </p>
                </div>
              </div>

              <div id="types" className="policy-block">
                <div className="policy-block-header">
                  <div className="policy-icon"><BarChart2 size={20} /></div>
                  <h3>Types of Cookies We Use</h3>
                </div>
                {cookieTypes.map((ct, i) => (
                  <div key={i} className="cookie-type-block">
                    <div className="ct-header">
                      <div className="ct-icon">{ct.icon}</div>
                      <div>
                        <h5>{ct.title}</h5>
                        {ct.required && <span className="required-badge">Required</span>}
                      </div>
                    </div>
                    <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.8', marginBottom: '12px' }}>
                      {ct.desc}
                    </p>
                    <div className="cookie-examples">
                      {ct.examples.map(ex => (
                        <div key={ex} className="cookie-example">
                          <CheckCircle size={13} color="#ff6b35" />
                          {ex}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div id="manage" className="policy-block">
                <div className="policy-block-header">
                  <div className="policy-icon"><Settings size={20} /></div>
                  <h3>Managing Your Cookies</h3>
                </div>
                <div className="policy-sub">
                  <p>
                    You can control and manage cookies in various ways. Please note that
                    removing or blocking cookies can impact your user experience and parts
                    of our website may no longer be fully accessible.
                  </p>
                  <p style={{ marginTop: '12px' }}>
                    Most browsers allow you to refuse to accept cookies and to delete
                    existing cookies. The methods for doing so vary from browser to browser
                    — please refer to your browser's help documentation for instructions.
                  </p>
                </div>
              </div>

              <div id="preferences" className="policy-block">
                <div className="policy-block-header">
                  <div className="policy-icon"><Shield size={20} /></div>
                  <h3>Your Preferences</h3>
                </div>
                <div className="policy-sub">
                  <p>
                    You can update your cookie preferences at any time using the preferences
                    panel on this page. Essential cookies cannot be disabled as they are
                    required for the website to function properly.
                  </p>
                  <p style={{ marginTop: '12px' }}>
                    For more information about our data practices, please read our{' '}
                    <Link to="/policies/privacy" style={{ color: '#ff6b35' }}>Privacy Policy</Link>.
                    If you have questions, contact us at{' '}
                    <a href="mailto:ceo@smartitbox.in" style={{ color: '#ff6b35' }}>
                      ceo@smartitbox.in
                    </a>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
