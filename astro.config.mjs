import { defineConfig } from 'astro/config';

// GitHub Pages: el sitio vive en /landing_frig/ mientras sea staging.
// Para el dominio propio basta con quitar `base` y cambiar `site`.
export default defineConfig({
  site: 'https://felipebarraza6.github.io',
  base: '/landing_frig',
  build: { inlineStylesheets: 'never' },
  vite: { build: { chunkSizeWarningLimit: 900 } },
});
