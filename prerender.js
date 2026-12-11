import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const template = fs.readFileSync(path.resolve(__dirname, 'dist/index.html'), 'utf-8')
const { render } = await import('./dist-server/entry-server.js')

const blogsContent = fs.readFileSync('src/data/blogs.ts', 'utf-8')
const blogSlugs = [...blogsContent.matchAll(/slug:\s*"([^"]+)"/g)].map(m => m[1])

const routesToPrerender = [
  '/',
  '/my-story',
  '/how-i-help',
  '/book',
  '/stories',
  '/blog',
  '/sitemap',
  '/what-i-treat/alcohol',
  '/what-i-treat/drug-addiction',
  '/what-i-treat/anxiety',
  '/what-i-treat/depression',
  '/what-i-treat/cocaine',
  ...blogSlugs.map(slug => `/blog/${slug}`),
  '/404'
]

for (const url of routesToPrerender) {
  const helmetContext = {}
  let appHtml = render(url, helmetContext)

  // React 19 renders <Helmet> tags inline in the body, where Google ignores
  // canonicals. Move the page's title/meta/canonical into <head>, replacing
  // the template's home-page defaults.
  const headTagRe = /<title>[\s\S]*?<\/title>|<meta (?:name|property)="[^"]+"[^>]*\/?>|<link rel="canonical"[^>]*\/?>/g
  const pageHeadTags = appHtml.match(headTagRe) || []
  appHtml = appHtml.replace(headTagRe, '')

  const { helmet } = helmetContext
  let html = template
  for (const tag of pageHeadTags) {
    const meta = tag.match(/^<meta (name|property)="([^"]+)"/)
    if (tag.startsWith('<title>')) html = html.replace(/<title>[\s\S]*?<\/title>\s*/, '')
    else if (meta) html = html.replace(new RegExp(`<meta ${meta[1]}="${meta[2]}"[^>]*>\\s*`), '')
  }
  html = html.replace('</head>', `${pageHeadTags.join('\n')}\n</head>`)
  html = html.replace(`<!--app-html-->`, () => appHtml)

  if (helmet) {
    if (helmet.title) {
      html = html.replace(/<title>.*?<\/title>/, helmet.title.toString())
    }
    const metaAndLinks = `${helmet.meta ? helmet.meta.toString() : ''}\n${helmet.link ? helmet.link.toString() : ''}`
    html = html.replace('</head>', `${metaAndLinks}\n</head>`)
  }

  const filePath = url === '/' ? 'index.html' : url === '/404' ? '404.html' : `${url.replace(/^\//, '')}/index.html`
  const absolutePath = path.resolve(__dirname, 'dist', filePath)
  
  fs.mkdirSync(path.dirname(absolutePath), { recursive: true })
  fs.writeFileSync(absolutePath, html)
  console.log('pre-rendered:', filePath)
}

console.log('✨ All pages prerendered successfully!')
