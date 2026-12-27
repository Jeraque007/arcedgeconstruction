import { useEffect } from 'react'
import { SITE_URL, fullTitle } from '../pageMeta'

function setAttribute(selector, name, value) {
  document.querySelector(selector)?.setAttribute(name, value)
}

export default function SEO({ title, description, path, noindex = false }) {
  useEffect(() => {
    const pageTitle = fullTitle(title)
    const url = SITE_URL + (path ?? window.location.pathname)

    document.title = pageTitle
    setAttribute('meta[property="og:title"]', 'content', pageTitle)
    setAttribute('meta[name="twitter:title"]', 'content', pageTitle)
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
