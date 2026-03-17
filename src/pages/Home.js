import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Play, ChevronRight, Check, Star,
  Zap, BarChart2, Users, Clock, Globe, Shield,
  TrendingUp, Code2, MessageSquare, Mail, Layers, Mic
} from 'lucide-react';
import './Home.css';

const stats = [
  { value: '500+', label: 'Automated Workflows' },
  { value: '150+', label: 'Active Integrations' },
  { value: '2000+', label: 'Hours Saved Daily' },
  { value: '100', label: 'Client Satisfaction %' },
];

const services = [
  {
    icon: <Layers size={24} />,
    title: 'Google Sheet Automation',
    desc: 'Unlock the full potential of your business operations with powerful, customized workflow automation built on Google Sheets.',
    features: ['Automate manual workflows using Google Apps Script', 'Real-time data sync between sheets and dashboards', 'Auto PDF generation, email triggers, data exports'],
  },
  {
    icon: <MessageSquare size={24} />,
    title: 'WhatsApp API Integration',
    desc: 'Auto-replies, lead capture, reminders, and notifications via WhatsApp. Integration with Google Sheets or your own CRM.',
    features: ['Auto-replies & lead capture workflows', 'Reminders & notification automation', 'CRM and Google Sheets integration'],
  },
  {
    icon: <Mail size={24} />,
    title: 'Email Integration',
    desc: 'Seamlessly integrate email workflows with your business processes for automated communication and reporting.',
    features: ['Automated email workflows & triggers', 'Custom branded email templates', 'Trigger-based bulk sending'],
  },
  {
    icon: <Code2 size={24} />,
    title: 'Web App Development',
    desc: 'Modern websites and dashboards using React.js, Next.js, and Node.js with real-time control and reporting.',
    features: ['React.js & Next.js development', 'Admin panels with real-time data', 'Mobile-friendly responsive interfaces'],
  },
];

const offerings = [
  {
    icon: <Zap size={20} />,
    title: 'Google Sheets Automation',
    items: ['Automate manual workflows using Google Apps Script', 'Real-time data sync between sheets, dashboards, and forms', 'Auto PDF generation, email triggers, data imports/exports'],
  },
  {
    icon: <BarChart2 size={20} />,
    title: 'Custom ERP & MIS Systems',
    items: ['Tailored ERP solutions for SMEs and manufacturers', 'Modules: Order Management, Inventory, Purchase, Sales', 'Dispatch, HR, and custom module development'],
  },
  {
    icon: <MessageSquare size={20} />,
    title: 'WhatsApp API Integrations',
    items: ['Auto-replies, lead capture, reminders, and notifications', 'Integration with Google Sheets or your own CRM', 'Bulk messaging and campaign management'],
  },
  {
    icon: <Code2 size={20} />,
    title: 'Dynamic Web Applications',
    items: ['Modern websites and dashboards using React.js, Next.js, and Node.js', 'Admin panels with real-time control and reporting', 'Field Team Automation Tools for mobile use'],
  },
  {
    icon: <Mic size={20} />,
    title: 'Voice-to-Text Automation',
    items: ['Convert WhatsApp voice messages into structured text', 'Google Cloud Speech-to-Text integration', 'Automated transcription and routing workflows'],
  },
  {
    icon: <Globe size={20} />,
    title: 'PDF & Excel Document Automation',
    items: ['Create and send formatted invoices dynamically', 'Job cards, quotations generated automatically', 'Bulk document processing & delivery'],
  },
];

const steps = [
  { num: '01', phase: 'Phase 1', title: 'Requirement Gathering', desc: 'We begin by understanding your business needs, workflows, pain points, and the goals you want to achieve with the solution.' },
  { num: '02', phase: 'Phase 2', title: 'Planning & Wireframing', desc: 'We create a visual outline of the application to map out key features, user journeys, and how the data will flow.' },
  { num: '03', phase: 'Phase 3', title: 'Design', desc: 'Clean, responsive, and intuitive UI/UX design that ensures your web app is easy to use across all devices.' },
  { num: '04', phase: 'Phase 4', title: 'Development', desc: 'We build your custom solution using the latest web technologies, with smart integration of tools like Google Sheets, APIs, WhatsApp, and more.' },
  { num: '05', phase: 'Phase 5', title: 'Testing & Feedback', desc: 'The app goes through rigorous testing for functionality, speed, and security — followed by client feedback and revisions.' },
  { num: '06', phase: 'Phase 6', title: 'Deployment', desc: 'We host and deploy your web app, ensuring it is live, stable, and ready for users.' },
  { num: '07', phase: 'Phase 7 — Final', title: 'Training & Support', desc: 'We provide complete walkthroughs, documentation, and ongoing support to help your team succeed.' },
];

