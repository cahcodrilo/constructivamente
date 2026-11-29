// Orientación de primera consulta. NO es un diagnóstico.
// BORRADOR: preguntas y textos para que Carmen los valide.

export type Opcion = { id: string; texto: string };
export type Pregunta = { id: string; texto: string; ayuda?: string; multiple: boolean; opciones: readonly Opcion[] };
export type Respuestas = Record<string, string[]>;
export type Resultado = { crisis: boolean; titulo: string; resumen: string[]; sugerencias: string[] };

export const preguntas: readonly Pregunta[] = [
  {
    id: 'para', texto: '¿Para quién buscas acompañamiento?', multiple: false,
    opciones: [
      { id: 'yo', texto: 'Para mí' },
      { id: 'nino', texto: 'Para mi hijo o hija (niño/a)' },
      { id: 'adolescente', texto: 'Para mi hijo o hija adolescente' },
      { id: 'familia', texto: 'Para mi pareja o familia' },
    ],
  },
  {
    id: 'motivo', texto: '¿Qué está pasando?', ayuda: 'Puedes marcar varias.', multiple: true,
    opciones: [
      { id: 'ansiedad', texto: 'Ansiedad o preocupación constante' },
      { id: 'animo', texto: 'Ánimo bajo o tristeza' },
      { id: 'estres', texto: 'Estrés o agotamiento' },
      { id: 'relaciones', texto: 'Relaciones o familia' },
      { id: 'colegio', texto: 'Colegio, aprendizaje o conducta' },
      { id: 'autoestima', texto: 'Autoestima' },
      { id: 'duelo', texto: 'Duelo o cambios importantes' },
      { id: 'autolesion', texto: 'Pensamientos de hacerse daño' },
      { id: 'otro', texto: 'Otra cosa' },
    ],
  },
  {
    id: 'desde', texto: '¿Desde cuándo?', multiple: false,
    opciones: [
      { id: 'semanas', texto: 'Hace algunas semanas' },
      { id: 'meses', texto: 'Hace meses' },
      { id: 'anios', texto: 'Hace más de un año' },
    ],
  },
  {
    id: 'afecta', texto: '¿Cuánto afecta el día a día?', multiple: false,
    opciones: [
      { id: 'poco', texto: 'Poco' },
      { id: 'bastante', texto: 'Bastante' },
      { id: 'mucho', texto: 'Mucho' },
    ],
  },
  {
    id: 'modalidad', texto: '¿Cómo te acomoda más?', multiple: false,
    opciones: [
      { id: 'online', texto: 'Online' },
      { id: 'presencial', texto: 'Presencial en Providencia' },
      { id: 'igual', texto: 'Me da igual' },
    ],
  },
  {
    id: 'cuando', texto: 'Atiendo de lunes a viernes, de 9:00 a 12:00. ¿Te acomoda?', multiple: false,
    opciones: [
      { id: 'si', texto: 'Sí, me acomoda' },
      { id: 'otro', texto: 'Necesito otro horario' },
    ],
  },
];

const texto = (pid: string, oid: string) =>
  preguntas.find((p) => p.id === pid)?.opciones.find((o) => o.id === oid)?.texto ?? oid;

const PARA: Record<string, string> = {
  yo: 'Para ti',
  nino: 'Para tu hijo o hija (niño/a)',
  adolescente: 'Para tu hijo o hija adolescente',
  familia: 'Para tu pareja o familia',
};

const TRABAJO: Record<string, string> = {
  ansiedad: 'Entender la ansiedad y practicar formas de calmarla en el momento.',
  animo: 'Reconocer qué pesa y recuperar de a poco lo que te hace bien.',
  estres: 'Ordenar las demandas y aprender a darte pausas reales.',
  relaciones: 'Mirar cómo nos vinculamos y practicar una comunicación más tranquila.',
  colegio: 'Trabajar con el niño o niña y con la familia, coordinando con el colegio si hace falta.',
  autoestima: 'Conocerte mejor y tratarte con más amabilidad.',
  duelo: 'Darle espacio a la pérdida o al cambio, a tu ritmo.',
  otro: 'Conversarlo en la primera sesión y definir juntos por dónde empezar.',
};

export const AYUDA_INMEDIATA = [
  'Si tú o la persona por quien consultas piensa en hacerse daño, no esperes: llama ahora al *4141, la Línea de Prevención del Suicidio (gratis, 24 horas, desde celulares).',
  'Si hay riesgo inmediato, llama al 131 (SAMU) o acude al servicio de urgencia más cercano.',
  'También puedes llamar a Salud Responde: 600 360 7777.',
];

export function resultado(r: Respuestas): Resultado {
  const motivos = r.motivo ?? [];
  const crisis = motivos.includes('autolesion');
  const afecta = r.afecta?.[0];

  const resumen: string[] = [];
  if (r.para?.[0]) resumen.push(PARA[r.para[0]] ?? texto('para', r.para[0]));
  const visibles = motivos.filter((m) => m !== 'autolesion');
  if (visibles.length) resumen.push(visibles.map((m) => texto('motivo', m)).join(' · '));
  if (r.desde?.[0]) resumen.push(texto('desde', r.desde[0]));
  if (afecta) resumen.push(`Afecta el día a día: ${texto('afecta', afecta).toLowerCase()}`);
  if (r.modalidad?.[0]) resumen.push(`Modalidad: ${texto('modalidad', r.modalidad[0]).toLowerCase()}`);

  const sugerencias: string[] = [];
  if (crisis) sugerencias.push(...AYUDA_INMEDIATA);
  for (const m of visibles) if (TRABAJO[m]) sugerencias.push(TRABAJO[m]);
  if (r.cuando?.[0] === 'otro') sugerencias.push('Escríbeme por WhatsApp y vemos cómo coordinar un horario que te acomode.');

  const titulo = crisis
    ? 'Lo primero es que estés a salvo'
    : afecta === 'mucho'
      ? 'Vale la pena conversarlo pronto'
      : afecta === 'bastante'
        ? 'Conversarlo puede ayudarte'
        : 'Un buen momento para empezar';

  return { crisis, titulo, resumen, sugerencias };
}

export function mensajeWhatsApp(r: Respuestas): string {
  const lineas = ['Hola Carmen, hice la orientación en tu web:'];
  if (r.para?.[0]) lineas.push(`- ${texto('para', r.para[0])}`);
  const motivos = (r.motivo ?? []).filter((m) => m !== 'autolesion');
  if (motivos.length) lineas.push(`- ${motivos.map((m) => texto('motivo', m)).join(', ')}`);
  if (r.desde?.[0]) lineas.push(`- ${texto('desde', r.desde[0])}`);
  if (r.modalidad?.[0]) lineas.push(`- Modalidad: ${texto('modalidad', r.modalidad[0]).toLowerCase()}`);
  if (r.cuando?.[0] === 'otro') lineas.push('- Necesito otro horario');
  lineas.push('Me gustaría agendar una primera sesión.');
  return lineas.join('\n');
}

export function urlWhatsApp(numero: string, texto: string): string {
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
}
