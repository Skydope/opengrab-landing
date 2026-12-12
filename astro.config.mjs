import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Vercel expone su dominio al hacer el build; se usa para canonical, OG y sitemap.
// Con dominio propio, reemplazar por la URL fija (ej. 'https://opengrab.app').
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

export default defineConfig({
  site: host ? `https://${host}` : 'http://localhost:4321',
  integrations: [sitemap()],
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
  },
});
