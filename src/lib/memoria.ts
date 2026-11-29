// Memoria de emociones: parejas de cartas (memoria de trabajo y atención).
export type Carta = { id: number; par: string; visible: boolean; encontrada: boolean };
export type Evento = 'nada' | 'primera' | 'par' | 'fallo' | 'fin';

export const EMOCIONES_MEMORIA = ['alegría', 'calma', 'pena', 'rabia', 'miedo', 'sorpresa', 'cansancio', 'cariño'] as const;
const PARES: Record<1 | 2 | 3, number> = { 1: 4, 2: 6, 3: 8 };

export function crearTablero(nivel: 1 | 2 | 3, rng: () => number = Math.random): Carta[] {
  const elegidas = EMOCIONES_MEMORIA.slice(0, PARES[nivel]);
  const cartas = [...elegidas, ...elegidas];
  // Fisher–Yates con el rng inyectado
  for (let i = cartas.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [cartas[i], cartas[j]] = [cartas[j], cartas[i]];
  }
  return cartas.map((par, id) => ({ id, par, visible: false, encontrada: false }));
}

export function voltear(t: Carta[], i: number): { tablero: Carta[]; evento: Evento } {
  const c = t[i];
  const abiertas = t.filter((x) => x.visible && !x.encontrada);
  if (!c || c.visible || c.encontrada || abiertas.length >= 2) return { tablero: t, evento: 'nada' };
  const tablero = t.map((x, k) => (k === i ? { ...x, visible: true } : x));
  if (abiertas.length === 0) return { tablero, evento: 'primera' };
  const otra = abiertas[0];
  if (otra.par !== c.par) return { tablero, evento: 'fallo' };
  const marcado = tablero.map((x) => (x.par === c.par ? { ...x, encontrada: true } : x));
  return { tablero: marcado, evento: marcado.every((x) => x.encontrada) ? 'fin' : 'par' };
}

export function ocultarNoEncontradas(t: Carta[]): Carta[] {
  return t.map((x) => (x.encontrada ? x : { ...x, visible: false }));
}
