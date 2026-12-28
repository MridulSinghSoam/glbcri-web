// Used only at build time by scripts/prerender.js: turns each page into plain HTML so search
// engines and AI assistants can read it without running JavaScript.
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { AppRoutes } from './App'
import { events } from './data/events'
import { faqs } from './data/faq'
import { recognitions, site } from './data/site'
import { loadForBuild } from './lib/cms'
import { pageTitle, seo } from './lib/useSeo'

export { loadForBuild }

const PAGES = [
  '/', '/programs', '/funding', '/startup-funding-greater-noida', '/startups', '/events', '/events/gallery', '/events/newsletters', '/events/press',
  '/about', '/about/vision-mission', '/about/directors', '/about/mous', '/iic', '/iic/achievements', '/iic/members', '/iic/innovation-ambassadors',
  '/iic/yukti', '/iic/submit-report', '/e-cell', '/contact', '/apply',
]
export const pagePaths = () => [...PAGES, ...events.map((e) => `/events/${e.slug}`)]

export function render(path, base) {
  const html = renderToString(<StaticRouter location={path}><AppRoutes /></StaticRouter>)
  return { html, title: pageTitle(seo.title), description: seo.description, noindex: seo.noindex, jsonLd: structuredData(path, base) }
}

// Machine-readable facts (schema.org), taken from the same data the pages show.
function structuredData(path, base) {
  const abs = (u) => (u ? new URL(u, base).href : undefined)
  const org = {
    '@type': 'Organization',
    '@id': `${base}/#organization`,
    name: site.fullName,
    alternateName: ['GLBCRI', 'GL Bajaj Center for Research and Incubation'],
    description: 'Startup incubator in Greater Noida, set up by GL Bajaj Institute of Technology and Management. MSME-recognised Business Incubator and DST NIDHI PRAYAS Centre.',
    url: `${base}/`,
    logo: abs('/images/glbcri/logo.png'),
    email: site.email,
    telephone: site.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.lines.slice(0, 2).join(', '),
      addressLocality: 'Greater Noida',
      addressRegion: 'Uttar Pradesh',
      postalCode: (site.address.lines.join(' ').match(/\b\d{6}\b/) || [])[0],
      addressCountry: 'IN',
    },
    areaServed: ['Greater Noida', 'Noida', 'Uttar Pradesh'],
    parentOrganization: { '@type': 'CollegeOrUniversity', name: 'GL Bajaj Institute of Technology and Management', url: 'https://www.glbitm.org/' },
    award: recognitions.map((r) => r.title),
    sameAs: [site.social.linkedin, site.social.instagram.url, site.social.youtube, site.social.facebook].filter(Boolean),
  }
  const graph = [org]
  if (path === '/') graph.push({ '@type': 'WebSite', '@id': `${base}/#website`, name: 'GLBCRI', url: `${base}/`, publisher: { '@id': org['@id'] } })
  if (path === '/programs') {
    graph.push({ '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) })
  }
  const e = path.startsWith('/events/') && events.find((x) => path === `/events/${x.slug}`)
  if (e) {
    graph.push({
      '@type': 'Event', name: e.title, description: e.summary, startDate: e.date, endDate: e.endDate || e.date, image: abs(e.image), url: abs(path),
      location: e.venue ? { '@type': 'Place', name: e.venue, address: e.venue } : undefined, organizer: { '@id': org['@id'] },
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}
