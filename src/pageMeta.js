// Used by the pages at runtime and by vite.config.js to write each page's HTML.
export const SITE_URL = 'https://www.arcedgeconstruction.co.za'
const DEFAULT_TITLE = 'Arc Edge Construction | Roofing, Solar, Plumbing & More | Benoni & Gauteng'

export const fullTitle = (title) => (title ? title + ' | Arc Edge Construction' : DEFAULT_TITLE)

export const pageMeta = {
  home: {
    path: '/',
    description: 'Arc Edge Construction - Professional roofing, solar, plumbing, electrical, painting and construction services in Benoni & Gauteng.',
  },
  services: {
    path: '/services',
    title: 'Services',
    description: 'Arc Edge Construction offers roofing, solar, plumbing, electrical, painting, flooring, and maintenance services in Benoni & Gauteng.',
  },
  terms: {
    path: '/terms',
    title: 'Terms & Conditions',
    description: 'Arc Edge Construction terms and conditions - quotations, payments, warranties, and dispute resolution according to South African construction standards.',
  },
  card: {
    path: '/card',
    title: 'Digital Card',
    description: 'ArcEdge Construction - Save our contact details',
  },
  notFound: {
    title: 'Page not found',
    description: 'This page does not exist.',
    noindex: true,
  },
}
