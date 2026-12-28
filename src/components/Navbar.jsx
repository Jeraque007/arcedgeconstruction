import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinksClass = 'navbar-links' + (menuOpen ? ' active' : '')

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <img src="/images/logo-light.webp" width="480" height="311" alt="Arc Edge Construction" />
          <span className="navbar-logo-text">
            <span className="arc">ARC</span><span className="edge">EDGE</span>
          </span>
        </Link>

        <ul className={navLinksClass}>
          <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
          <li><Link to="/services" onClick={() => setMenuOpen(false)}>Services</Link></li>
          <li><Link to="/terms" onClick={() => setMenuOpen(false)}>Terms</Link></li>
        </ul>

        <div className="navbar-cta">
          <a href="tel:0829660061" className="navbar-phone">
            &#9742; 082 966 0061
          </a>
        </div>

        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  )
}