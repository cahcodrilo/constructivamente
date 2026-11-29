// Registro de ánimo: vive solo en el teléfono (localStorage). Nunca se envía a ningún servidor.

export type Nivel = 1 | 2 | 3 | 4 | 5;
export type Registro = { fecha: string; nivel: Nivel; emocion?: string };
export const CLAVE = 'cm-animo-v1';

export const NIVELES: readonly { nivel: Nivel; texto: string }[] = [
  { nivel: 1, texto: 'Muy mal' },
  { nivel: 2, texto: 'Mal' },
  { nivel: 3, texto: 'Más o menos' },
  { nivel: 4, texto: 'Bien' },
  { nivel: 5, texto: 'Muy bien' },
];
export const EMOCIONES: readonly string[] = ['alegría', 'calma', 'pena', 'rabia', 'miedo', 'cansancio'];

export function registrar(lista: Registro[], nuevo: Registro): Registro[] {
  return [...lista.filter((r) => r.fecha !== nuevo.fecha), nuevo].sort((a, b) => a.fecha.localeCompare(b.fecha));
}

/** Fecha local YYYY-MM-DD desplazada en `dias`. Se calcula en UTC para no depender del huso. */
export function sumarDias(fecha: string, dias: number): string {
  const d = new Date(fecha + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
}

export function semana(lista: Registro[], hoy: string): (Registro | null)[] {
  const porFecha = new Map(lista.map((r) => [r.fecha, r]));
  return Array.from({ length: 7 }, (_, i) => porFecha.get(sumarDias(hoy, i - 6)) ?? null);
}

const valido = (r: unknown): r is Registro =>
  !!r && typeof r === 'object' &&
  typeof (r as Registro).fecha === 'string' && /^\d{4}-\d{2}-\d{2}$/.test((r as Registro).fecha) &&
  [1, 2, 3, 4, 5].includes((r as Registro).nivel) &&
  ((r as Registro).emocion === undefined || typeof (r as Registro).emocion === 'string');

export function leer(storage: Pick<Storage, 'getItem'> | null): Registro[] {
  if (!storage) return [];
  try {
    const datos = JSON.parse(storage.getItem(CLAVE) ?? '[]');
    if (!Array.isArray(datos)) return [];
    // Una emoción que ya no está en la lista (renombrada o quitada) se descarta; el día se conserva.
    return datos.filter(valido).map((r) => (r.emocion === undefined || EMOCIONES.includes(r.emocion) ? r : { fecha: r.fecha, nivel: r.nivel }));
  } catch {
    return [];
  }
}

export function guardar(storage: Pick<Storage, 'setItem'> | null, lista: Registro[]): boolean {
  if (!storage) return false;
  try {
    storage.setItem(CLAVE, JSON.stringify(lista));
    return true;
  } catch {
    return false;
  }
}

/** Hoy en Santiago, como YYYY-MM-DD. */
export function hoySantiago(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Santiago' }).format(now);
}
