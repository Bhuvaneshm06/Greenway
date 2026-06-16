import { Link } from 'react-router-dom';
import greenwayLogo from '../images/Greenway_logo1.PNG';
import './Footer.css';

const footerLinks = {
  services: [
    { label: 'Green Roof Topping', to: '/services' },
    { label: 'Mud House Construction', to: '/services' },
    { label: 'Eco Architecture', to: '/services' },
    { label: 'Traditional Finishing', to: '/services' },
  ],
  company: [
    { label: 'About Us', to: '/about' },
    { label: 'Our Projects', to: '/projects' },
    { label: 'Contact', to: '/contact' },
  ],
};

export default function Footer() {
  return (
    <footer className="footer" id="main-footer">
      {/* Top wave separator */}
      <div className="footer__wave">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path
            d="M0,60 C360,120 720,0 1080,60 C1260,90 1380,30 1440,60 L1440,120 L0,120 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="footer__content container">
        {/* Brand Column */}
        <div className="footer__brand">
          <Link to="/" className="footer__logo-link">
            <img
              src={greenwayLogo}
              alt="GreenWay Architecture Solutions"
              className="footer__logo-img"
            />
          </Link>
          <p className="footer__description">
            PAN-India traditional roof &amp; mud architecture solutions. We build
            eco-friendly, sustainable spaces using age-old techniques with a modern touch.
          </p>
          <div className="footer__social">
            <a href="#" className="footer__social-link" aria-label="Instagram" id="footer-instagram">📸</a>
            <a href="#" className="footer__social-link" aria-label="Facebook" id="footer-facebook">📘</a>
            <a href="#" className="footer__social-link" aria-label="YouTube" id="footer-youtube">🎬</a>
            <a href="#" className="footer__social-link" aria-label="WhatsApp" id="footer-whatsapp">💬</a>
          </div>
        </div>

        {/* Services Column */}
        <div className="footer__column">
          <h4 className="footer__column-title">Services</h4>
          <ul className="footer__list">
            {footerLinks.services.map((link) => (
              <li key={link.label}>
                <Link to={link.to} className="footer__link">{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company Column */}
        <div className="footer__column">
          <h4 className="footer__column-title">Company</h4>
          <ul className="footer__list">
            {footerLinks.company.map((link) => (
              <li key={link.label}>
                <Link to={link.to} className="footer__link">{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Column */}
        <div className="footer__column">
          <h4 className="footer__column-title">Get In Touch</h4>
          <ul className="footer__list">
            <li>
              <a href="tel:+910000000000" className="footer__link">📞 +91 00000 00000</a>
            </li>
            <li>
              <a href="mailto:info@greenway.in" className="footer__link">✉️ info@greenway.in</a>
            </li>
            <li>
              <span className="footer__link">📍 Tamil Nadu, India</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>&copy; {new Date().getFullYear()} GreenWay Traditional Roof Solutions. All rights reserved.</p>
          <p className="footer__bottom-tagline">Built with 🌱 for a sustainable future</p>
        </div>
      </div>
    </footer>
  );
}
