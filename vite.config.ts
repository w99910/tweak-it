import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import type {} from 'vite-ssg'
import { posts } from './src/blog/posts'

const site = 'https://tweakit.today'

// Pages listed in sitemap.xml. Blog posts are added from src/blog/posts.ts,
// so a new post is included automatically.
const pages: { path: string; changefreq: string; priority: string; lastmod?: string }[] = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/themes', changefreq: 'monthly', priority: '0.9' },
  { path: '/transparent-youtube', changefreq: 'monthly', priority: '0.8' },
  { path: '/blog', changefreq: 'weekly', priority: '0.7' },
  ...posts.map((post) => ({
    path: `/blog/${post.slug}`,
    changefreq: 'monthly',
    priority: '0.7',
    lastmod: post.updated ?? post.published,
  })),
  { path: '/privacy-policy', changefreq: 'yearly', priority: '0.3' },
  { path: '/terms-and-conditions', changefreq: 'yearly', priority: '0.3' },
]

const sitemap = () =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...pages.map(
      (p) =>
        `  <url><loc>${site}${p.path}</loc>${p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : ''}<changefreq>${p.changefreq}</changefreq><priority>${p.priority}</priority></url>`,
    ),
    '</urlset>',
    '',
  ].join('\n')

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  ssr: {
    // Splide ships ESM in a .js file without "type": "module", which older
    // Node versions can't load during pre-rendering. Bundle it instead.
    noExternal: ['@splidejs/splide', '@splidejs/splide-extension-auto-scroll'],
  },
  ssgOptions: {
    onFinished() {
      writeFileSync(fileURLToPath(new URL('./dist/sitemap.xml', import.meta.url)), sitemap())
    },
  },
})
