import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registrar, semana, leer, guardar, CLAVE, type Registro } from '../src/lib/animo.ts';

test('registrar dos veces el mismo día deja un registro con el último nivel', () => {
  let l: Registro[] = [];
  l = registrar(l, { fecha: '2026-12-01', nivel: 2 });
  l = registrar(l, { fecha: '2026-12-01', nivel: 4, emocion: 'calma' });
  assert.deepEqual(l, [{ fecha: '2026-12-01', nivel: 4, emocion: 'calma' }]);
});

test('registrar mantiene el orden por fecha', () => {
  let l: Registro[] = [];
  l = registrar(l, { fecha: '2026-12-03', nivel: 3 });
  l = registrar(l, { fecha: '2026-12-01', nivel: 1 });
  assert.deepEqual(l.map((r) => r.fecha), ['2026-12-01', '2026-12-03']);
});

test('semana devuelve 7 días terminando hoy, con null donde no hay registro', () => {
  const l: Registro[] = [{ fecha: '2026-12-01', nivel: 2 }, { fecha: '2026-12-07', nivel: 5 }, { fecha: '2026-11-20', nivel: 1 }];
  const s = semana(l, '2026-12-07');
  assert.equal(s.length, 7);
  assert.equal(s[0]?.fecha, '2026-12-01');
  assert.equal(s[6]?.nivel, 5);
  assert.equal(s[3], null);
});

test('semana cruza cambio de mes', () => {
  const s = semana([{ fecha: '2026-11-30', nivel: 3 }], '2026-12-02');
  assert.equal(s[4]?.fecha, '2026-11-30');
});

test('leer con storage null → []', () => {
  assert.deepEqual(leer(null), []);
});

test('leer con getItem que lanza → []', () => {
  assert.deepEqual(leer({ getItem: () => { throw new Error('SecurityError'); } }), []);
});

test('leer con JSON inválido o con forma incorrecta → []', () => {
  assert.deepEqual(leer({ getItem: () => '{no json' }), []);
  assert.deepEqual(leer({ getItem: () => '{"a":1}' }), []);
});

test('leer filtra registros malformados', () => {
  const raw = JSON.stringify([{ fecha: '2026-12-01', nivel: 3 }, { fecha: 'x', nivel: 9 }, null]);
  assert.deepEqual(leer({ getItem: (k) => (k === CLAVE ? raw : null) }), [{ fecha: '2026-12-01', nivel: 3 }]);
});

test('guardar con setItem que lanza → false sin lanzar', () => {
  assert.equal(guardar({ setItem: () => { throw new Error('QuotaExceeded'); } }, []), false);
  assert.equal(guardar(null, []), false);
});

test('guardar ok → true y escribe en CLAVE', () => {
  let k = '', v = '';
  assert.equal(guardar({ setItem: (a, b) => { k = a; v = b; } }, [{ fecha: '2026-12-01', nivel: 3 }]), true);
  assert.equal(k, 'cm-animo-v1');
  assert.deepEqual(JSON.parse(v), [{ fecha: '2026-12-01', nivel: 3 }]);
});

test('leer descarta emociones que no están en la lista (p. ej. renombradas)', () => {
  const raw = JSON.stringify([{ fecha: '2026-12-01', nivel: 3, emocion: 'tristeza' }, { fecha: '2026-12-02', nivel: 4, emocion: 'calma' }]);
  assert.deepEqual(leer({ getItem: () => raw }), [{ fecha: '2026-12-01', nivel: 3 }, { fecha: '2026-12-02', nivel: 4, emocion: 'calma' }]);
});
