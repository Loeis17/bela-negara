// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
// Production URL configured via SITE_URL environment variable
// Default fallback for local development only
export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL || 'https://bela-negara.vercel.app',
  compressHTML: true,
  integrations: [sitemap()],
  build: {
    inlineStylesheets: 'auto',
  },
});
