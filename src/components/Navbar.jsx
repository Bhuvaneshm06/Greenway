import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import greenwayLogo from '../images/IMG_7600 (1).PNG';
import './Navbar.css';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} id="main-navbar">
      <div className="navbar__inner container">
        {/* Logo — actual image */}
        <NavLink to="/" className="navbar__logo" id="navbar-logo">
          <img
            src={greenwayLogo}
            alt="GreenWay Architecture Solutions Logo"
            className="navbar__logo-img"
          />
        </NavLink>

        {/* Desktop Nav */}
        <ul className="navbar__links" id="navbar-links">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `navbar__link ${isActive ? 'navbar__link--active' : ''}`
                }
                id={`nav-link-${link.label.toLowerCase()}`}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a href="tel:+910000000000" className="navbar__cta btn btn--accent" id="navbar-cta">
          📞 Get Quote
        </a>

        {/* Mobile Hamburger */}
        <button
          className={`navbar__hamburger ${mobileOpen ? 'navbar__hamburger--open' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
          id="navbar-hamburger"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`navbar__mobile ${mobileOpen ? 'navbar__mobile--open' : ''}`} id="navbar-mobile-menu">
        {/* Mobile logo */}
        <img
          src={greenwayLogo}
          alt="GreenWay Logo"
          className="navbar__mobile-logo"
        />
        <ul className="navbar__mobile-links">
          {navLinks.map((link, i) => (
            <li key={link.to} style={{ animationDelay: `${i * 0.08}s` }}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <a href="tel:+910000000000" className="btn btn--accent navbar__mobile-cta">
          📞 Get Quote
        </a>
      </div>
    </nav>
  );
}
