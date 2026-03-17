import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toggleMobileMenu, closeMobileMenu, logout } from '../store';
import { Menu, X, ChevronDown, Zap, LogOut, User } from 'lucide-react';
import './Navbar.css';

const companyLinks = [
  { to: '/about', label: 'About Us' },
  { to: '/team', label: 'Our Team' },
  { to: '/policies/privacy', label: 'Privacy Policy' },
  { to: '/cookies', label: 'Cookie Policy' },
];

export default function Navbar() {
  const dispatch = useDispatch();
  const { mobileMenuOpen } = useSelector(s => s.ui);
  const { isLoggedIn, user } = useSelector(s => s.auth);
  const [scrolled, setScrolled] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const location = useLocation();
  const dropRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    dispatch(closeMobileMenu());
    setCompanyOpen(false);
  }, [location, dispatch]);

  useEffect(() => {
    const handler = e => {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setCompanyOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const isCompanyActive = companyLinks.some(l => l.to === location.pathname);

  return (
    <header className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-container">

        {/* Logo */}
        <Link to="/" className="nav-logo">
          {/* <Zap size={22} color="#ff6b35" />
          <span>SMART <strong>ITBOX</strong></span> */}
          <img src="https://www.smartitbox.in/logo.png" alt="" />
        </Link>

        {/* Desktop nav */}
        <nav className="nav-links">
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>

          <div className="dropdown" ref={dropRef}>
            <button
              className={`drop-btn${isCompanyActive ? ' active' : ''}`}
              onClick={() => setCompanyOpen(prev => !prev)}
            >
              Company <ChevronDown size={14} className={companyOpen ? 'rotated' : ''} />
            </button>
            {companyOpen && (
              <div className="drop-menu">
                {companyLinks.map(l => (
                  <Link
                    key={l.to}
                    to={l.to}
                    className={location.pathname === l.to ? 'active' : ''}
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/certificate" className={location.pathname === '/certificate' ? 'active' : ''}>
            Certificate
          </Link>
          <Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>
            Talk to Us
          </Link>
        </nav>

        {/* Desktop actions */}
        <div className="nav-actions">
          {isLoggedIn ? (
            <div className="user-menu">
              <span className="user-name">
                <User size={15} />{user?.name || 'User'}
              </span>
              <button className="btn-logout" onClick={() => dispatch(logout())} aria-label="Log out">
                <LogOut size={15} />
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="btn-nav-ghost">Login</Link>
              <Link to="/register" className="btn-nav-primary">Get Started</Link>
            </>
          )}
        </div>

        {/* Hamburger */}
        <button
          className="hamburger"
          onClick={() => dispatch(toggleMobileMenu())}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu">
          <Link to="/">Home</Link>
          <div className="mobile-section-label">Company</div>
          {companyLinks.map(l => (
            <Link key={l.to} to={l.to} style={{ paddingLeft: '28px' }}>{l.label}</Link>
          ))}
          <Link to="/certificate">Certificate</Link>
          <Link to="/contact">Talk to Us</Link>
          <div className="mobile-actions">
            {isLoggedIn ? (
              <button className="btn-primary" onClick={() => dispatch(logout())}>Logout</button>
            ) : (
              <>
                <Link to="/login" className="btn-outline">Login</Link>
                <Link to="/register" className="btn-primary">Get Started</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
