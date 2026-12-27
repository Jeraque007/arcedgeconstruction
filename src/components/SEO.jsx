import { useEffect } from 'react'

const SITE_URL = 'https://www.arcedgeconstruction.co.za'
const DEFAULT_TITLE = 'Arc Edge Construction | Roofing, Solar, Plumbing & More | Benoni & Gauteng'

function setAttribute(selector, name, value) {
  document.querySelector(selector)?.setAttribute(name, value)
}

export default function SEO({ title, description, path, noindex = false }) {
  useEffect(() => {
    const fullTitle = title ? title + ' | Arc Edge Construction' : DEFAULT_TITLE
    const url = SITE_URL + (path ?? window.location.pathname)

    document.title = fullTitle
    setAttribute('meta[property="og:title"]', 'content', fullTitle)
    setAttribute('meta[name="twitter:title"]', 'content', fullTitle)
    setAttribute('meta[property="og:url"]', 'content', url)
    setAttribute('link[rel="canonical"]', 'href', url)
    setAttribute('meta[name="robots"]', 'content', noindex ? 'noindex' : 'index, follow')

    if (description) {
      setAttribute('meta[name="description"]', 'content', description)
      setAttribute('meta[property="og:description"]', 'content', description)
      setAttribute('meta[name="twitter:description"]', 'content', description)
    }
  }, [title, description, path, noindex])

  return null
}
