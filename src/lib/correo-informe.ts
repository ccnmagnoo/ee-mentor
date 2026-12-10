import type { Empresa, Hallazgo, Recomendacion, Visita } from './schemas';
import { evaluarSecciones } from './scoring';
import { formatFecha, formatNumero } from './config';
import { recomendacionesSeleccionadas } from './report';

export interface CorreoInforme {
  para: string;
  asunto: string;
  cuerpo: string;
  mailto: string;
}

export interface CorreoInformeInput {
  empresa: Empresa;
  visita: Visita;
  hallazgos: Map<string, Hallazgo>;
  recomendaciones: Map<string, Recomendacion>;
}

function primerNombre(contacto: string): string {
  return contacto.trim().split(/\s+/)[0] ?? '';
}

/** Insight breve (1–3 frases) calculado al vuelo: clasificación, brecha principal y primera acción. */
function insight(input: CorreoInformeInput): string {
  const evaluacion = evaluarSecciones(input.visita.secciones);
  const frases: string[] = [];

  if (evaluacion.puntajeGlobal !== null) {
    frases.push(
      `El diagnóstico ubica a su negocio en un nivel ${evaluacion.clasificacionGlobal.etiqueta.toLowerCase()} de eficiencia energética (${formatNumero(evaluacion.puntajeGlobal)}/5).`,
    );
    const evaluadas = evaluacion.secciones.filter((s) => s.aplica);
    const masBaja = [...evaluadas].sort((a, b) => a.puntaje - b.puntaje)[0];
    if (masBaja && evaluadas.length > 1 && masBaja.puntaje < 4) {
      frases.push(`La mayor oportunidad de mejora está en «${masBaja.nombre}».`);
    }
  }

  // Misma priorización que "Acciones prioritarias" del informe.
  const primera = recomendacionesSeleccionadas(input)[0]?.reco;
  if (primera) {
    const ahorro = primera.ahorro_estimado.trim();
    frases.push(
      `Como primer paso le sugerimos: «${primera.titulo}»${ahorro ? `, con un ahorro estimado de ${ahorro}` : ''}.`,
    );
  }

  if (frases.length === 0) {
    frases.push('En el informe encontrará el detalle del diagnóstico y las oportunidades de ahorro identificadas.');
  }
  return frases.join(' ');
}

export function construirCorreoInforme(input: CorreoInformeInput): CorreoInforme {
  const { empresa, visita } = input;
  const para = empresa.correo.trim();
  const nombre = primerNombre(empresa.contacto);
  const saludo = nombre ? `Estimada ${nombre}:` : `Estimado equipo de ${empresa.nombre}:`;
  const fecha = formatFecha(visita.fecha);

  const asunto = `Informe de eficiencia energética — ${empresa.nombre} (${fecha})`;

  const lineas = [
    saludo,
    '',
    `Junto con saludar, le comparto el informe del diagnóstico energético realizado el ${fecha}.`,
    '',
    insight(input),
    '',
    'Adjunto el informe completo en PDF, con los hallazgos y recomendaciones priorizadas.',
  ];
  if (visita.proxima_visita) {
    lineas.push(`Quedamos agendados para la próxima visita el ${formatFecha(visita.proxima_visita)}.`);
  }
  lineas.push('', 'Quedo a su disposición para cualquier consulta.', '', 'Saludos cordiales,', visita.asesor);

  const cuerpo = lineas.join('\r\n');
  const mailto = `mailto:${encodeURIComponent(para)}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;

  return { para, asunto, cuerpo, mailto };
}
