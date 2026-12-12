# opengrab-landing

Landing de [OpenGrab](https://github.com/Skydope/OpenGrab), hecha con Astro 7.5 como sitio estático.

```bash
npm install
npm run dev      # http://localhost:4321/opengrab-landing/
npm run build    # genera dist/
npm run check    # chequeo de tipos
```

- Textos: `src/i18n/es.ts` (por defecto, `/`) y `src/i18n/en.ts` (`/en/`).
- Descargas: `src/lib/release.ts`. Los botones apuntan a `releases/latest/download/<archivo>`; el build consulta la API de GitHub solo para mostrar la versión y los tamaños, y si falla usa valores de respaldo.
- Despliegue: configurado para GitHub Pages (`site` + `base` en `astro.config.mjs`). Con dominio propio, cambiar `site` y borrar `base`.
