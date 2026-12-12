# opengrab-landing

Landing de [OpenGrab](https://github.com/Skydope/OpenGrab), hecha con Astro 7.5 como sitio estático.

```bash
npm install
npm run dev      # http://localhost:4321/
npm run build    # genera dist/
npm run check    # chequeo de tipos
```

- Textos: `src/i18n/es.ts` (por defecto, `/`) y `src/i18n/en.ts` (`/en/`).
- Descargas: `src/lib/release.ts`. Los botones apuntan a `releases/latest/download/<archivo>`; el build consulta la API de GitHub solo para mostrar la versión y los tamaños, y si falla usa valores de respaldo.
- Despliegue: Vercel (estático, sin adapter). `site` sale de `VERCEL_PROJECT_PRODUCTION_URL`; con dominio propio, fijarlo en `astro.config.mjs`.
