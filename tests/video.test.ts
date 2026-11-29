import { test } from 'node:test';
import assert from 'node:assert/strict';
import { debeReproducir } from '../src/lib/video.ts';

test('reproduce solo si está visible, la pestaña está activa y no hay movimiento reducido ni ahorro de datos', () => {
  assert.equal(debeReproducir({ visible: true, pestanaActiva: true, reducido: false, ahorroDatos: false }), true);
  assert.equal(debeReproducir({ visible: false, pestanaActiva: true, reducido: false, ahorroDatos: false }), false);
  assert.equal(debeReproducir({ visible: true, pestanaActiva: false, reducido: false, ahorroDatos: false }), false);
  assert.equal(debeReproducir({ visible: true, pestanaActiva: true, reducido: true, ahorroDatos: false }), false);
  assert.equal(debeReproducir({ visible: true, pestanaActiva: true, reducido: false, ahorroDatos: true }), false);
});
