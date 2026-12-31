# landing_frig

Landing de Frig en Astro, separada de la app (felipebarraza6/frig).

- `npm install` y `npm run dev` para trabajar en local.
- `npm run build` deja el sitio estático en `dist/`.
- Cada push a `main` publica el staging en GitHub Pages: https://felipebarraza6.github.io/landing_frig/

## Peso

La página no carga three.js al abrir. El 3D (plan e indicadores) se descarga solo
cuando su sección aparece en pantalla.

## Estructura

- `src/pages/index.astro`: el HTML de la página.
- `src/styles/landing.css`: los estilos.
- `src/scripts/app.js`: la lógica de las secciones y las dos escenas 3D.
