import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Linkedin, Twitter, Globe, ArrowRight } from 'lucide-react';
import './Team.css';

const leaders = [
  {
    name: 'Alexandra Chen', role: 'Chief Executive Officer', location: 'San Francisco, CA',
    bio: 'Former Google executive with 15+ years in technology leadership, specializing in scaling high-growth companies.',
    tags: ['Digital Transformation', 'Growth Strategy', 'Enterprise Leadership'], init: 'AC',
  },
  {
    name: 'Marcus Rodriguez', role: 'Chief Technology Officer', location: 'Boston, MA',
    bio: 'AI and machine learning pioneer with background at MIT and OpenAI. Built scalable platforms serving millions.',
    tags: ['Artificial Intelligence', 'Cloud Architecture', 'Scalability'], init: 'MR',
  },
  {
    name: 'Sarah Johnson', role: 'Chief Marketing Officer', location: 'New York, NY',
    bio: 'Award-winning marketer with experience at Apple and Nike. Specializes in brand building and market strategies.',
    tags: ['Brand Strategy', 'Growth Marketing', 'Digital Advertising'], init: 'SJ',
  },
  {
    name: 'David Park', role: 'Chief Financial Officer', location: 'Chicago, IL',
    bio: 'Former investment banker with expertise in financial strategy, M&A, and IPO preparation across tech industries.',
    tags: ['Financial Strategy', 'M&A', 'Investor Relations'], init: 'DP',
  },
  {
    name: 'Michaela Schmidt', role: 'Chief Operations Officer', location: 'Seattle, WA',
    bio: 'Operations expert with background in manufacturing and logistics, optimizing processes for efficiency.',
    tags: ['Operations Management', 'Supply Chain', 'Process Optimization'], init: 'MS',
  },
  {
    name: 'James Wilson', role: 'Chief Product Officer', location: 'Austin, TX',
    bio: 'Product visionary with experience at Microsoft and Adobe, specializing in user-centric design.',
    tags: ['Product Strategy', 'UX Design', 'Innovation'], init: 'JW',
  },
];

const departments = [
  { name: 'Engineering', count: 8 },
  { name: 'Design', count: 4 },
  { name: 'Operations', count: 5 },
  { name: 'Marketing', count: 3 },
  { name: 'Sales', count: 4 },
  { name: 'Support', count: 3 },
];

export default function Team() {
  return (
    <main>
      {/* Hero */}
      <section className="page-hero team-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/about">About</Link>
            <span>/</span>
            <span>Team</span>
          </div>
          <div className="badge">Leadership Team</div>
          <h1>
            Meet Our<br />
            <span className="gradient-text">Executive Leadership</span>
          </h1>
          <p>
            Guided by industry veterans and innovative thinkers who combine decades of
            experience with forward-thinking strategies.
          </p>
        </div>
      </section>

      {/* Departments */}
      <section className="section dept-section">
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center' }}>
            <div className="badge">Our Departments</div>
            <h2 style={{ marginTop: '12px' }}>A Team of Experts</h2>
            <p className="sub" style={{ margin: '16px auto 0' }}>
              Our multidisciplinary team brings together experts from various fields to
              deliver exceptional results.
            </p>
          </div>
          <div className="dept-grid">
            {departments.map((d, i) => (
              <div key={i} className="dept-card">
                <strong>{d.count}</strong>
                <span>{d.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leaders */}
      <section className="section leaders-section">
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center' }}>
            <div className="badge">Executive Team</div>
            <h2 style={{ marginTop: '12px' }}>Leadership That Drives Results</h2>
          </div>
          <div className="leaders-grid">
            {leaders.map((l, i) => (
              <div key={i} className="leader-card card">
                <div className="leader-avatar">{l.init}</div>
                <div className="leader-info">
                  <h3>{l.name}</h3>
                  <p className="leader-role">{l.role}</p>
                  <p className="leader-loc"><MapPin size={12} />{l.location}</p>
                  <p className="leader-bio">{l.bio}</p>
                  <div className="leader-tags">
                    {l.tags.map(t => <span key={t} className="tag">{t}</span>)}
                  </div>
                  <div className="leader-socials">
                    <a href="#!" className="social-btn" aria-label="LinkedIn"><Linkedin size={14} /></a>
                    <a href="#!" className="social-btn" aria-label="Twitter"><Twitter size={14} /></a>
                    <a href="#!" className="social-btn" aria-label="Website"><Globe size={14} /></a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="section join-section">
        <div className="container">
          <div className="join-card">
            <div className="badge" style={{ marginBottom: '16px' }}>Join Our Team</div>
            <h2>We're Hiring Talented People</h2>
            <p>
              We're always looking for passionate individuals who want to make a difference
              through technology and automation.
            </p>
            <Link
              to="/contact"
              className="btn-primary"
              style={{ display: 'inline-flex', gap: '8px', alignItems: 'center', marginTop: '24px' }}
            >
              Get in Touch <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
