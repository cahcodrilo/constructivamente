// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // [POR DEFINIR en Fase 6] GitHub Pages: site = 'https://<usuario>.github.io', base = '/<repo>'.
  site: 'https://constructivamente.cl',
  base: '/',
  build: { inlineStylesheets: 'always' },
  // esbuild en vez de lightningcss: este último pliega animation-timeline dentro del shorthand
  // `animation`, que Chrome rechaza, y se pierden los reveals ligados al scroll.
  vite: { build: { cssMinify: 'esbuild' } },
});
