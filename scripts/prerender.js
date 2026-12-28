// Runs after `vite build`. Writes a ready-made HTML file for every page, plus robots.txt and
// sitemap.xml. Visitors still get the normal React app: it takes over once it has loaded.
//
// Site address: SITE_URL if set, otherwise the project's main domain on Vercel. So when glbcri.org
// is connected in Vercel, the next deploy uses it here by itself.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL
const base = (process.env.SITE_URL || (vercelHost ? `https://${vercelHost}` : 'https://glbcri-web.vercel.app')).replace(/\/$/, '')

const { loadForBuild, pagePaths, render } = await import(pathToFileURL(join(process.cwd(), 'dist-ssr/entry-server.js')).href)
console.log((await loadForBuild()) ? 'prerender: using content from the admin panel' : 'prerender: admin panel database not reachable, using the built-in content')

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const template = readFileSync('dist/index.html', 'utf8')
// Pages without a file (old .php links, events added after the last deploy) get the empty app.
writeFileSync('dist/app.html', template)

const swap = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`prerender: ${pattern} not found in index.html`)
  return html.replace(pattern, () => value)
}

const listed = []
for (const path of pagePaths()) {
  const page = render(path, base)
  const url = base + path
  let html = template
  html = swap(html, /<title>[\s\S]*?<\/title>/, `<title>${esc(page.title)}</title>`)
  html = swap(html, /<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${esc(page.description)}" />`)
  html = swap(html, /<meta property="og:title"[\s\S]*?\/>/, `<meta property="og:title" content="${esc(page.title)}" />`)
  html = swap(html, /<meta property="og:description"[\s\S]*?\/>/, `<meta property="og:description" content="${esc(page.description)}" />`)
  html = swap(html, /<\/head>/, `  <link rel="canonical" href="${esc(url)}" />
    <meta property="og:url" content="${esc(url)}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="GLBCRI" />
    <meta property="og:image" content="${base}/images/glbcri/hero-aktu-award.jpg" />${page.noindex ? '\n    <meta name="robots" content="noindex" />' : ''}
    <script type="application/ld+json">${JSON.stringify(page.jsonLd).replace(/</g, '\\u003c')}</script>
  </head>`)
  html = swap(html, /<div id="root"><\/div>/, `<div id="root">${page.html}</div>`)
  const file = path === '/' ? 'dist/index.html' : `dist${path}/index.html`
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
  if (!page.noindex) listed.push(url)
}

writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${listed.map((u) => `  <url><loc>${esc(u)}</loc></url>`).join('\n')}
</urlset>
`)
writeFileSync('dist/robots.txt', `# Search engines and AI assistants are welcome.
User-agent: OAI-SearchBot
Allow: /

User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${base}/sitemap.xml
`)
rmSync('dist-ssr', { recursive: true, force: true })
console.log(`prerender: ${listed.length} pages for ${base}`)
