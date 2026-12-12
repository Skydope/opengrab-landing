import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages (project page). Con dominio propio: cambiar `site` y borrar `base`.
export default defineConfig({
  site: 'https://skydope.github.io',
  base: '/opengrab-landing',
  integrations: [sitemap()],
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
  },
});
