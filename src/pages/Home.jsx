import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';
import imgHero1 from '../images/IMG_7600 (1).PNG';
import imgHero2 from '../images/IMG_7620.PNG';
import './Home.css';

const stats = [
  { number: '500+', label: 'Projects Completed' },
  { number: '15+', label: 'States Covered' },
  { number: '10+', label: 'Years Experience' },
  { number: '98%', label: 'Client Satisfaction' },
];

const services = [
  {
    icon: '🏡',
    title: 'Green Roof Topping',
    desc: 'Eco-friendly roofing solutions using traditional techniques with natural materials that keep spaces cool.',
  },
  {
    icon: '🏠',
    title: 'Mud House Construction',
    desc: 'Build beautiful, sustainable mud houses blending ancient wisdom with modern structural standards.',
  },
  {
    icon: '🎋',
    title: 'Eco Architecture',
    desc: 'Design and construct eco-friendly spaces for resorts, farm houses, and luxury retreats.',
  },
];

const clients = [
  'Resorts & Hotels',
  'Eco Stays',
  'Farm Houses',
  'Parks & Gardens',
  'Luxury Rooms',
  'Architects & Builders',
];

export default function Home() {
  return (
    <div className="home page-wrapper page-wrapper--home" id="page-home">
      {/* ========== HERO ========== */}
      <section className="hero" id="hero-section">
        {/* Cinematic background image */}
        <div className="hero__bg" aria-hidden="true">
          <img
            src="/images/hero-bg.png"
            alt=""
            className="hero__bg-img"
            loading="eager"
          />
          <div className="hero__bg-overlay"></div>
        </div>

        {/* Animated decorative elements */}
        <div className="hero__orb hero__orb--1" aria-hidden="true"></div>
        <div className="hero__orb hero__orb--2" aria-hidden="true"></div>
        <div className="hero__orb hero__orb--3" aria-hidden="true"></div>

        {/* Decorative 3D elements */}
        <div className="deco-float deco-float--light" style={{ top: '15%', right: '8%' }} aria-hidden="true"></div>
        <div className="deco-float deco-float--beam" style={{ top: '20%', left: '5%' }} aria-hidden="true"></div>
        <div className="deco-float deco-float--plant" style={{ bottom: '10%', left: '3%' }} aria-hidden="true">🌿</div>
        <div className="deco-float deco-float--plant" style={{ top: '25%', right: '3%', animationDelay: '4s' }} aria-hidden="true">🍃</div>

        <div className="container hero__content">
          <div className="hero__text">
            <span className="section__badge">
              🌿 PAN-India Eco Construction
            </span>
            <h1 className="hero__title">
              Traditional Roof &<br />
              <span className="hero__title-accent">Mud Architecture</span><br />
              Solutions
            </h1>
            <p className="hero__subtitle">
              Old Culture • Natural Living • Modern Finish — We bring centuries-old
              construction wisdom to your resorts, hotels, farm houses and luxury spaces
              across India.
            </p>
            <div className="hero__actions">
              <Link to="/services" className="btn btn--primary" id="hero-cta-services">
                Explore Services →
              </Link>
              <Link to="/contact" className="btn btn--outline" id="hero-cta-contact">
                Get Free Quote
              </Link>
            </div>
          </div>

          {/* Hero visual using actual project images in 3D perspective layout */}
          <div className="hero__visual">
            <div className="hero__image-wrapper hero__image-wrapper--main">
              <img src={imgHero1} alt="GreenWay Thatch Roof Construction" className="hero__img" />
              <div className="hero__img-badge">
                <span className="badge-icon">🌿</span> Thatch Roof Project
              </div>
            </div>
            <div className="hero__image-wrapper hero__image-wrapper--sub">
              <img src={imgHero2} alt="GreenWay Mud Architecture Project" className="hero__img" />
              <div className="hero__img-badge">
                <span className="badge-icon">🏠</span> Mud Architecture
              </div>
            </div>

            {/* 3D Floating stats indicator */}
            <div className="hero__floating-card">
              <span className="floating-card__num">100%</span>
              <span className="floating-card__lbl">Natural Material</span>
            </div>
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="hero__bottom-fade" aria-hidden="true"></div>
      </section>

      {/* ========== STATS ========== */}
      <section className="stats section--compact section--glass-dark" id="stats-section">
        <div className="stats__bg" aria-hidden="true">
          <img src="/images/stats-bg.png" alt="" className="stats__bg-img" loading="lazy" />
          <div className="stats__bg-overlay"></div>
        </div>
        <div className="container">
          <div className="stats__grid">
            {stats.map((stat, idx) => (
              <ScrollReveal
                key={stat.label}
                animation="scale"
                delay={idx * 100}
                className="stats__item-wrapper"
              >
                <div className="stats__item">
                  <span className="stats__number">{stat.number}</span>
                  <span className="stats__label">{stat.label}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========== SERVICES PREVIEW ========== */}
      <section className="section section--glass home-services" id="services-preview">
        <div className="container">
          <ScrollReveal animation="up">
            <div className="home-services__header">
              <span className="section__badge">🛠️ What We Do</span>
              <h2 className="section__title">Our Core Services</h2>
              <p className="section__subtitle">
                Blending traditional craftsmanship with modern aesthetics to create
                sustainable, breathtaking spaces.
              </p>
              <div className="divider"></div>
            </div>
          </ScrollReveal>

          <div className="home-services__grid">
            {services.map((s, i) => (
              <ScrollReveal
                key={i}
                animation={i === 0 ? 'left' : i === 2 ? 'right' : 'up'}
                delay={i * 150}
              >
                <div className="glass-card home-services__card">
                  <div className="home-services__card-glow" aria-hidden="true"></div>
                  <span className="home-services__card-icon">{s.icon}</span>
                  <h3 className="home-services__card-title">{s.title}</h3>
                  <p className="home-services__card-desc">{s.desc}</p>
                  <Link to="/services" className="home-services__card-link">
                    Learn more →
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========== WHO WE SERVE ========== */}
      <section className="section section--glass-dark home-clients" id="clients-section">
        <div className="container">
          <ScrollReveal animation="up">
            <div style={{ textAlign: 'center' }}>
              <span className="section__badge">🤝 Who We Serve</span>
              <h2 className="section__title" style={{ textAlign: 'center' }}>Our Target Clients</h2>
              <p className="section__subtitle section__subtitle--center">
                We work with businesses and individuals who value sustainable,
                traditional construction.
              </p>
              <div className="divider divider--center"></div>
            </div>
          </ScrollReveal>

          <div className="home-clients__grid">
            {clients.map((c, i) => (
              <ScrollReveal
                key={i}
                animation="scale"
                delay={i * 100}
              >
                <div className="home-clients__item glass-card">
                  <span className="home-clients__icon">✦</span>
                  <span>{c}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA BANNER ========== */}
      <section className="section section--glass home-cta" id="cta-section">
        <div className="container">
          <ScrollReveal animation="scale">
            <div className="home-cta__card">
              {/* Background image for CTA */}
              <div className="home-cta__bg" aria-hidden="true">
                <img src="/images/hero-bg.png" alt="" className="home-cta__bg-img" loading="lazy" />
                <div className="home-cta__bg-overlay"></div>
              </div>
              <div className="home-cta__glow" aria-hidden="true"></div>
              <h2 className="home-cta__title">Ready to Build Something Beautiful?</h2>
              <p className="home-cta__text">
                Get a free consultation and quote for your eco-construction project.
                We serve all across India.
              </p>
              <div className="home-cta__actions">
                <Link to="/contact" className="btn btn--accent" id="home-cta-contact">
                  📞 Contact Us Today
                </Link>
                <Link to="/projects" className="btn btn--outline" id="home-cta-projects">
                  View Our Work
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
