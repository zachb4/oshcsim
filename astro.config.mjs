// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://oshcsim.com',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  // Old addresses from the Google Site and the 2024 poster QR code keep working.
  redirects: {
    '/home': '/',
    '/cric': '/models/cric/',
    '/edt': '/models/edt/',
    '/chest-reopening': '/models/chest-reopening/',
    '/contact': '/request/',
  },
});
