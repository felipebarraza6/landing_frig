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

## Sección Indicadores (3D)

- Todo vive en `src/scripts/app.js`:
  - `stats()` arma la sección y las 6 tarjetas con cifras.
  - `kitchenStart()` revisa WebGL, carga three.js y llama a `kitchenInit()`.
  - `kitchenInit()` arma la escena: zonas del local, drakkar, personajes (`person()`),
    Frig core con los 17 flujos del menú de Frig, etiquetas y animación (`frame`).
- Las cifras vienen de `STATS` (misma forma que `/landing-stats/` de la API):
  negocios, sucursales, pedidos, pedidos de 30 días, comandas y sucursales por módulo.
  Para mostrar más cifras hay que agregarlas en la API (`apps/plan_checkout/landing_stats.py` en yggdra_arq).
- Sin WebGL se muestran las tarjetas HTML (clase `k3fail`).

## Rendimiento

- three.js se descarga en segundo plano y el 3D solo se dibuja cuando la sección está en pantalla.
- Resolución máxima 1,25x y baja sola hasta 0,75x si el equipo va lento.
- Solo 2 luces puntuales activas (fogata y Frig core); las sombras se recalculan cada 2 cuadros.

## Pruebas de diseño

- `public/pruebas/personajes/`: página de prueba de los personajes en pixel art 3D,
  con botón de modo pixel. Se abre en `/landing_frig/pruebas/personajes/` (sin indexar).
- `src/scripts/personajes-voxel.js`: la función de esos personajes, lista para pasar a la escena.