const marqueeItems = [
  'Web Development', 'Process Automation', 'Google Sheets', 'FMS Systems',
  'Full Kitting', 'Production Planning', 'PMS Solutions', 'Machine-Wise Planning',
  'Workflow Optimization', 'Data Integration', 'Real-time Analytics', 'Custom Dashboards',
  'API Development', 'Cloud Solutions', 'Mobile Applications', 'UI/UX Design',
];

const metrics = [
  { icon: <Users size={20} />, value: '3K+', label: 'Successful Projects' },
  { icon: <Star size={20} />, value: '20+', label: 'Experienced Team' },
  { icon: <Clock size={20} />, value: '150+', label: 'Happy Customers' },
  { icon: <Shield size={20} />, value: '50+', label: 'Client 5-Star Reviews' },
];

export default function Home() {
  const [activeService, setActiveService] = useState(0);
  const [visibleSteps, setVisibleSteps] = useState([]);
  const stepsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        steps.forEach((_, i) => {
          setTimeout(() => setVisibleSteps(prev => [...prev, i]), i * 120);
        });
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    if (stepsRef.current) observer.observe(stepsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <main className="home">

      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-bg" aria-hidden="true">
          <div className="hero-orb orb1" />
          <div className="hero-orb orb2" />
          <div className="hero-grid" />
        </div>
        <div className="hero-content container">
          <div className="hero-badge">
            <Zap size={12} /> Custom Automation. Real Results. Zero Chaos.
          </div>
          <div className="img-section">
            <h1>
            No Gimmicks, No Templates,<br />
            <span className="gradient-text">Actual work, manual to Massive</span>
            <br /> Automation
          </h1>
          <img src="https://i.ytimg.com/vi/z18YSV_8REE/mqdefault.jpg" alt="" />
          </div>

          <p>
            Transform your business operations with intelligent automation and custom-built
            web applications that actually deliver results. We help you streamline processes,
            reduce manual work, and scale efficiently with smart technology solutions.
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="btn-primary">
              Start Free Trial <ArrowRight size={16} />
            </Link>
            <a href="#work-process" className="btn-outline">
              <Play size={16} /> View Case Studies
            </a>
          </div>
          <div className="hero-stats">
            {stats.map((s, i) => (
              <div key={i} className="hero-stat">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About Intro ── */}
      <section className="section about-intro">
        <div className="container">
          <div className="grid-2">
            <div>
              <div className="badge">Welcome to SMART ITBOX</div>
              <h2 style={{ marginTop: '16px', fontSize: '2.2rem' }}>
                Comprehensive Business<br />Process Automation
              </h2>
              <p style={{ color: '#888', marginTop: '16px', lineHeight: '1.8' }}>
                At SMART ITBOX, we specialize in building end-to-end business systems using
                Google Sheets–based automation and custom Web Apps. Our solutions are designed
                to bring efficiency, accuracy, transparency, and control to your core business
                processes—helping you reduce manual effort, eliminate errors, and scale
                operations with confidence.
              </p>
              <ul className="about-features">
                {['Automate workflows', 'Centralize data', 'Enable real-time insights', 'Reduce manual tasks'].map(f => (
                  <li key={f}><Check size={16} color="#22c55e" />{f}</li>
                ))}
              </ul>
              <div className="about-tags">
                {['MD Dashboard', 'Realtime Sales Summary', 'Live Sales Survey'].map(t => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
              <Link to="/about" className="btn-primary" style={{ marginTop: '28px', display: 'inline-flex' }}>
                More About Us <ArrowRight size={16} />
              </Link>
            </div>
            <div className="about-images">
              <div className="about-img-1">
                <img
                  src="https://res.cloudinary.com/diefvxqdv/image/upload/v1765952425/smartitbox/media/about_1_1.jpg.bv.webp"
                  alt="Automation work"
                />
              </div>
              <div className="about-img-2">
                <img
                  src="https://res.cloudinary.com/diefvxqdv/image/upload/v1765952425/smartitbox/media/about_1_2.jpg.bv.webp"
                  alt="Team collaboration"
                />
                <div className="satisfaction-badge">
                  <strong>100%</strong>
                  <span>Client Satisfaction</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Core Offerings ── */}
      <section className="section offerings">
        <div className="container">
          <div className="section-header">
            <div className="badge">Core Offerings</div>
            <h2 style={{ marginTop: '12px', fontSize: '2.2rem' }}>
              Business Automation &amp;<br />Custom Software Solutions
            </h2>
            <p className="sub">Transform your business with intelligent automation</p>
          </div>
          <div className="offerings-layout">
            <div className="offerings-left">
              <img
                src="https://res.cloudinary.com/diefvxqdv/image/upload/v1765952975/smartitbox/media/team_2_1.jpg.bv.webp"
                alt="Consultant"
              />
              <Link to="/contact" className="btn-primary" style={{ marginTop: '20px', display: 'inline-flex' }}>
                Contact Us <ArrowRight size={16} />
              </Link>
            </div>
            <div className="offerings-right">
              {offerings.map((o, i) => (
                <div key={i} className="offering-item">
                  <div className="offering-icon">{o.icon}</div>
                  <div>
                    <h4>{o.title}</h4>
                    <ul>
                      {o.items.map((item, j) => (
                        <li key={j}><ChevronRight size={13} />{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="metrics-row">
            {metrics.map((m, i) => (
              <div key={i} className="metric-card">
                <div className="metric-icon">{m.icon}</div>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Marquee ── */}
      <div className="marquee-section" aria-hidden="true">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="marquee-item">
              <Zap size={12} />{item}
            </span>
          ))}
        </div>
      </div>

      {/* ── Services ── */}
      <section className="section services-section">
        <div className="container">
          <div className="section-header">
            <div className="badge">Our Services</div>
            <h2 style={{ marginTop: '12px', fontSize: '2.2rem' }}>
              Boost your Business Growth with<br />excellent effective services
            </h2>
          </div>
          <div className="services-tabs">
            {services.map((s, i) => (
              <button
                key={i}
                className={`service-tab${activeService === i ? ' active' : ''}`}
                onClick={() => setActiveService(i)}
              >
                {s.icon}{s.title}
              </button>
            ))}
          </div>
          <div className="service-detail">
            <div className="service-info">
              <div className="service-icon-lg">{services[activeService].icon}</div>
              <h3>{services[activeService].title}</h3>
              <p>{services[activeService].desc}</p>
              <ul className="service-features">
                {services[activeService].features.map((f, i) => (
                  <li key={i}><Check size={15} color="#22c55e" />{f}</li>
                ))}
              </ul>
              <Link to="/contact" className="btn-primary" style={{ marginTop: '24px', display: 'inline-flex' }}>
                View All Work <ArrowRight size={16} />
              </Link>
            </div>
            <div className="service-img">
              <div className="service-img-badge">
                <Clock size={14} />4–6 Weeks <strong>Project Timeline</strong>
              </div>
              <img
                src="https://res.cloudinary.com/diefvxqdv/image/upload/v1765953647/smartitbox/media/1-5.png.bv.webp"
                alt="Service preview"
              />
              <div className="service-stats-grid">
                <div className="service-stat"><TrendingUp size={16} /><strong>98%</strong><span>Success Rate</span></div>
                <div className="service-stat"><Clock size={16} /><strong>24/7</strong><span>Support</span></div>
                <div className="service-stat"><Star size={16} /><strong>100+</strong><span>Projects</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Work Process ── */}
      <section className="section process-section" id="work-process" ref={stepsRef}>
        <div className="container">
          <div className="section-header">
            <div className="badge">Work Process Flow</div>
            <h2 style={{ marginTop: '12px', fontSize: '2.2rem' }}>
              Our Working Process<br />Faster And Easier
            </h2>
            <p className="sub">
              Our structured 7-step methodology ensures your project is delivered with precision,
              efficiency, and exceptional quality at every phase of development.
            </p>
          </div>
          <div className="process-grid">
            {steps.map((step, i) => (
              <div
                key={i}
                className={`process-card${visibleSteps.includes(i) ? ' visible' : ''}`}
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div className="process-num">{step.num}</div>
                <div className="process-phase">{step.phase}</div>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <div className="cta-orb" aria-hidden="true" />
            <div className="badge" style={{ marginBottom: '16px' }}>Ready to get started?</div>
            <h2>Transform Your Business<br />Operations Today</h2>
            <p>
              Join 150+ businesses that have already automated their workflows with SMART ITBOX.
              Get a free consultation and see the difference.
            </p>
            <div className="cta-actions">
              <Link to="/contact" className="btn-primary">
                Start Free Trial <ArrowRight size={16} />
              </Link>
              <Link to="/about" className="btn-outline">Learn More</Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
