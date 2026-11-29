import { test } from 'node:test';
import assert from 'node:assert/strict';
import { debeReproducir, type CondicionVideo } from '../src/lib/video.ts';

const base: CondicionVideo = { visible: true, pestanaActiva: true, reducido: false, ahorroDatos: false, paginaCargada: true };

test('reproduce cuando todo acompaña', () => assert.equal(debeReproducir(base), true));
test('no reproduce fuera de pantalla', () => assert.equal(debeReproducir({ ...base, visible: false }), false));
test('no reproduce con la pestaña oculta', () => assert.equal(debeReproducir({ ...base, pestanaActiva: false }), false));
test('no reproduce con movimiento reducido', () => assert.equal(debeReproducir({ ...base, reducido: true }), false));
test('no reproduce con ahorro de datos', () => assert.equal(debeReproducir({ ...base, ahorroDatos: true }), false));
test('no reproduce antes de que la página termine de cargar (no compite con el LCP)', () =>
  assert.equal(debeReproducir({ ...base, paginaCargada: false }), false));
