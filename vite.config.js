import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { SITE_URL, fullTitle, pageMeta } from './src/pageMeta.js'

const escapeHtml = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')

function replaceOnce(html, pattern, value) {
  if (html.split(pattern).length !== 2) throw new Error('Expected one match in index.html for ' + pattern)
  return html.replace(pattern, () => value)
}

// Crawlers and link previews that do not run JavaScript only see the HTML file,
// so every page gets its own copy with the right title, description and address.
function pageHtml() {
  let outDir
  return {
    name: 'page-html',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const template = readFileSync(resolve(outDir, 'index.html'), 'utf8')
      for (const { path, title, description, noindex } of Object.values(pageMeta)) {
        const pageTitle = escapeHtml(fullTitle(title))
        const text = escapeHtml(description)
        let html = replaceOnce(template, /<title>[^<]*<\/title>/, `<title>${pageTitle}</title>`)
        for (const [name, value] of [
          ['name="description"', text],
          ['property="og:title"', pageTitle],
          ['property="og:description"', text],
          ['name="twitter:title"', pageTitle],
          ['name="twitter:description"', text],
          ['name="robots"', noindex ? 'noindex' : 'index, follow'],
        ]) {
          html = replaceOnce(html, new RegExp(`<meta ${name} content="[^"]*" />`), `<meta ${name} content="${value}" />`)
        }
        if (path) {
          html = replaceOnce(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${SITE_URL + path}" />`)
          html = replaceOnce(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${SITE_URL + path}" />`)
        } else {
          html = replaceOnce(html, /<meta property="og:url" content="[^"]*" \/>/, '')
          html = replaceOnce(html, /<link rel="canonical" href="[^"]*" \/>/, '')
        }
        const file = path === '/' ? 'index.html' : path ? path.slice(1) + '.html' : '404.html'
        writeFileSync(resolve(outDir, file), html)
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), pageHtml()],
})
