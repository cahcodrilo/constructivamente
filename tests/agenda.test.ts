import { test } from 'node:test';
import assert from 'node:assert/strict';
import { urlCalendly, estadoAgenda } from '../src/lib/agenda.ts';

test('urlCalendly agrega parámetros de embebido (para que Calendly avise con postMessage) y color', () => {
  assert.equal(
    urlCalendly('https://calendly.com/constructivamente', 'constructivamente.cl'),
    'https://calendly.com/constructivamente?hide_landing_page_details=1&hide_gdpr_banner=1&primary_color=0f6b69&embed_type=Inline&embed_domain=constructivamente.cl',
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

import { esMensajeCalendly } from '../src/lib/agenda.ts';

test('solo los mensajes de Calendly marcan la agenda como lista', () => {
  assert.equal(esMensajeCalendly('https://calendly.com', { event: 'calendly.page_height', payload: {} }), true);
  assert.equal(esMensajeCalendly('https://calendly.com', { event: 'otra.cosa' }), false);
  assert.equal(esMensajeCalendly('https://evil.example', { event: 'calendly.page_height' }), false);
  assert.equal(esMensajeCalendly('https://calendly.com', 'texto'), false);
  assert.equal(esMensajeCalendly('https://calendly.com', null), false);
});
