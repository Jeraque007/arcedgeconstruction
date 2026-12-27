import SEO from '../components/SEO'
import './Services.css'

const services = [
  {
    category: 'Roofing',
    image: '/images/roofing.jpeg',
    items: ['Roof Repairs', 'Roof Leak Detection', 'Roof Waterproofing', 'Roof Painting', 'Roof Insulation', 'Roof Replacement', 'Roof Timber Repairs']
  },
  {
    category: 'Ceilings',
    image: '/images/ceilings.jpeg',
    items: ['Ceiling Installation', 'Ceiling Repairs', 'Suspended Ceilings', 'Cornices', 'Bulkheads']
  },
  {
    category: 'Walls',
    image: '/images/walls.jpeg',
    items: ['Bricklaying', 'Plastering', 'Crack Repairs', 'Retaining Walls', 'Boundary Walls']
  },
  {
    category: 'Painting',
    image: '/images/painting.jpeg',
    items: ['Interior Painting', 'Exterior Painting', 'Commercial Painting', 'Waterproof Coatings', 'Damp Proofing']
  },
  {
    category: 'Plumbing',
    image: '/images/plumbing.jpeg',
    items: ['Burst Pipes', 'Geyser Installation', 'Geyser Repairs', 'Bathroom Renovations', 'Kitchen Plumbing', 'Drain Cleaning']
  },
  {
    category: 'Electrical',
    image: '/images/electrical.jpeg',
    items: ['Electrical Certificates (COC)', 'DB Board Upgrades', 'Fault Finding', 'New Wiring', 'Lighting Installation', 'Generator Changeover Switches']
  },
  {
    category: 'Solar',
    image: '/images/solar.jpeg',
    items: ['Solar Panel Installation', 'Inverter Installation', 'Battery Backup Systems', 'Hybrid Solar Systems', 'Solar Maintenance']
  },
  {
    category: 'Water',
    image: '/images/water.jpeg',
    items: ['JoJo Tank Installation', 'Water Pumps', 'Pressure Pumps', 'Rainwater Harvesting', 'Irrigation Systems']
  },
  {
    category: 'Flooring',
    image: '/images/flooring.jpeg',
    items: ['Floor Tiling', 'Vinyl Flooring', 'Laminate Flooring', 'Epoxy Flooring', 'Screeding']
  },
  {
    category: 'Exterior',
    image: '/images/exterior.jpeg',
    items: ['Paving', 'Driveways', 'Concrete Slabs', 'Carports', 'Pergolas', 'Decking', 'Fencing', 'Gates']
  },
  {
    category: 'Maintenance',
    image: '/images/maintenance.jpeg',
    items: ['General Property Maintenance', 'Office Maintenance', 'School Maintenance', 'Shopping Centre Maintenance', 'Preventative Maintenance', 'Handyman Services']
  }
]

export default function Services() {
  return (
    <div className="services-page">
      <SEO
        title="Services"
        path="/services"
        description="Arc Edge Construction offers roofing, solar, plumbing, electrical, painting, flooring, and maintenance services in Benoni & Gauteng."
      />

      <section className="services-hero">
        <div className="services-hero-glow"></div>
        <div className="services-hero-content">
          <h1>Our Services</h1>
          <p>Complete construction, renovation, and maintenance solutions for residential and commercial properties.</p>
        </div>
      </section>

      <section className="services-grid-section">
        <div className="services-grid-container">
          {services.map((service, i) => (
            <div key={i} className="service-block glow-card">
              <div className="service-block-image-wrap">
                <img src={service.image} alt={service.category} className="service-block-image" width="720" height="480" loading={i < 3 ? 'eager' : 'lazy'} />
              </div>
              <div className="service-block-header">
                <h2>{service.category}</h2>
              </div>
              <ul className="service-block-list">
                {service.items.map((item, j) => (
                  <li key={j}>
                    <span className="service-check">&#10003;</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="services-cta-section">
        <div className="services-cta-glow"></div>
        <div className="services-cta-content">
          <h2>Need a Quote?</h2>
          <p>Contact us today for a free, no-obligation quotation on any of our services.</p>
          <div className="services-cta-actions">
            <a href="tel:0829660061" className="btn btn-primary">&#9742; 082 966 0061</a>
            <a href="mailto:quote@arcedgeconstruction.co.za" className="btn btn-outline">&#9993; Email for Quote</a>
            <a href="https://wa.me/27829660061" target="_blank" rel="noopener noreferrer" className="btn btn-outline">WhatsApp</a>
          </div>
        </div>
      </section>
    </div>
  )
}