// Writes a markdown copy next to every built page (dist/themes.html gets
// dist/themes.md). functions/_middleware.js serves it to clients that ask for
// markdown. Runs at the end of `build`.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import TurndownService from 'turndown'

const SITE = 'https://tweakit.today'
const dist = fileURLToPath(new URL('../dist/', import.meta.url))

const turndown = new TurndownService({
  headingStyle: 'atx',
  codeBlockStyle: 'fenced',
  bulletListMarker: '-',
})

const hasClass = (node, name) => (node.getAttribute('class') ?? '').split(/\s+/).includes(name)

// Buttons need the page's scripts, and the site header and footer are menus.
turndown.remove(
  (node) =>
    ['BUTTON', 'SCRIPT', 'STYLE', 'NAV'].includes(node.nodeName) ||
    (node.nodeName === 'HEADER' && node.id === 'header'),
)

// The old price is only crossed out by its styling.
turndown.addRule('crossedOut', {
  filter: (node) => hasClass(node, 'line-through'),
  replacement: (content) => `\n\n~~${content}~~\n\n`,
})

// Cards wrap a picture, heading and text in one link. Markdown links can't
// hold blocks, so link the heading instead.
turndown.addRule('cardLink', {
  filter: (node) => node.nodeName === 'A' && /<h[1-6]/i.test(node.innerHTML),
  replacement: (content, node) =>
    content.trim().replace(/^(#+) (.*)$/m, (_, level, text) => `${level} [${text}](${node.getAttribute('href')})`),
})

function decode(text) {
  const entities = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", '#x27': "'" }
  return text.replace(/&(amp|lt|gt|quot|#39|#x27);/g, (_, name) => entities[name])
}

function toMarkdown(html, pageUrl) {
  const title = html.match(/<title[^>]*>([^<]*)<\/title>/)?.[1]
  const description = html.match(/<meta\s+name="description"\s+content="([^"]*)"/)?.[1]
  const main = html.match(/<main[\s>][\s\S]*<\/main>/)?.[0]
  if (!title || !main) throw new Error(`No <title> or <main> in ${pageUrl}`)

  // Links and images must still work when the markdown is read elsewhere.
  const absolute = main.replace(
    /(\s(?:href|src)=")([/#][^"]*)"/g,
    (_, attribute, path) => `${attribute}${new URL(decode(path), pageUrl)}"`,
  )

  return [
    '---',
    `title: ${JSON.stringify(decode(title))}`,
    ...(description ? [`description: ${JSON.stringify(decode(description))}`] : []),
    `url: ${pageUrl}`,
    '---',
    '',
    turndown.turndown(absolute),
    '',
  ].join('\n')
}

const pages = readdirSync(dist, { recursive: true }).filter(
  (file) => file.endsWith('.html') && file !== '404.html',
)
for (const file of pages) {
  const path = file.replaceAll('\\', '/').replace(/(^index)?\.html$/, '')
  const html = readFileSync(join(dist, file), 'utf8')
  writeFileSync(join(dist, file.replace(/\.html$/, '.md')), toMarkdown(html, `${SITE}/${path}`))
}
console.log(`Wrote ${pages.length} markdown pages`)
