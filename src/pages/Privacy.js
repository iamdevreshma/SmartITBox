import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Lock, Eye, Database, Bell, Trash2, Mail } from 'lucide-react';
import './Policy.css';

const sections = [
  {
    icon: <Database size={20} />,
    title: 'Information We Collect',
    items: [
      {
        subtitle: 'Personal Information',
        text: 'We collect information that you voluntarily provide when you register, make a purchase, or contact us. This includes your name, email address, phone number, and company information.',
      },
      {
        subtitle: 'Usage Data',
        text: 'We automatically collect certain information when you visit our website, including your IP address, browser type, pages visited, and time spent on each page.',
      },
      {
        subtitle: 'Business Information',
        text: 'When you use our automation services, we may collect information about your business processes and workflows to provide our services effectively.',
      },
    ],
  },
  {
    icon: <Eye size={20} />,
    title: 'How We Use Your Information',
    items: [
      {
        subtitle: 'Service Delivery',
        text: 'We use your information to provide, maintain, and improve our services, process transactions, and send service-related communications.',
      },
      {
        subtitle: 'Communication',
        text: 'We may use your contact information to send you updates, newsletters, marketing materials, and important notices about our services.',
      },
      {
        subtitle: 'Analytics',
        text: 'We analyze usage patterns to understand how our services are used and to improve user experience and functionality.',
      },
    ],
  },
  {
    icon: <Lock size={20} />,
    title: 'Data Security',
    items: [
      {
        subtitle: 'Security Measures',
        text: 'We implement industry-standard security measures including SSL encryption, secure servers, and regular security audits to protect your personal information.',
      },
      {
        subtitle: 'Access Controls',
        text: 'Access to your personal information is restricted to authorized employees who need it to perform their job functions.',
      },
      {
        subtitle: 'Incident Response',
        text: 'In the event of a data breach, we will notify affected users within 72 hours as required by applicable regulations.',
      },
    ],
  },
  {
    icon: <Bell size={20} />,
    title: 'Your Rights',
    items: [
      {
        subtitle: 'Access & Correction',
        text: 'You have the right to access, correct, or update your personal information at any time by contacting us or through your account settings.',
      },
      {
        subtitle: 'Data Portability',
        text: 'You may request a copy of your personal data in a structured, machine-readable format.',
      },
      {
        subtitle: 'Opt-Out',
        text: 'You can opt out of marketing communications at any time by using the unsubscribe link in our emails or contacting us directly.',
      },
    ],
  },
  {
    icon: <Trash2 size={20} />,
    title: 'Data Retention & Deletion',
    items: [
      {
        subtitle: 'Retention Period',
        text: 'We retain your personal information for as long as necessary to provide our services or as required by applicable law.',
      },
      {
        subtitle: 'Deletion Requests',
        text: 'You may request deletion of your personal data by contacting us at ceo@smartitbox.in. We will process your request within 30 days.',
      },
      {
        subtitle: 'Business Data',
        text: 'Business process data and automation configurations are retained for the duration of your service agreement plus 6 months.',
      },
    ],
  },
];

export default function Privacy() {
  return (
    <main>
      <section className="page-hero policy-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Privacy Policy</span>
          </div>
          <div className="badge"><Shield size={13} /> Privacy Policy</div>
          <h1>Privacy Policy</h1>
          <p>
            Last updated: December 2024 &nbsp;·&nbsp; We are committed to protecting your
            personal information and being transparent about how we use it.
          </p>
        </div>
      </section>

      <section className="section policy-section">
        <div className="container">
          <div className="policy-layout">

            {/* TOC */}
            <div className="policy-toc">
              <div className="toc-card">
                <h4>Table of Contents</h4>
                <ul>
                  {sections.map((s, i) => (
                    <li key={i}>
                      <a href={`#section-${i}`}>
                        <span>{i + 1}.</span>{s.title}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a href="#contact-section">
                      <span>{sections.length + 1}.</span>Contact Us
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Content */}
            <div className="policy-content">
              <div className="policy-intro">
                <p>
                  SMART ITBOX ("we," "us," or "our") is committed to protecting your privacy.
                  This Privacy Policy explains how we collect, use, disclose, and safeguard your
                  information when you use our services. Please read this policy carefully.
                </p>
              </div>

              {sections.map((s, i) => (
                <div key={i} id={`section-${i}`} className="policy-block">
                  <div className="policy-block-header">
                    <div className="policy-icon">{s.icon}</div>
                    <h3>{s.title}</h3>
                  </div>
                  {s.items.map((item, j) => (
                    <div key={j} className="policy-sub">
                      <h5>{item.subtitle}</h5>
                      <p>{item.text}</p>
                    </div>
                  ))}
                </div>
              ))}

              <div id="contact-section" className="policy-block">
                <div className="policy-block-header">
                  <div className="policy-icon"><Mail size={20} /></div>
                  <h3>Contact Us</h3>
                </div>
                <div className="policy-sub">
                  <p>
                    If you have any questions about this Privacy Policy or our data practices,
                    please contact us using the details below.
                  </p>
                </div>
                <div className="contact-info-box">
                  <p><strong>Email:</strong>{' '}
                    <a href="mailto:ceo@smartitbox.in">ceo@smartitbox.in</a>
                  </p>
                  <p><strong>Phone:</strong> +91 8178740797</p>
                  <p><strong>Address:</strong> Block A Skytex, Plot 64, A Block, Sector 63, Noida</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
