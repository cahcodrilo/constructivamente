import { test } from 'node:test';
import assert from 'node:assert/strict';
import { urlCalendly, estadoAgenda } from '../src/lib/agenda.ts';

test('urlCalendly agrega parámetros de embebido y color', () => {
  assert.equal(
    urlCalendly('https://calendly.com/constructivamente'),
    'https://calendly.com/constructivamente?hide_landing_page_details=1&hide_gdpr_banner=1&primary_color=0f6b69',
  );
});

test('máquina de estados de la agenda', () => {
  assert.equal(estadoAgenda('tocar', 'inicial'), 'cargando');
  assert.equal(estadoAgenda('cargado', 'cargando'), 'listo');
  assert.equal(estadoAgenda('timeout', 'cargando'), 'error');
  assert.equal(estadoAgenda('error', 'cargando'), 'error');
  assert.equal(estadoAgenda('timeout', 'listo'), 'listo');
  assert.equal(estadoAgenda('tocar', 'error'), 'cargando');
  assert.equal(estadoAgenda('tocar', 'listo'), 'listo');
});
