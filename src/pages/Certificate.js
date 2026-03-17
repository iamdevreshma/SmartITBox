import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search, Award, CheckCircle, Shield,
  Star, Download, ExternalLink, Calendar, User
} from 'lucide-react';
import './Certificate.css';

const certificates = [
  {
    id: 'SIB-2024-001', name: 'Google Sheets Automation Professional',
    holder: 'Rajesh Kumar', date: '2024-01-15', level: 'Professional',
    skills: ['Google Apps Script', 'Data Automation', 'Dashboard Design'],
  },
  {
    id: 'SIB-2024-002', name: 'WhatsApp API Integration Expert',
    holder: 'Priya Sharma', date: '2024-02-20', level: 'Expert',
    skills: ['WhatsApp API', 'CRM Integration', 'Workflow Automation'],
  },
  {
    id: 'SIB-2023-010', name: 'Web Application Development',
    holder: 'Amit Patel', date: '2023-11-10', level: 'Advanced',
    skills: ['React.js', 'Node.js', 'REST APIs'],
  },
  {
    id: 'SIB-2023-015', name: 'Business Process Automation',
    holder: 'Sunita Singh', date: '2023-09-05', level: 'Professional',
    skills: ['Process Mapping', 'ERP Systems', 'Data Integration'],
  },
];

const statCards = [
  { icon: <Award size={26} />, count: '500+', label: 'Certificates Issued' },
  { icon: <CheckCircle size={26} />, count: '100%', label: 'Verification Rate' },
  { icon: <Shield size={26} />, count: 'ISO', label: 'Certified Process' },
  { icon: <Star size={26} />, count: '4.9/5', label: 'Holder Rating' },
];

const howSteps = [
  {
    num: '01', title: 'Enter Certificate ID',
    desc: 'Input the unique certificate ID found on your SMART ITBOX certificate document.',
  },
  {
    num: '02', title: 'Instant Verification',
    desc: 'Our system cross-references your input against our secure certificate database in real-time.',
  },
  {
    num: '03', title: 'View & Download',
    desc: 'View complete certificate details and download or share your verified certificate.',
  },
];

