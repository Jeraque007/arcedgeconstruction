import SEO from '../components/SEO'
import SolutionCarousel from '../components/SolutionCarousel'
import { pageMeta } from '../pageMeta'
import { services } from '../services'
import './Services.css'

export default function Services() {
  return (
    <div className="services-page">
      <SEO {...pageMeta.services} />

      <section className="services-hero">
        <div className="services-hero-content">
          <h1>Our Services</h1>
          <p>Complete construction, renovation, and maintenance solutions for residential and commercial properties.</p>
        </div>
      </section>

      <section className="services-grid-section">
        <nav className="services-jump" aria-label="Jump to a service">
          {services.map(({ id, name }) => (
            <a key={id} href={'#' + id}>{name}</a>
          ))}
        </nav>
        <div className="services-list">
          {services.map(({ id, name, Icon, summary, expect, items, images }) => (
            <article key={id} id={id} className="service-block">
              <SolutionCarousel images={images} label={name + ' gallery'} />
              <div className="service-text">
                <div className="service-title">
                  <span className="service-icon"><Icon size={26} strokeWidth={2} aria-hidden="true" /></span>
                  <h2>{name}</h2>
                </div>
                <p>{summary}</p>
                <p className="service-expect"><strong>What to expect:</strong> {expect}</p>
                <ul className="service-block-list">
                  {items.map((item) => (
                    <li key={item}>
                      <span className="service-check" aria-hidden="true">&#10003;</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <p className="photo-note">Some photos are for illustration.</p>
      </section>

      <section className="camo-band">
        <div className="camo-panel">
          <h2>Need a Quote?</h2>
          <p>Contact us today for a free, no-obligation quotation on any of our services.</p>
          <div className="camo-actions">
            <a href="tel:0829660061" className="btn btn-primary">&#9742; 082 966 0061</a>
            <a href="mailto:quote@arcedgeconstruction.co.za" className="btn btn-outline">&#9993; Email for Quote</a>
            <a href="https://wa.me/27829660061" target="_blank" rel="noopener noreferrer" className="btn btn-outline">WhatsApp</a>
          </div>
        </div>
      </section>
    </div>
  )
}