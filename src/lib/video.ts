// Video de fondo (el agua del sitio original): solo corre cuando aporta y no molesta.
export type CondicionVideo = { visible: boolean; pestanaActiva: boolean; reducido: boolean; ahorroDatos: boolean; paginaCargada: boolean };

export function debeReproducir(c: CondicionVideo): boolean {
  return c.paginaCargada && c.visible && c.pestanaActiva && !c.reducido && !c.ahorroDatos;
}