export default function Certificate() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const [searched, setSearched] = useState(false);

  const handleVerify = e => {
    e.preventDefault();
    setSearched(true);
    const found = certificates.find(
      c =>
        c.id.toLowerCase() === query.trim().toLowerCase() ||
        c.holder.toLowerCase().includes(query.trim().toLowerCase())
    );
    setResult(found || null);
  };

  const formatDate = dateStr =>
    new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <main className="certificate-page">

      {/* Hero */}
      <section className="page-hero cert-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Certificate</span>
          </div>
          <div className="badge"><Award size={13} /> Certificate Verification</div>
          <h1>
            Verify Your<br />
            <span className="gradient-text">SMART ITBOX Certificate</span>
          </h1>
          <p>
            Authenticate and validate certificates issued by SMART ITBOX. Enter your
            certificate ID or holder name to verify its authenticity instantly.
          </p>
        </div>
      </section>

      {/* Stats bar */}
      <div className="cert-stats-row">
        <div className="container">
          <div className="cert-stats">
            {statCards.map((s, i) => (
              <div key={i} className="cert-stat">
                <div className="cert-stat-icon">{s.icon}</div>
                <strong>{s.count}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Verify section */}
      <section className="section verify-section">
        <div className="container">
          <div className="verify-layout">

            {/* Left — form + result */}
            <div className="verify-left">
              <div className="badge" style={{ marginBottom: '16px' }}>Certificate Lookup</div>
              <h2>Verify Certificate<br />Authenticity</h2>
              <p style={{ color: '#888', marginTop: '12px', marginBottom: '32px', lineHeight: '1.8' }}>
                Enter the certificate ID (e.g., SIB-2024-001) or the certificate holder's
                name to verify its authenticity.
              </p>

              <form className="verify-form" onSubmit={handleVerify}>
                <div className="verify-input-wrap">
                  <Search size={18} />
                  <input
                    type="text"
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    placeholder="Enter Certificate ID or Holder Name..."
                  />
                </div>
                <button type="submit" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Shield size={16} /> Verify
                </button>
              </form>

              <p style={{ fontSize: '13px', color: '#444', marginTop: '10px' }}>
                Try:{' '}
                <span
                  style={{ color: '#ff6b35', cursor: 'pointer' }}
                  onClick={() => setQuery('SIB-2024-001')}
                >
                  SIB-2024-001
                </span>{' '}
                or{' '}
                <span
                  style={{ color: '#ff6b35', cursor: 'pointer' }}
                  onClick={() => setQuery('Priya')}
                >
                  Priya
                </span>
              </p>

              {/* Result */}
              {searched && result && (
                <div className="cert-result valid">
                  <div className="cert-result-header">
                    <CheckCircle size={24} color="#22c55e" />
                    <div>
                      <h4>Certificate Verified ✓</h4>
                      <p style={{ color: '#22c55e', fontSize: '13px' }}>This certificate is authentic and valid</p>
                    </div>
                  </div>
                  <div className="cert-details">
                    <div className="cert-detail-row">
                      <User size={14} />
                      <span className="cd-label">Holder:</span>
                      <span className="cd-value">{result.holder}</span>
                    </div>
                    <div className="cert-detail-row">
                      <Award size={14} />
                      <span className="cd-label">Certificate:</span>
                      <span className="cd-value">{result.name}</span>
                    </div>
                    <div className="cert-detail-row">
                      <Shield size={14} />
                      <span className="cd-label">ID:</span>
                      <span className="cd-value">{result.id}</span>
                    </div>
                    <div className="cert-detail-row">
                      <Calendar size={14} />
                      <span className="cd-label">Issued:</span>
                      <span className="cd-value">{formatDate(result.date)}</span>
                    </div>
                    <div className="cert-detail-row">
                      <Star size={14} />
                      <span className="cd-label">Level:</span>
                      <span className="cd-value level-badge">{result.level}</span>
                    </div>
                  </div>
                  <div className="cert-skills">
                    <p className="skills-label">Skills Verified</p>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {result.skills.map(s => <span key={s} className="skill-tag">{s}</span>)}
                    </div>
                  </div>
                  <div className="cert-actions">
                    <button className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', padding: '10px 16px' }}>
                      <Download size={14} /> Download
                    </button>
                    <button className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', padding: '10px 16px' }}>
                      <ExternalLink size={14} /> Share
                    </button>
                  </div>
                </div>
              )}

              {searched && !result && (
                <div className="cert-result invalid">
                  <Shield size={24} color="#ef4444" />
                  <div>
                    <h4>Certificate Not Found</h4>
                    <p style={{ color: '#888', fontSize: '14px', marginTop: '6px' }}>
                      No certificate found for "<strong style={{ color: '#ccc' }}>{query}</strong>".
                      Please check the ID and try again.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Right — recent certs list */}
            <div className="verify-right">
              <h3 style={{ marginBottom: '20px' }}>Recently Issued Certificates</h3>
              <div className="cert-list">
                {certificates.map((c, i) => (
                  <div
                    key={i}
                    className="cert-list-item card"
                    onClick={() => setQuery(c.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="cert-list-icon"><Award size={20} /></div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="cert-list-top">
                        <h5>{c.name}</h5>
                        <span className="valid-badge">Valid</span>
                      </div>
                      <p className="cert-list-sub">{c.holder} · {c.id}</p>
                      <p className="cert-list-date">
                        {new Date(c.date).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section how-section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div className="badge">How It Works</div>
            <h2 style={{ marginTop: '12px' }}>Certificate Verification Process</h2>
          </div>
          <div className="grid-3">
            {howSteps.map((step, i) => (
              <div key={i} className="card how-card">
                <div className="how-num">{step.num}</div>
                <h4 style={{ marginBottom: '10px' }}>{step.title}</h4>
                <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.7' }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
