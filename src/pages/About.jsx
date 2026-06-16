import ScrollReveal from '../components/ScrollReveal';
import './About.css';

const timeline = [
  { year: 'Foundation', title: 'Roots in Tradition', desc: 'Started with a passion for preserving India\'s traditional construction heritage and eco-friendly building methods.' },
  { year: 'Growth', title: 'PAN-India Expansion', desc: 'Expanded operations across Tamil Nadu, Karnataka, and multiple states with dedicated execution teams.' },
  { year: 'Today', title: 'Digital + Traditional', desc: 'Combining digital marketing power with ground-level construction expertise to build India\'s leading eco-brand.' },
  { year: 'Vision', title: 'Franchise & Premium', desc: 'Building towards a franchise model with premium eco-construction projects across the nation.' },
];

const values = [
  { icon: '🌿', title: 'Sustainability', desc: 'Every material we use is natural, renewable, and environmentally responsible.' },
  { icon: '🏛️', title: 'Tradition', desc: 'We preserve India\'s ancient architectural wisdom in every project we undertake.' },
  { icon: '⚡', title: 'Innovation', desc: 'Modern engineering meets traditional techniques for structures that last.' },
  { icon: '🤝', title: 'Trust', desc: 'Transparent pricing, clear timelines, and honest communication always.' },
];

const team = [
  { role: 'Project Head', desc: 'Strategy, partner coordination, pricing decisions, and final quality approval.', icon: '👷' },
  { role: 'Digital Marketing', desc: 'Social media content, paid ads, lead generation, and analytics tracking.', icon: '📱' },
  { role: 'Content & Media', desc: 'Reels, site visit videos, before/after content, testimonials, and creatives.', icon: '🎬' },
  { role: 'Sales Executive', desc: 'Enquiry handling, requirement analysis, follow-ups, and site booking.', icon: '📞' },
];

