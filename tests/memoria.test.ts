import { test } from 'node:test';
import assert from 'node:assert/strict';
import { crearTablero, voltear, ocultarNoEncontradas, type Carta } from '../src/lib/memoria.ts';

const rngFijo = () => 0.42;

test('nivel 1/2/3 → 4/6/8 pares, cada par dos veces', () => {
  for (const [nivel, pares] of [[1, 4], [2, 6], [3, 8]] as const) {
    const t = crearTablero(nivel, rngFijo);
    assert.equal(t.length, pares * 2);
    const conteo = new Map<string, number>();
    t.forEach((c) => conteo.set(c.par, (conteo.get(c.par) ?? 0) + 1));
    assert.equal(conteo.size, pares);
    assert.ok([...conteo.values()].every((n) => n === 2));
    assert.ok(t.every((c) => !c.visible && !c.encontrada));
  }
});

const indicesDe = (t: Carta[], par: string) => t.flatMap((c, i) => (c.par === par ? [i] : []));

test('voltear dos iguales → "par" y ambas encontradas', () => {
  let t = crearTablero(1, rngFijo);
  const [a, b] = indicesDe(t, t[0].par);
  let r = voltear(t, a); assert.equal(r.evento, 'primera'); t = r.tablero;
  r = voltear(t, b); assert.equal(r.evento, 'par');
  assert.ok(r.tablero[a].encontrada && r.tablero[b].encontrada);
});

test('voltear dos distintas → "fallo"; una tercera mientras hay dos visibles → "nada"', () => {
  let t = crearTablero(1, rngFijo);
  const a = 0;
  const b = t.findIndex((c) => c.par !== t[0].par);
  t = voltear(t, a).tablero;
  const r = voltear(t, b);
  assert.equal(r.evento, 'fallo');
  const c = r.tablero.findIndex((x, i) => i !== a && i !== b);
  assert.equal(voltear(r.tablero, c).evento, 'nada');
  const oculto = ocultarNoEncontradas(r.tablero);
  assert.ok(oculto.every((x) => !x.visible));
});

test('voltear una carta ya visible → "nada"', () => {
  const t = voltear(crearTablero(1, rngFijo), 0).tablero;
  assert.equal(voltear(t, 0).evento, 'nada');
});

test('última pareja → "fin"', () => {
  let t = crearTablero(1, rngFijo);
  const pares = [...new Set(t.map((c) => c.par))];
  let ultimo = '';
  for (const p of pares) {
    const [a, b] = indicesDe(t, p);
    t = voltear(t, a).tablero;
    const r = voltear(t, b);
    t = r.tablero; ultimo = r.evento;
  }
  assert.equal(ultimo, 'fin');
});
