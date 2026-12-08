import { readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const suppliedUrl = process.env.SITE_URL
const siteUrl = suppliedUrl ? new URL(suppliedUrl) : null

if (siteUrl && (!['https:', 'http:'].includes(siteUrl.protocol) || siteUrl.search || siteUrl.hash || siteUrl.username || siteUrl.password)) {
  throw new Error('SITE_URL must be an HTTP(S) URL without credentials, query or fragment.')
}
if (siteUrl && !siteUrl.pathname.endsWith('/')) siteUrl.pathname += '/'

const server = await createServer({ server: { middlewareMode: true, hmr: false }, optimizeDeps: { noDiscovery: true, include: [] }, appType: 'custom' })
try {
  const { render } = await server.ssrLoadModule('/src/entry-server.tsx')
  const template = await readFile('dist/index.html', 'utf8')
  const base = siteUrl ? siteUrl.href.replaceAll('&', '&amp;').replaceAll('"', '&quot;') : './'
  const meta = siteUrl
    ? `<link rel="canonical" href="${base}" />\n    <meta property="og:url" content="${base}" />`
    : ''

  const html = template
    .replaceAll('__SITE_URL__', base)
    .replace('<!-- site-url -->', meta)
    .replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`)
  await writeFile('dist/index.html', html)
} finally {
  await server.close()
}
