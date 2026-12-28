import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/images/logo-light.webp" width="480" height="311" loading="lazy" alt="Arc Edge Construction" />
            <p>
              Professional construction, roofing, solar, and maintenance services 
              in Benoni and across Gauteng. Quality workmanship guaranteed.
            </p>
            <div className="footer-socials">
              <a href="https://www.facebook.com/arcedgeconstruction" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                f
              </a>
              <a href="https://wa.me/27829660061" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                W
              </a>
              <a href="https://g.page/arcedgeconstruction" target="_blank" rel="noopener noreferrer" aria-label="Google Business">
                G
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/terms">Terms & Conditions</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Services</h4>
            <ul>
              <li><Link to="/services">Roofing</Link></li>
              <li><Link to="/services">Solar</Link></li>
              <li><Link to="/services">Plumbing</Link></li>
              <li><Link to="/services">Electrical</Link></li>
              <li><Link to="/services">Painting</Link></li>
              <li><Link to="/services">Maintenance</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact</h4>
            <div className="footer-contact-item">
              <span>&#9742;</span>
              <a href="tel:0829660061">082 966 0061</a>
            </div>
            <div className="footer-contact-item">
              <span>&#9993;</span>
              <a href="mailto:quote@arcedgeconstruction.co.za">quote@arcedgeconstruction.co.za</a>
            </div>
            <div className="footer-contact-item">
              <span>&#9906;</span>
              <span>Benoni, Gauteng</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Arc Edge Construction. All rights reserved.</p>
          <p className="footer-reg">Reg. 2026/586057/07</p>
          <div className="footer-bottom-links">
            <Link to="/terms">Terms & Conditions</Link>
            <a href="https://www.arcedgeconstruction.co.za">www.arcedgeconstruction.co.za</a>
          </div>
        </div>

        <p className="footer-managed">
          Website managed by{' '}
          <a href="https://www.humenera.com" target="_blank" rel="noopener">Humenera</a>
        </p>
      </div>
    </footer>
  )
}
