import type { Horario } from '../lib/horario.ts';

export const nombre = 'ConstructivaMente';
export const profesional = 'Carmen Ger';
export const titulo = 'Psicóloga, Universidad de Lima';
export const registros = { sis: '717704', mineduc: '353625' } as const;
export const registroSisUrl = 'https://rnpi.superdesalud.gob.cl/';
export const enfoque = 'Cognitivo conductual y constructivo';
export const publicos: readonly string[] = ['Niños', 'Adolescentes', 'Adultos'];

export const direccion = 'Antonio Bellet 66, Providencia';
export const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=Antonio+Bellet+66%2C+Providencia%2C+Santiago';
export const whatsapp = '+56 9 2927 8284';
export const whatsappNumero = '56929278284';
export const whatsappUrl = `https://wa.me/${whatsappNumero}`;
export const correo = 'hablemos@constructivamente.cl';
export const instagram = '@constructiva.mente';
export const instagramUrl = 'https://www.instagram.com/constructiva.mente/';
export const calendlyUrl = 'https://calendly.com/constructivamente';
export const doctoraliaUrl = 'https://www.doctoralia.cl/perfil/carmen-ger-canepa';

export const valor = 50000;
export const isapres: readonly string[] = ['Colmena', 'Cruz Blanca', 'Banmédica', 'Vida Tres'];

/** Horario de atención. 0 = domingo. */
export const horario: Horario = {
  0: null,
  1: ['09:00', '12:00'],
  2: ['09:00', '12:00'],
  3: ['09:00', '12:00'],
  4: ['09:00', '12:00'],
  5: ['09:00', '12:00'],
  6: null,
};

/**
 * Feriados de Chile. [VERIFICAR] contra el calendario oficial cada año;
 * los de 2027 que se trasladan por ley pueden cambiar.
 */
export const feriados: readonly string[] = [
  '2026-12-08', '2026-12-25',
  '2027-01-01', '2027-03-26', '2027-03-27', '2027-05-01', '2027-05-21', '2027-06-21',
  '2027-06-28', '2027-07-16', '2027-08-15', '2027-09-18', '2027-09-19', '2027-10-11',
  '2027-10-31', '2027-11-01', '2027-12-08', '2027-12-25',
];

export const horarioTexto = 'Lunes a viernes, 9:00 a 12:00';

/** Texto literal del sitio actual (constructivamente.cl, 2021). Su voz: no se edita. */
export const parrafoEnfoque =
  'Creo firmemente que el escuchar activamente al otro es esencial para generar un ambiente de apertura, confianza y empatía. Asimismo, fomentar la autoconciencia y el aprendizaje, a través de la conexión con uno mismo, en la cual el psicólogo/a se ubica como un guía para que el paciente logre este autoconocimiento. De esta manera, se emplean técnicas psicológicas y psicoeducativas, que involucran emociones, pensamientos y acciones para estimular la resolución de problemas.';

/** Reseñas literales de Doctoralia (citas verificadas). Sin corregir. */
export const resenas: readonly { autor: string; fecha: string; texto: string }[] = [
  {
    autor: 'Tamara R.',
    fecha: '2 de julio de 2020',
    texto:
      'Fue muy puntual, dejó que expresará todas mis inquietudes, anteriormente había asistido a sesiones con otros psicólogos que cortaban mi conversación y sentía que quedaba con temas por hablar. Me generó confianza y calma',
  },
  {
    autor: 'Anónimo',
    fecha: '2 de julio de 2020',
    texto: 'Desde la primera consulta conecté con la especialista, muy empática y humana. Método online exitoso.',
  },
  {
    autor: 'Gladys Díaz',
    fecha: '18 de junio de 2021',
    texto:
      'Es una excelente Doctora, un muy buena profesional a sido mi pilar, estoy muy feliz de haberme topado con la Dra. CARMEN',
  },
];

/** Frases propias (de sus ilustraciones). */
export const frases: readonly string[] = [
  'Que se manifieste en mí todo lo que sea necesario para crecer',
  'Somos la base de nuestras relaciones',
];

/** Ayuda inmediata en crisis (Chile). */
export const ayudaCrisis = [
  { nombre: 'Línea de Prevención del Suicidio', numero: '*4141', detalle: 'Gratis, 24 horas, desde celulares', tel: 'tel:*4141' },
  { nombre: 'Salud Responde', numero: '600 360 7777', detalle: '24 horas', tel: 'tel:6003607777' },
  { nombre: 'SAMU (urgencias)', numero: '131', detalle: 'Emergencias', tel: 'tel:131' },
] as const;
