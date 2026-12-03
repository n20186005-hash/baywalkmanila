import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import cloudflare from '@astrojs/cloudflare';
import process from 'node:process';

const site = process.env.SITE_URL || 'https://baywalkmanila.com';

export default defineConfig({
  site: site,
  trailingSlash: 'always',
  output: 'server',
  session: false,
  adapter: cloudflare({
    imageService: 'passthrough',
  }),
  integrations: [
    ...(site ? [sitemap({ customPages: [`${site.replace(/\/$/, '')}/`] })] : []),
  ],
});

