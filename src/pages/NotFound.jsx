import { Link, useLocation } from 'react-router-dom'
import SEO from '../components/SEO'
import { pageMeta } from '../pageMeta'
import './NotFound.css'

export default function NotFound() {
  const { pathname } = useLocation()

  return (
    <section className="not-found">
      <SEO {...pageMeta.notFound} path={pathname} />
      <h1>Page not found</h1>
      <p>This page does not exist or has moved. You can go back to the homepage or see what we do.</p>
      <div className="not-found-actions">
        <Link to="/" className="btn btn-primary">Go to homepage</Link>
        <Link to="/services" className="btn btn-outline">View services</Link>
      </div>
    </section>
  )
}
