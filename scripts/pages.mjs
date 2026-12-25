/* Runs after `vite build`. Writes a real HTML file for every page, so opening or refreshing any
   address answers 200, and each one has its own title, description and preview picture.
   The words come from src/content/meta.js, the same place the live site reads them. */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const SITE = 'https://ethangoldstein.dev'
const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
const { pages } = await vite.ssrLoadModule('/src/content/meta.js')
await vite.close()

const shell = await readFile('dist/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const address = (path) => SITE + (path === '/' ? '/' : `${path}/`)

function page({ path, title, text, image }, extra = '') {
  const set = (html, attr, name, value) => {
    const tag = new RegExp(`(<meta ${attr}="${name}" content=")[^"]*(")`)
    if (!tag.test(html)) throw new Error(`index.html has no ${name} tag`)
    return html.replace(tag, (_, a, b) => a + esc(value) + b)
  }
  let html = shell.replace(/<title>[^<]*<\/title>/, () => `<title>${esc(title)}</title>`)
  html = set(html, 'name', 'description', text)
  for (const [attr, kind] of [['property', 'og'], ['name', 'twitter']]) {
    html = set(html, attr, `${kind}:title`, title)
    html = set(html, attr, `${kind}:description`, text)
    if (image) {
      html = set(html, attr, `${kind}:image`, SITE + image)
      html = set(html, attr, `${kind}:image:alt`, title)
    }
  }
  html = set(html, 'property', 'og:url', address(path))
  // a project's own picture isn't 1200 by 630, so don't claim it is
  if (image) html = html.replace(/\s*<meta property="og:image:(width|height|type)"[^>]*>/g, '')
  return html.replace('</head>', `  <link rel="canonical" href="${address(path)}" />\n${extra}  </head>`)
}

const write = async (path, html) => {
  const dir = `dist${path === '/' ? '' : path}`
  await mkdir(dir, { recursive: true })
  await writeFile(`${dir}/index.html`, html)
}

for (const p of pages) await write(p.path, page(p))

// addresses from the old site: the app sends them on to About
const about = pages.find((p) => p.path === '/about')
for (const old of ['/background', '/skills', '/interests']) await write(old, page(about))

await writeFile('dist/404.html', page({ ...pages[0], title: 'Page not found · Ethan Goldstein' }, '    <meta name="robots" content="noindex" />\n').replace(/\s*<link rel="canonical"[^>]*>/, ''))
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${address(p.path)}</loc></url>`).join('\n')}\n</urlset>\n`)
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
console.log(`${pages.length} pages, 3 old addresses, 404, sitemap and robots written`)
