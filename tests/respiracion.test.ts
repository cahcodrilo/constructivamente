import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fase, ciclos, PATRON } from '../src/lib/respiracion.ts';

test('patrón 4-2-6', () => assert.deepEqual(PATRON, { inhala: 4000, sosten: 2000, exhala: 6000 }));
test('t=0 → inhala, progreso 0, quedan 4 s', () => assert.deepEqual(fase(0), { fase: 'inhala', progreso: 0, segundosRestantes: 4 }));
test('t=5000 → sosten', () => assert.equal(fase(5000).fase, 'sosten'));
test('t=9000 → exhala a la mitad, quedan 3 s', () => {
  const f = fase(9000);
  assert.equal(f.fase, 'exhala');
  assert.equal(f.progreso, 0.5);
  assert.equal(f.segundosRestantes, 3);
});
test('t=12000 → inhala de nuevo', () => assert.equal(fase(12000).fase, 'inhala'));
test('ciclos(1)=5, ciclos(3)=15, ciclos(5)=25', () => {
  assert.equal(ciclos(1), 5);
  assert.equal(ciclos(3), 15);
  assert.equal(ciclos(5), 25);
});
