import type { Estado } from './horario.ts';

/** Traduce el estado abierto/cerrado al lenguaje de una consulta (cuándo respondo WhatsApp). */
export function etiquetaAtencion(e: Estado): string {
  return e.texto
    .replace('Abierto ahora · cierra', 'Respondiendo ahora · hasta')
    .replace('Cerrado · abre', 'Fuera de horario · vuelvo');
}
