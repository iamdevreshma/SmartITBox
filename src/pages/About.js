import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Star, Users, Globe, Shield, Zap, Heart, TrendingUp, Award, CheckCircle } from 'lucide-react';
import './About.css';

const timeline = [
  { year: '2015', title: 'Foundation & Vision', desc: 'Established with a bold vision to redefine business automation, beginning our journey with a small dedicated team committed to innovation.', milestone: true },
  { year: '2017', title: 'Enterprise Breakthrough', desc: 'Secured our first Fortune 500 client, validating our approach and marking our entry into the enterprise automation landscape.', milestone: false },
  { year: '2019', title: 'Platform Revolution', desc: 'Launched our comprehensive automation suite, setting new industry standards with intuitive design and powerful capabilities.', milestone: true },
  { year: '2020', title: 'Industry Recognition', desc: "Awarded 'Innovator of the Year' and received multiple accolades for excellence in customer satisfaction and technological advancement.", milestone: false },
  { year: '2022', title: 'Global Expansion', desc: 'Extended our reach across three continents, establishing strategic partnerships and offices in 12 key international markets.', milestone: true },
  { year: '2024', title: 'AI Integration Era', desc: 'Pioneered AI-powered automation, delivering unprecedented efficiency gains and intelligent workflows for our global client base.', milestone: false },
];

const values = [
  { icon: <Target size={22} />, title: 'Customer-Centric Approach', desc: 'We put our clients at the heart of everything we do, ensuring their success is our top priority.' },
  { icon: <Star size={22} />, title: 'Excellence in Execution', desc: 'We deliver high-quality solutions with precision, attention to detail, and commitment to excellence.' },
  { icon: <Users size={22} />, title: 'Collaborative Teamwork', desc: 'We believe in the power of collaboration, working together to achieve extraordinary results.' },
  { icon: <Zap size={22} />, title: 'Innovation First', desc: 'We constantly push boundaries and embrace cutting-edge technologies to solve complex challenges.' },
  { icon: <Shield size={22} />, title: 'Integrity Always', desc: 'We maintain the highest standards of honesty, transparency, and ethical conduct in all our dealings.' },
  { icon: <Globe size={22} />, title: 'Global Impact', desc: 'We strive to create solutions that make a positive difference in communities and industries worldwide.' },
];

const techTabs = ['All Technologies', 'Frontend', 'Backend', 'Database', 'Cloud', 'DevOps', 'AI/ML'];
const techs = [
  { name: 'React & Next.js', cat: 'Frontend', desc: 'Building performant, scalable web applications with modern React ecosystem and server-side rendering.', use: 'Enterprise dashboards, e-commerce platforms, and real-time applications' },
  { name: 'Node.js & Python', cat: 'Backend', desc: 'Robust server-side development with Node.js for real-time apps and Python for data-intensive applications.', use: 'API development, microservices, and data processing pipelines' },
  { name: 'PostgreSQL & MongoDB', cat: 'Database', desc: 'Relational and NoSQL databases for structured and unstructured data with optimal performance.', use: 'Transaction processing, analytics, and real-time data management' },
  { name: 'AWS & Azure', cat: 'Cloud', desc: 'Enterprise-grade cloud infrastructure with auto-scaling, serverless computing, and global CDN.', use: 'Scalable cloud deployments, hybrid cloud solutions, and disaster recovery' },
  { name: 'Docker & Kubernetes', cat: 'DevOps', desc: 'Containerization and orchestration for consistent deployment and scalable infrastructure.', use: 'CI/CD pipelines, microservices architecture, and production deployments' },
  { name: 'TensorFlow & PyTorch', cat: 'AI/ML', desc: 'Advanced machine learning frameworks for building and deploying AI models at scale.', use: 'Predictive analytics, computer vision, and natural language processing' },
];

const cultureItems = [
  { title: 'Open Communication', desc: 'We believe transparent dialogue builds trust and drives better solutions for our clients.' },
  { title: 'Continuous Learning', desc: 'Regular training sessions and knowledge sharing keep our team at the forefront of technology.' },
  { title: 'Work-Life Balance', desc: 'Flexible schedules and remote options help our team thrive both professionally and personally.' },
  { title: 'Innovation First', desc: 'We encourage experimentation and provide resources for exploring new technologies and approaches.' },
  { title: 'Global Perspective', desc: 'Our diverse team brings international experience and cross-cultural understanding to every project.' },
  { title: 'Collaborative Spirit', desc: "Weekly team meetings and collaborative tools ensure everyone's voice is heard and valued." },
];

const perks = [
  { icon: <Heart size={20} />, title: 'Flexible Time Off', desc: 'Unlimited PTO and flexible holiday schedules to support work-life balance' },
  { icon: <TrendingUp size={20} />, title: 'Career Growth', desc: 'Professional development budget and clear promotion paths for all roles' },
  { icon: <Shield size={20} />, title: 'Health & Wellness', desc: 'Comprehensive health insurance and wellness programs for all employees' },
  { icon: <Globe size={20} />, title: 'Remote First', desc: 'Work from anywhere with home office setup allowance and co-working memberships' },
];

