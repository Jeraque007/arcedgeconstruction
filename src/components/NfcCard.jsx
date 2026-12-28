import { useState } from 'react'
import Modal from './Modal'
import './NfcCard.css'

export default function NfcCard({ onClose }) {
  const [flipped, setFlipped] = useState(false)

  const VCARD_URL = '/pieter.vcf'

  const handleDownload = () => {
    window.location.href = VCARD_URL
  }

  return (
    <Modal className="nfc-overlay" label="Digital business card" onClose={onClose}>
      <div className="nfc-modal">
        <button className="nfc-close" onClick={onClose} aria-label="Close digital card">
          &times;
        </button>

        <div className={'nfc-card-wrapper' + (flipped ? ' flipped' : '')}>
          {/* Front - Business Card Image */}
          <div className="nfc-card-face nfc-card-front" inert={flipped}>
            <img src="/images/business-card.webp" width="1400" height="800" alt="Arc Edge Construction business card: Pieter, 082 966 0061, quote@arcedgeconstruction.co.za, covering Benoni and Gauteng area" className="nfc-card-image" />
          </div>

          {/* Back - Action Buttons with CardEmoticon icons */}
          <div className="nfc-card-face nfc-card-back" inert={!flipped}>
            <div className="nfc-back-content">
              <h3>Connect With Us</h3>
              <div className="nfc-actions-grid">
                <a href="tel:0829660061" className="nfc-action-tile">
                  <img src="/images/CardEmoticon.png" alt="" className="nfc-tile-icon" />
                  <span>Call Us</span>
                </a>
                <a href="https://wa.me/27829660061" target="_blank" rel="noopener noreferrer" className="nfc-action-tile">
                  <img src="/images/CardEmoticon.png" alt="" className="nfc-tile-icon" />
                  <span>WhatsApp</span>
                </a>
                <a href="mailto:quote@arcedgeconstruction.co.za" className="nfc-action-tile">
                  <img src="/images/CardEmoticon.png" alt="" className="nfc-tile-icon" />
                  <span>Email</span>
                </a>
                <a href="https://www.arcedgeconstruction.co.za" target="_blank" rel="noopener noreferrer" className="nfc-action-tile">
                  <img src="/images/CardEmoticon.png" alt="" className="nfc-tile-icon" />
                  <span>Website</span>
                </a>
                <a href="https://www.facebook.com/arcedgeconstruction" target="_blank" rel="noopener noreferrer" className="nfc-action-tile">
                  <img src="/images/CardEmoticon.png" alt="" className="nfc-tile-icon" />
                  <span>Facebook</span>
                </a>
                <button className="nfc-action-tile" onClick={handleDownload}>
                  <img src="/images/CardEmoticon.png" alt="" className="nfc-tile-icon" />
                  <span>Save Contact</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Flip Button */}
        <button className="nfc-flip-trigger" onClick={() => setFlipped(!flipped)}>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
            <path d="M21 3v5h-5" />
            <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
            <path d="M3 21v-5h5" />
          </svg>
          <span>{flipped ? 'View Card' : 'Quick Links'}</span>
        </button>
      </div>
    </Modal>
  )
}