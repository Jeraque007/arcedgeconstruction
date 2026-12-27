import { useState } from 'react'
import SEO from '../components/SEO'
import NfcCard from '../components/NfcCard'
import QuoteForm from '../components/QuoteForm'
import { Link } from 'react-router-dom'
import './Home.css'

const serviceHighlights = [
  { icon: '\u26EA', title: 'Roofing', desc: 'Repairs, waterproofing, painting, insulation & full replacements' },
  { icon: '\u2600', title: 'Solar', desc: 'Panel installation, inverters, battery backup & hybrid systems' },
  { icon: '\uD83D\uDCA7', title: 'Plumbing', desc: 'Burst pipes, geysers, bathroom renovations & drain cleaning' },
  { icon: '\u26A1', title: 'Electrical', desc: 'COC certificates, DB boards, wiring & generator switches' },
  { icon: '\uD83C\uDFA8', title: 'Painting', desc: 'Interior, exterior, commercial & waterproof coatings' },
  { icon: '\uD83D\uDEE0', title: 'Maintenance', desc: 'Property, office, school & shopping centre maintenance' },
]

export default function Home() {
  const [showCard, setShowCard] = useState(false)
  const [showQuote, setShowQuote] = useState(false)

  return (
    <div className="home">
      <SEO
        path="/"
        description="Arc Edge Construction - Professional roofing, solar, plumbing, electrical, painting and construction services in Benoni & Gauteng."
      />

      <section className="hero">
        <div className="hero-bg-glow"></div>
        <div className="hero-content">
          <div className="hero-badge">Benoni &amp; Gauteng Service Area</div>
          <h1 className="hero-title-single">Your Vision.<br/>Our Edge.</h1>
          <p className="hero-subtitle">
            Arc Edge Construction delivers expert roofing, solar, plumbing, electrical,
            painting, and full property maintenance services across Benoni and Gauteng.
            Quality workmanship, reliable service, and competitive pricing.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => setShowQuote(true)}>
              Send an Inquiry
            </button>
            <Link to="/services" className="btn btn-outline">
              Explore Services
            </Link>
            <a href="https://wa.me/27829660061" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              Schedule a Call
            </a>
            <button className="btn btn-digital-card" onClick={() => setShowCard(true)}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 8.32a7.43 7.43 0 0 1 0 7.36" />
                <path d="M9.46 6.21a11.76 11.76 0 0 1 0 11.58" />
                <path d="M12.91 4.1a16.07 16.07 0 0 1 0 15.8" />
                <path d="M16.37 2a20.4 20.4 0 0 1 0 20" />
              </svg>
              <span>Digital Card</span>
            </button>
          </div>
          <div className="hero-trust">
            <div className="hero-trust-item">
              <span className="trust-icon">&#10003;</span>
              <span>Licensed &amp; Insured</span>
            </div>
            <div className="hero-trust-item">
              <span className="trust-icon">&#10003;</span>
              <span>Free Quotes</span>
            </div>
            <div className="hero-trust-item">
              <span className="trust-icon">&#10003;</span>
              <span>Quality Guaranteed</span>
            </div>
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="about-container">
          <div className="section-header">
            <h2>Who We Are</h2>
            <p>Your trusted construction partner in Gauteng</p>
          </div>
          <div className="about-grid">
            <div className="about-text">
              <p>
                Arc Edge Construction is a full-service construction and maintenance company
                based in Benoni, Gauteng. We specialise in residential and commercial projects,
                offering everything from roofing and solar installations to plumbing, electrical
                work, and complete property maintenance.
              </p>
              <p>
                Our team of skilled professionals is committed to delivering quality workmanship
                on every project. Whether you need a simple repair or a complete renovation,
                we bring the expertise, reliability, and attention to detail that your property deserves.
              </p>
              <div className="about-stats">
                <div className="stat-item">
                  <span className="stat-number">10+</span>
                  <span className="stat-label">Services</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">Gauteng</span>
                  <span className="stat-label">Service Area</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">24/7</span>
                  <span className="stat-label">Emergency</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="services-overview">
        <div className="services-overview-container">
          <div className="section-header">
            <h2>What We Offer</h2>
            <p>Comprehensive construction and maintenance solutions</p>
          </div>
          <div className="services-grid">
            {serviceHighlights.map((service, i) => (
              <Link to="/services" key={i} className="service-highlight-card glow-card">
                <span className="service-icon">{service.icon}</span>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </Link>
            ))}
          </div>
          <div className="services-cta">
            <Link to="/services" className="btn btn-primary">View All Services</Link>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-glow"></div>
        <div className="cta-content">
          <h2>Ready to Start Your Project?</h2>
          <p>Get in touch for a free quote. We service Benoni, East Rand, and the greater Gauteng area.</p>
          <div className="cta-actions">
            <button className="btn btn-primary" onClick={() => setShowQuote(true)}>Send an Inquiry</button>
            <a href="https://wa.me/27829660061" target="_blank" rel="noopener noreferrer" className="btn btn-outline">Schedule a Call</a>
            <button className="btn btn-digital-card" onClick={() => setShowCard(true)}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 8.32a7.43 7.43 0 0 1 0 7.36" />
                <path d="M9.46 6.21a11.76 11.76 0 0 1 0 11.58" />
                <path d="M12.91 4.1a16.07 16.07 0 0 1 0 15.8" />
                <path d="M16.37 2a20.4 20.4 0 0 1 0 20" />
              </svg>
              <span>Digital Card</span>
            </button>
          </div>
        </div>
      </section>

      {showCard && <NfcCard onClose={() => setShowCard(false)} />}
      {showQuote && <QuoteForm onClose={() => setShowQuote(false)} />}
    </div>
  )
}