import { test } from 'node:test';
import assert from 'node:assert/strict';
import { preguntas, resultado, mensajeWhatsApp, urlWhatsApp } from '../src/lib/orientacion.ts';

test('hay 6 preguntas con ids esperados y "motivo" es múltiple', () => {
  assert.deepEqual(preguntas.map((p) => p.id), ['para', 'motivo', 'desde', 'afecta', 'modalidad', 'cuando']);
  assert.equal(preguntas.find((p) => p.id === 'motivo')!.multiple, true);
  assert.ok(preguntas.find((p) => p.id === 'motivo')!.opciones.some((o) => o.id === 'autolesion'));
});

test('autolesión → crisis, la primera sugerencia es la línea *4141 y aparece el 131', () => {
  const r = resultado({ para: ['yo'], motivo: ['animo', 'autolesion'], afecta: ['mucho'] });
  assert.equal(r.crisis, true);
  assert.match(r.sugerencias[0], /\*4141/);
  assert.ok(r.sugerencias.some((s) => s.includes('131')));
});

test('niño + colegio → sin crisis, resumen dice para quién', () => {
  const r = resultado({ para: ['nino'], motivo: ['colegio'] });
  assert.equal(r.crisis, false);
  assert.ok(r.resumen.includes('Para tu hijo o hija (niño/a)'));
});

test('afecta mucho → "Vale la pena conversarlo pronto"; poco → "Un buen momento para empezar"', () => {
  assert.equal(resultado({ afecta: ['mucho'] }).titulo, 'Vale la pena conversarlo pronto');
  assert.equal(resultado({ afecta: ['poco'] }).titulo, 'Un buen momento para empezar');
});

test('necesita otro horario → sugerencia de coordinar por WhatsApp', () => {
  const r = resultado({ cuando: ['otro'] });
  assert.ok(r.sugerencias.some((s) => /WhatsApp/.test(s) && /coordinar/.test(s)));
});

test('urlWhatsApp codifica tildes, saltos de línea, & y #', () => {
  const texto = 'Hola Carmen & equipo #1\nñandú';
  assert.equal(urlWhatsApp('56929278284', texto), 'https://wa.me/56929278284?text=' + encodeURIComponent(texto));
});

test('mensajeWhatsApp resume sin pre-escribir la autolesión', () => {
  const m = mensajeWhatsApp({ para: ['adolescente'], motivo: ['ansiedad', 'autolesion'], modalidad: ['online'] });
  assert.ok(m.startsWith('Hola Carmen, hice la orientación en tu web:'));
  assert.ok(!/daño/i.test(m));
  assert.match(m, /adolescente/i);
  assert.match(m, /online/i);
});
