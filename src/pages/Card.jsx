import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { pageMeta } from '../pageMeta'
import './Card.css'

export default function Card() {
  const handleSaveContact = () => {
    window.location.href = '/pieter.vcf'
  }

  return (
    <div className="card-page">
      <SEO {...pageMeta.card} />

      <div className="card-container">
        <div className="card-image-wrap">
          <img src="/images/business-card.webp" width="1400" height="800" alt="Arc Edge Construction business card: Pieter, 082 966 0061, quote@arcedgeconstruction.co.za, covering Benoni and Gauteng area" className="card-image" />
        </div>

        <div className="card-actions">
          <h2>Connect With ArcEdge</h2>

          <a href="tel:0829660061" className="card-action-btn card-btn-call">
            <span className="card-btn-icon">&#9742;</span>
            <span className="card-btn-text">
              <strong>Call Us</strong>
              <small>082 966 0061</small>
            </span>
          </a>

          <a href="https://wa.me/27829660061" target="_blank" rel="noopener noreferrer" className="card-action-btn card-btn-whatsapp">
            <span className="card-btn-icon">&#9993;</span>
            <span className="card-btn-text">
              <strong>WhatsApp</strong>
              <small>Send us a message</small>
            </span>
          </a>

          <a href="mailto:quote@arcedgeconstruction.co.za" className="card-action-btn card-btn-email">
            <span className="card-btn-icon">&#9993;</span>
            <span className="card-btn-text">
              <strong>Email</strong>
              <small>quote@arcedgeconstruction.co.za</small>
            </span>
          </a>

          <a href="https://www.arcedgeconstruction.co.za" className="card-action-btn card-btn-web">
            <span className="card-btn-icon">&#127760;</span>
            <span className="card-btn-text">
              <strong>Website</strong>
              <small>www.arcedgeconstruction.co.za</small>
            </span>
          </a>

          <a href="https://www.facebook.com/arcedgeconstruction" target="_blank" rel="noopener noreferrer" className="card-action-btn card-btn-facebook">
            <span className="card-btn-icon">f</span>
            <span className="card-btn-text">
              <strong>Facebook</strong>
              <small>Follow us</small>
            </span>
          </a>

          <a href="https://g.page/arcedgeconstruction" target="_blank" rel="noopener noreferrer" className="card-action-btn card-btn-google">
            <span className="card-btn-icon">G</span>
            <span className="card-btn-text">
              <strong>Google Business</strong>
              <small>Reviews & directions</small>
            </span>
          </a>

          <button onClick={handleSaveContact} className="card-action-btn card-btn-save">
            <span className="card-btn-icon">&#128229;</span>
            <span className="card-btn-text">
              <strong>Save Contact</strong>
              <small>Add to your phone</small>
            </span>
          </button>
        </div>

        <div className="card-footer">
          <Link to="/" className="card-home-link">Visit Full Website &rarr;</Link>
        </div>
      </div>
    </div>
  )
}