// Agenda: Calendly se carga solo cuando la persona lo pide.
export type EstadoAgenda = 'inicial' | 'cargando' | 'listo' | 'error';
export type EventoAgenda = 'tocar' | 'cargado' | 'timeout' | 'error';

export function urlCalendly(base: string): string {
  const u = new URL(base);
  u.searchParams.set('hide_landing_page_details', '1');
  u.searchParams.set('hide_gdpr_banner', '1');
  u.searchParams.set('primary_color', '0f6b69');
  return u.toString();
}

export function estadoAgenda(evento: EventoAgenda, actual: EstadoAgenda): EstadoAgenda {
  if (evento === 'tocar') return actual === 'listo' || actual === 'cargando' ? actual : 'cargando';
  if (actual !== 'cargando') return actual;
  return evento === 'cargado' ? 'listo' : 'error';
}
