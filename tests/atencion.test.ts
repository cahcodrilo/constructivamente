import { test } from 'node:test';
import assert from 'node:assert/strict';
import { etiquetaAtencion } from '../src/lib/atencion.ts';

test('abierto → "Respondiendo ahora · hasta 12:00"', () => {
  assert.equal(etiquetaAtencion({ abierto: true, texto: 'Abierto ahora · cierra 12:00' }), 'Respondiendo ahora · hasta 12:00');
});

test('cerrado → "Fuera de horario · vuelvo mañana 09:00"', () => {
  assert.equal(etiquetaAtencion({ abierto: false, texto: 'Cerrado · abre mañana 09:00' }), 'Fuera de horario · vuelvo mañana 09:00');
});

test('cerrado hasta el lunes → "Fuera de horario · vuelvo el lunes 09:00"', () => {
  assert.equal(etiquetaAtencion({ abierto: false, texto: 'Cerrado · abre el lunes 09:00' }), 'Fuera de horario · vuelvo el lunes 09:00');
});
