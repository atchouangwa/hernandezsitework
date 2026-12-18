import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Canonical home of the site. The Vercel address is kept out of search by vercel.json.
const site = process.env.PUBLIC_SITE_URL || 'https://www.hernandezsitework.com';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => !/\/(thank-you|404)$/.test(page),
      lastmod: new Date(),
    }),
  ],
});
