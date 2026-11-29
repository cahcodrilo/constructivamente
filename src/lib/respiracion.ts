// Respiración guiada: inhala 4 s · sostén 2 s · exhala 6 s (ciclo de 12 s).
export type Patron = { inhala: number; sosten: number; exhala: number };
export type Fase = 'inhala' | 'sosten' | 'exhala';
export const PATRON: Patron = { inhala: 4000, sosten: 2000, exhala: 6000 };

export function fase(tMs: number, p: Patron = PATRON): { fase: Fase; progreso: number; segundosRestantes: number } {
  const ciclo = p.inhala + p.sosten + p.exhala;
  const t = ((tMs % ciclo) + ciclo) % ciclo;
  const tramos: [Fase, number, number][] = [
    ['inhala', 0, p.inhala],
    ['sosten', p.inhala, p.sosten],
    ['exhala', p.inhala + p.sosten, p.exhala],
  ];
  const [f, inicio, dur] = tramos.find(([, ini, d]) => t >= ini && t < ini + d)!;
  const dentro = t - inicio;
  return { fase: f, progreso: dentro / dur, segundosRestantes: Math.ceil((dur - dentro) / 1000) };
}

export function ciclos(minutos: 1 | 3 | 5, p: Patron = PATRON): number {
  return Math.floor((minutos * 60000) / (p.inhala + p.sosten + p.exhala));
}
