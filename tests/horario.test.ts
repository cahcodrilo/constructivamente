import { test } from 'node:test';
import assert from 'node:assert/strict';
import { estadoAbierto } from '../src/lib/horario.ts';
import { horario, feriados } from '../src/data/negocio.ts';

const caso = (iso: string) => estadoAbierto(new Date(iso), horario, feriados);

test('martes 10:00 Santiago → abierto, cierra 12:00', () => {
  assert.deepEqual(caso('2026-12-01T13:00:00Z'), { abierto: true, texto: 'Abierto ahora · cierra 12:00' });
});

test('martes 12:30 → cerrado, abre mañana 09:00', () => {
  assert.deepEqual(caso('2026-12-01T15:30:00Z'), { abierto: false, texto: 'Cerrado · abre mañana 09:00' });
});

test('sábado → cerrado, abre el lunes 09:00', () => {
  assert.deepEqual(caso('2026-12-05T14:00:00Z'), { abierto: false, texto: 'Cerrado · abre el lunes 09:00' });
});

test('feriado 8 de diciembre (martes) 10:00 → cerrado', () => {
  assert.equal(caso('2026-12-08T13:00:00Z').abierto, false);
});
