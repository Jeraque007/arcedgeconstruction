import { useState } from 'react'
import { supabase } from '../lib/supabase'
import './ReviewForm.css'

export default function ReviewForm({ onSubmitted }) {
  const [name, setName] = useState('')
  const [rating, setRating] = useState(5)
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('submitting')

    const { error } = await supabase.from('reviews').insert([
      { name, rating, message }
    ])

    if (error) {
      setStatus('error')
    } else {
      setStatus('success')
      setName('')
      setRating(5)
      setMessage('')
      if (onSubmitted) onSubmitted()
    }
  }

  return (
    <form className="review-form" onSubmit={handleSubmit}>
      <h3>Leave a Review</h3>
      <input
        type="text"
        placeholder="Your name"
        aria-label="Your name"
        disabled={status === 'submitting'}
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <select aria-label="Rating" disabled={status === 'submitting'} value={rating} onChange={(e) => setRating(Number(e.target.value))}>
        {[5, 4, 3, 2, 1].map((r) => (
          <option key={r} value={r}>{r} Star{r !== 1 ? 's' : ''}</option>
        ))}
      </select>
      <textarea
        placeholder="Your review..."
        aria-label="Your review"
        disabled={status === 'submitting'}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
      />
      <button type="submit" className="btn btn-primary" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Submitting...' : 'Submit Review'}
      </button>
      {status === 'success' && <p className="form-msg success">Thank you! Your review is pending approval.</p>}
      {status === 'error' && <p className="form-msg error">Something went wrong. Please try again.</p>}
    </form>
  )
}
