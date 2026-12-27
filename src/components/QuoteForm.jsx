import { useEffect, useRef, useState } from 'react'
import Modal from './Modal'
import './QuoteForm.css'

const BUILD_TYPES = [
  { id: 'repair', label: 'Repair' },
  { id: 'upgrade', label: 'Upgrade' },
  { id: 'new-build', label: 'New Build' },
  { id: 'maintenance', label: 'Maintenance' },
]

const CONTACT_FALLBACK = 'We could not send your request. Please check your connection and try again, or call 082 966 0061.'

export default function QuoteForm({ onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    requirements: '',
    expectedCompletion: '',
    budget: '',
    buildType: [],
    website: '', // Spam trap: hidden from people, checked by the API
  })
  const [status, setStatus] = useState('idle') // idle, sending, success, error
  const [quoteNumber, setQuoteNumber] = useState('')
  const [confirmationSent, setConfirmationSent] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')

  const successHeading = useRef(null)

  useEffect(() => {
    if (status === 'success') successHeading.current?.focus()
  }, [status])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleBuildType = (typeId) => {
    setFormData((prev) => {
      const exists = prev.buildType.includes(typeId)
      return {
        ...prev,
        buildType: exists
          ? prev.buildType.filter((t) => t !== typeId)
          : [...prev.buildType, typeId],
      }
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    setErrorMsg('')

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await response.json().catch(() => null)

      if (!response.ok || !data?.success) {
        throw new Error(data?.error || CONTACT_FALLBACK)
      }

      setQuoteNumber(data.quoteNumber)
      setConfirmationSent(data.confirmationSent !== false)
      setStatus('success')
    } catch (err) {
      // fetch throws a TypeError when the network is down
      setErrorMsg(err instanceof TypeError ? CONTACT_FALLBACK : err.message)
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <Modal className="quote-overlay" label="Quote request sent" onClose={onClose}>
        <div className="quote-modal">
          <button className="quote-close" onClick={onClose} aria-label="Close">&times;</button>
          <div className="quote-success">
            <div className="quote-success-icon">&#10003;</div>
            <h2 ref={successHeading} tabIndex={-1}>Quote Request Sent!</h2>
            <div className="quote-ref">
              <span className="quote-ref-label">Reference Number</span>
              <span className="quote-ref-number">{quoteNumber}</span>
            </div>
            <p>Thank you for contacting ArcEdge Construction. We will get back to you within <strong>8 business hours</strong>.</p>
            <p className="quote-success-note">
              {confirmationSent
                ? 'A confirmation has been sent to your email. Please check your inbox (and spam folder).'
                : 'We received your request, but could not email you a confirmation. Please keep your reference number.'}
            </p>
            <button className="btn btn-primary" onClick={onClose}>Close</button>
          </div>
        </div>
      </Modal>
    )
  }

  return (
    <Modal className="quote-overlay" label="Request a quote" onClose={onClose}>
      <div className="quote-modal quote-modal-form">
        <button className="quote-close" onClick={onClose} aria-label="Close">&times;</button>

        <div className="quote-header">
          <h2>Request a Quote</h2>
          <p>Fill in your details and we will get back to you within 8 business hours.</p>
        </div>

        <form onSubmit={handleSubmit} className="quote-form">
          <div className="quote-form-grid">
            <div className="quote-field">
              <label htmlFor="quote-name">Full Name *</label>
              <input
                id="quote-name"
                type="text"
                name="name"
                autoComplete="name"
                maxLength={100}
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your full name"
              />
            </div>

            <div className="quote-field">
              <label htmlFor="quote-email">Email Address *</label>
              <input
                id="quote-email"
                type="email"
                name="email"
                autoComplete="email"
                maxLength={254}
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your@email.com"
              />
            </div>

            <div className="quote-field">
              <label htmlFor="quote-phone">Contact Number *</label>
              <input
                id="quote-phone"
                type="tel"
                name="phone"
                autoComplete="tel"
                maxLength={30}
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="082 000 0000"
              />
            </div>

            <div className="quote-field">
              <label htmlFor="quote-address">Address or Area</label>
              <input
                id="quote-address"
                type="text"
                name="address"
                autoComplete="street-address"
                maxLength={200}
                value={formData.address}
                onChange={handleChange}
                placeholder="e.g. Benoni, Boksburg, etc."
              />
            </div>
          </div>

          <fieldset className="quote-field">
            <legend>Build Type</legend>
            <div className="quote-checkboxes">
              {BUILD_TYPES.map((type) => (
                <label key={type.id} className={'quote-checkbox' + (formData.buildType.includes(type.id) ? ' active' : '')}>
                  <input
                    type="checkbox"
                    checked={formData.buildType.includes(type.id)}
                    onChange={() => handleBuildType(type.id)}
                  />
                  <span className="quote-checkbox-box">
                    {formData.buildType.includes(type.id) && <span>&#10003;</span>}
                  </span>
                  <span>{type.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="quote-field">
            <label htmlFor="quote-requirements">Requirements *</label>
            <textarea
              id="quote-requirements"
              name="requirements"
              maxLength={5000}
              value={formData.requirements}
              onChange={handleChange}
              required
              placeholder="Describe what you need done..."
              rows="4"
            ></textarea>
          </div>

          <div className="quote-form-grid">
            <div className="quote-field">
              <label htmlFor="quote-completion">Expected Completion</label>
              <input
                id="quote-completion"
                type="text"
                name="expectedCompletion"
                maxLength={100}
                value={formData.expectedCompletion}
                onChange={handleChange}
                placeholder="e.g. Within 2 weeks, ASAP, Flexible"
              />
            </div>

            <div className="quote-field">
              <label htmlFor="quote-budget">Budget Range</label>
              <input
                id="quote-budget"
                type="text"
                name="budget"
                maxLength={100}
                value={formData.budget}
                onChange={handleChange}
                placeholder="e.g. R5,000 - R15,000"
              />
            </div>
          </div>

          {status === 'error' && (
            <div className="quote-error" role="alert">
              <p>{errorMsg}</p>
            </div>
          )}

          <div className="quote-trap" aria-hidden="true">
            <label htmlFor="quote-website">Leave this field empty</label>
            <input
              id="quote-website"
              type="text"
              name="website"
              value={formData.website}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary quote-submit"
            disabled={status === 'sending'}
          >
            {status === 'sending' ? 'Sending...' : 'Submit Quote Request'}
          </button>
        </form>
      </div>
    </Modal>
  )
}