export default function About() {
  return (
    <div className="about page-wrapper page-wrapper--about" id="page-about">
      {/* Page Hero */}
      <section className="page-hero" id="about-hero">
        <div className="page-hero__bg" aria-hidden="true">
          <img
            src="/images/about-hero-bg.png"
            alt=""
            className="page-hero__bg-img"
            loading="eager"
          />
          <div className="page-hero__bg-overlay"></div>
        </div>
        
        {/* Decorative elements */}
        <div className="hero__orb hero__orb--1" aria-hidden="true"></div>
        <div className="hero__orb hero__orb--2" aria-hidden="true"></div>

        <div className="container page-hero__content">
          <ScrollReveal animation="scale">
            <span className="section__badge">🌿 Our Story</span>
            <h1 className="page-hero__title">About GreenWay</h1>
            <p className="page-hero__subtitle">
              We are not just builders — we are custodians of India's traditional 
              construction heritage, bringing old-world charm to modern spaces.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section section--glass about-mission" id="about-mission">
        <div className="about-mission__bg" aria-hidden="true">
          <img
            src="/images/about-hero-bg.png"
            alt=""
            className="about-mission__bg-img"
            loading="lazy"
          />
          <div className="about-mission__bg-overlay"></div>
        </div>

        {/* 3D Decorative floaters */}
        <div className="deco-float deco-float--plant" style={{ top: '15%', right: '5%', opacity: 0.1 }}>🌿</div>
        <div className="deco-float deco-float--light" style={{ bottom: '10%', left: '5%' }}></div>

        <div className="container about-mission__grid">
          <ScrollReveal animation="left" className="about-mission__text">
            <span className="section__badge">🎯 Our Mission</span>
            <h2 className="section__title">Building India's Eco-Future</h2>
            <div className="divider"></div>
            <p className="about-mission__desc">
              GreenWay Traditional Roof & Mud Architecture Solutions was born from a 
              simple belief — India's ancient construction methods are not just 
              beautiful, they are brilliantly engineered for our climate.
            </p>
            <p className="about-mission__desc">
              Our skilled execution team brings years of hands-on experience with 
              raw materials, labour management, and on-site delivery. Combined with 
              our digital marketing and sales backbone, we offer a complete solution 
              from enquiry to finished project.
            </p>
            <p className="about-mission__desc" style={{ color: 'var(--color-accent-light)', fontWeight: 600 }}>
              "Execution team builds houses, we build their business."
            </p>
          </ScrollReveal>
          
          <div className="about-mission__visual">
            <ScrollReveal animation="right" delay={100}>
              <div className="about-mission__card glass-card">
                <span style={{ fontSize: '3rem' }}>🏡</span>
                <h3>Green Roof</h3>
                <p>Natural materials, natural cooling</p>
              </div>
            </ScrollReveal>
            <ScrollReveal animation="right" delay={200}>
              <div className="about-mission__card glass-card">
                <span style={{ fontSize: '3rem' }}>🧱</span>
                <h3>Mud Architecture</h3>
                <p>Age-old techniques, modern strength</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section section--glass-dark about-values" id="about-values">
        <div className="deco-float deco-float--light" style={{ top: '20%', left: '15%' }}></div>
        <div className="deco-float deco-float--beam" style={{ top: '10%', right: '25%' }}></div>
        
        <div className="container">
          <ScrollReveal animation="up">
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-3xl)' }}>
              <span className="section__badge">💎 Our Values</span>
              <h2 className="section__title" style={{ textAlign: 'center' }}>What Drives Us</h2>
              <div className="divider divider--center"></div>
            </div>
          </ScrollReveal>
          
          <div className="about-values__grid">
            {values.map((v, i) => (
              <ScrollReveal 
                key={i} 
                animation="scale" 
                delay={i * 100}
              >
                <div className="glass-card about-values__card">
                  <span className="about-values__icon">{v.icon}</span>
                  <h3 className="about-values__title">{v.title}</h3>
                  <p className="about-values__desc">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section section--glass about-timeline" id="about-timeline">
        <div className="about-timeline__bg" aria-hidden="true">
          <img
            src="/images/stats-bg.png"
            alt=""
            className="about-timeline__bg-img"
            loading="lazy"
          />
          <div className="about-timeline__bg-overlay"></div>
        </div>

        <div className="deco-float deco-float--plant" style={{ top: '30%', left: '5%', opacity: 0.08 }}>🎋</div>
        <div className="deco-float deco-float--plant" style={{ bottom: '20%', right: '5%', opacity: 0.08 }}>🌿</div>

        <div className="container">
          <ScrollReveal animation="up">
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-3xl)' }}>
              <span className="section__badge">📈 Our Journey</span>
              <h2 className="section__title" style={{ textAlign: 'center' }}>Growth Roadmap</h2>
              <div className="divider divider--center"></div>
            </div>
          </ScrollReveal>
          
          <div className="about-timeline__track">
            {timeline.map((item, i) => (
              <ScrollReveal 
                key={i} 
                animation={i % 2 === 0 ? 'left' : 'right'} 
                delay={100}
                className="about-timeline__item-wrapper"
              >
                <div className="about-timeline__item">
                  <div className="about-timeline__marker">
                    <span className="about-timeline__dot"></span>
                  </div>
                  <div className="glass-card about-timeline__card">
                    <span className="about-timeline__year">{item.year}</span>
                    <h3 className="about-timeline__title">{item.title}</h3>
                    <p className="about-timeline__desc">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section section--glass-dark about-team" id="about-team">
        <div className="deco-float deco-float--light" style={{ bottom: '15%', right: '20%' }}></div>
        
        <div className="container">
          <ScrollReveal animation="up">
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-3xl)' }}>
              <span className="section__badge">👥 Our Team</span>
              <h2 className="section__title" style={{ textAlign: 'center' }}>Team Structure</h2>
              <p className="section__subtitle section__subtitle--center">
                A dedicated team covering every aspect — from strategy to execution.
              </p>
              <div className="divider divider--center"></div>
            </div>
          </ScrollReveal>
          
          <div className="about-team__grid">
            {team.map((t, i) => (
              <ScrollReveal 
                key={i} 
                animation="scale" 
                delay={i * 100}
              >
                <div className="glass-card about-team__card">
                  <span className="about-team__icon">{t.icon}</span>
                  <h3 className="about-team__role">{t.role}</h3>
                  <p className="about-team__desc">{t.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
