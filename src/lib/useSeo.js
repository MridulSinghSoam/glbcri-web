import { useEffect } from 'react'

const HOME_TITLE = 'GLBCRI · GL Bajaj Centre for Research and Incubation'
export const pageTitle = (title) => (title ? `${title} · GLBCRI` : HOME_TITLE)

// While scripts/prerender.js renders a page, the title and description land here.
export const seo = { title: null, description: '', noindex: false }

function setMeta(name, content) {
  let tag = document.querySelector(`meta[name="${name}"]`)
  if (!content) return tag?.remove()
  if (!tag) {
    tag = document.createElement('meta')
    tag.name = name
    document.head.appendChild(tag)
  }
  tag.content = content
}

// Sets the page <title>, meta description and canonical address for each route.
export function useSeo(title, description, { noindex = false } = {}) {
  if (import.meta.env.SSR) Object.assign(seo, { title, description: description || '', noindex })
  useEffect(() => {
    document.title = pageTitle(title)
    if (description) setMeta('description', description)
    setMeta('robots', noindex ? 'noindex' : '')
    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) canonical.href = new URL(window.location.pathname, canonical.href).href
  }, [title, description, noindex])
}