const achievements = [
  { year: '2023', title: 'Best Tech Innovation Award 2023', by: 'Tech Innovation Council', desc: 'Recognized for groundbreaking AI solutions that transformed business operations across multiple industries.' },
  { year: '2023', title: 'ISO 27001 Certification', by: 'International Standards Organization', desc: 'Achieved highest standards for information security management systems and data protection.' },
  { year: '2024', title: '1000+ Projects Delivered', by: '', desc: 'Successfully completed over 1000 projects for clients across 50+ countries worldwide.' },
  { year: '2023', title: 'Top 10 Digital Agencies', by: 'Digital Business Review', desc: 'Ranked among top 10 digital transformation agencies by leading industry publications.' },
];

export default function About() {
  const [activeTech, setActiveTech] = useState('All Technologies');
  const filteredTechs = activeTech === 'All Technologies'
    ? techs
    : techs.filter(t => t.cat === activeTech);

  return (
    <main className="about-page">

      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>About</span>
          </div>
          <div className="badge">About Our Company</div>
          <h1>
            Building the Future of<br />
            <span className="gradient-text">Business Automation</span>
          </h1>
          <p>We are passionate about helping businesses work smarter, not harder. Our team of experts combines technical expertise with business understanding to deliver transformative solutions.</p>
          <Link to="/team" className="btn-primary">
            Meet Our Team <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Timeline */}
      <section className="section timeline-section">
        <div className="container">
          <div className="section-header">
            <div className="badge">Our Evolution</div>
            <h2 style={{ marginTop: '12px' }}>Charting the Course of<br />Innovation &amp; Excellence</h2>
            <p className="sub">Witness our transformative journey from visionary beginnings to becoming industry pioneers.</p>
          </div>
          <div className="timeline">
            {timeline.map((item, i) => (
              <div key={i} className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-year">{item.year}</div>
                <div className="timeline-dot" />
                <div className="timeline-content">
                  {item.milestone && (
                    <span className="tag" style={{ marginBottom: '8px', display: 'inline-block' }}>Milestone</span>
                  )}
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section values-section">
        <div className="container">
          <div className="section-header">
            <div className="badge">Our Principles</div>
            <h2 style={{ marginTop: '12px' }}>The Values That Drive Us Forward</h2>
            <p className="sub">Our core principles guide every decision we make and every solution we create for our clients.</p>
          </div>
          <div className="grid-3">
            {values.map((v, i) => (
              <div key={i} className="card value-card">
                <div className="value-icon">{v.icon}</div>
                <h4>{v.title}</h4>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="section tech-section">
        <div className="container">
          <div className="section-header">
            <div className="badge">Technology &amp; Innovation</div>
            <h2 style={{ marginTop: '12px' }}>Building The Future With<br />Cutting-Edge Technology</h2>
          </div>
          <div className="tech-tabs">
            {techTabs.map(t => (
              <button
                key={t}
                className={`tech-tab${activeTech === t ? ' active' : ''}`}
                onClick={() => setActiveTech(t)}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="grid-3" style={{ marginTop: '32px' }}>
            {filteredTechs.map((tech, i) => (
              <div key={i} className="card tech-card">
                <div className="tech-cat-badge">{tech.cat}</div>
                <h4 style={{ marginTop: '12px', marginBottom: '10px' }}>{tech.name}</h4>
                <p style={{ fontSize: '14px', color: '#888', lineHeight: '1.7' }}>{tech.desc}</p>
                <div className="tech-use-case">
                  <span style={{ fontSize: '11px', fontWeight: '700', color: '#ff6b35', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Use Case</span>
                  <p style={{ fontSize: '13px', color: '#666', marginTop: '4px' }}>{tech.use}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture */}
      <section className="section culture-section">
        <div className="container">
          <div className="section-header">
            <div className="badge">Our Culture</div>
            <h2 style={{ marginTop: '12px' }}>Where Innovation<br />Meets Collaboration</h2>
          </div>
          <div className="culture-layout">
            <div className="culture-features">
              {cultureItems.map((f, i) => (
                <div key={i} className="culture-feature">
                  <CheckCircle size={18} color="#ff6b35" />
                  <div>
                    <h5>{f.title}</h5>
                    <p>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="culture-right">
              <div className="perks-grid">
                {perks.map((p, i) => (
                  <div key={i} className="perk-card">
                    <div className="perk-icon">{p.icon}</div>
                    <h5>{p.title}</h5>
                    <p>{p.desc}</p>
                  </div>
                ))}
              </div>
              <div className="culture-img-wrap">
                <img
                  src="https://res.cloudinary.com/diefvxqdv/image/upload/v1765952425/smartitbox/media/about_1_2.jpg.bv.webp"
                  alt="Office culture"
                />
                <div className="culture-quote">
                  <p>"We don't just work together, we grow together. Our culture is built on trust, innovation, and mutual respect."</p>
                  <span>— Employee Testimonial</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="section achievements-section">
        <div className="container">
          <div className="section-header">
            <div className="badge">Our Achievements</div>
            <h2 style={{ marginTop: '12px' }}>Recognized Excellence<br />&amp; Industry Impact</h2>
          </div>
          <div className="grid-2">
            {achievements.map((a, i) => (
              <div key={i} className="achievement-card card">
                <div className="achievement-header">
                  <span className="achievement-year">{a.year}</span>
                  <Award size={20} color="#ff6b35" />
                </div>
                <h4>{a.title}</h4>
                {a.by && <p className="achievement-by">by {a.by}</p>}
                <p className="achievement-desc">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
