import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import './ReviewList.css'

export default function ReviewList() {
  const [reviews, setReviews] = useState([])

  useEffect(() => {
    let active = true
    supabase
      .from('reviews')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (active && data) setReviews(data)
      })
    return () => { active = false }
  }, [])

  if (reviews.length === 0) return null

  return (
    <div className="review-list">
      <h3>What Our Clients Say</h3>
      {reviews.map((review) => (
        <div key={review.id} className="review-card">
          <div className="review-header">
            <strong>{review.name}</strong>
            <span className="review-stars">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</span>
          </div>
          <p>{review.message}</p>
        </div>
      ))}
    </div>
  )
}
