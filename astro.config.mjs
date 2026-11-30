// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Por defecto, el dominio propio (Vercel). El flujo de GitHub Pages pasa SITE_URL y BASE_PATH
  // para publicar la copia en cahcodrilo.github.io/constructivamente.
  site: process.env.SITE_URL ?? 'https://constructivamente.cl',
  base: process.env.BASE_PATH ?? '/',
  build: { inlineStylesheets: 'always' },
  // esbuild en vez de lightningcss: este último pliega animation-timeline dentro del shorthand
  // `animation`, que Chrome rechaza, y se pierden los reveals ligados al scroll.
  vite: { build: { cssMinify: 'esbuild' } },
});
