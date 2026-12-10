import type { Empresa, Hallazgo, Recomendacion, Visita } from './schemas';
import { evaluarSecciones, type Clasificacion } from './scoring';
import { SECCION_EMOJIS } from './iconografia';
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

/** Semáforo orientativo según el tono de la clasificación global. */
const EMOJI_TONO: Record<Clasificacion['tono'], string> = {
  critical: '🔴',
  warning: '🟠',
  neutral: '🟡',
  good: '🟢',
  excellent: '🌟',
  muted: '⚪',
};

/**
 * Insight breve calculado al vuelo: una línea por idea, cada una con un emoji
 * que orienta la lectura (nivel, brecha principal y primera acción).
 */
function insight(input: CorreoInformeInput): string[] {
  const evaluacion = evaluarSecciones(input.visita.secciones);
  const lineas: string[] = [];

  if (evaluacion.puntajeGlobal !== null) {
    const clasificacion = evaluacion.clasificacionGlobal;
    lineas.push(
      `${EMOJI_TONO[clasificacion.tono]} Nivel actual: ${clasificacion.etiqueta.toLowerCase()} (${formatNumero(evaluacion.puntajeGlobal)}/5 en eficiencia energética).`,
    );
    const evaluadas = evaluacion.secciones.filter((s) => s.aplica);
    const masBaja = [...evaluadas].sort((a, b) => a.puntaje - b.puntaje)[0];
    if (masBaja && evaluadas.length > 1 && masBaja.puntaje < 4) {
      lineas.push(
        `${SECCION_EMOJIS[masBaja.key]} Mayor oportunidad de mejora: ${masBaja.nombre}.`,
      );
    }
  }

  // Misma priorización que "Acciones prioritarias" del informe.
  const primera = recomendacionesSeleccionadas(input)[0]?.reco;
  if (primera) {
    const ahorro = primera.ahorro_estimado.trim();
    lineas.push(`Primer paso sugerido: ${primera.titulo}.`);
    if (ahorro) lineas.push(`Ahorro estimado: ${ahorro}.`);
  }

  if (lineas.length === 0) {
    lineas.push(
      'En el informe encontrará el detalle del diagnóstico y las oportunidades de ahorro identificadas.',
    );
  }
  return lineas;
}

export function construirCorreoInforme(input: CorreoInformeInput): CorreoInforme {
  const { empresa, visita } = input;
  const para = empresa.correo.trim();
  const nombre = primerNombre(empresa.contacto);
  const saludo = nombre ? `Estimada ${nombre}:` : `Estimado equipo de ${empresa.nombre}:`;
  const fecha = formatFecha(visita.fecha);

  const asunto = `⚡ Informe de eficiencia energética — ${empresa.nombre} (${fecha})`;

  const lineas = [
    saludo,
    '',
    `Junto con saludar, le comparto el informe del diagnóstico energético realizado el ${fecha}.`,
    '',
    '📊 Resumen en breve',
    ...insight(input),
    '',
    '📎 Adjunto el informe completo en PDF, con los hallazgos y recomendaciones priorizadas.',
  ];
  if (visita.proxima_visita) {
    lineas.push(`📅 Próxima visita: ${formatFecha(visita.proxima_visita)}.`);
  }
  lineas.push('', 'Quedo a su disposición para cualquier consulta.', '', 'Saludos cordiales,', visita.asesor);

  const cuerpo = lineas.join('\r\n');
  const mailto = `mailto:${encodeURIComponent(para)}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;

  return { para, asunto, cuerpo, mailto };
}
