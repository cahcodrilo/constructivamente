// Agenda: Calendly se carga solo cuando la persona lo pide.
export type EstadoAgenda = 'inicial' | 'cargando' | 'listo' | 'error';
export type EventoAgenda = 'tocar' | 'cargado' | 'timeout' | 'error';

export function urlCalendly(base: string, dominio: string): string {
  const u = new URL(base);
  u.searchParams.set('hide_landing_page_details', '1');
  u.searchParams.set('hide_gdpr_banner', '1');
  u.searchParams.set('primary_color', '0f6b69');
  u.searchParams.set('embed_type', 'Inline');
  u.searchParams.set('embed_domain', dominio);
  return u.toString();
}

export function estadoAgenda(evento: EventoAgenda, actual: EstadoAgenda): EstadoAgenda {
  if (evento === 'tocar') return actual === 'listo' || actual === 'cargando' ? actual : 'cargando';
  if (actual !== 'cargando') return actual;
  return evento === 'cargado' ? 'listo' : 'error';
}

/** Calendly avisa con postMessage ({ event: 'calendly.*' }) cuando su widget realmente cargó.
 *  `onload` del iframe no sirve: también se dispara con la página de error del navegador. */
export function esMensajeCalendly(origen: string, data: unknown): boolean {
  return origen === 'https://calendly.com' && !!data && typeof data === 'object' &&
    typeof (data as { event?: unknown }).event === 'string' && (data as { event: string }).event.startsWith('calendly.');
}
