import { VisitaBodySchema, type VisitaInput } from '../src/lib/schemas';
import { ASSESSOR_DEFAULT, todayISO } from '../src/lib/config';
import { catalogos } from '../src/lib/repositories';
import { evaluarSecciones, redondear } from '../src/lib/scoring';

export interface ErrorValidacion {
  path: string;
  message: string;
}

export type ResultadoValidacion =
  | {
      ok: true;
      visita: VisitaInput;
      resumen: {
        puntaje_global: number | null;
        clasificacion: string;
        secciones_evaluadas: string;
        hallazgos: number;
        recomendaciones: number;
      };
      advertencias: string[];
    }
  | { ok: false; errores: ErrorValidacion[] };

/**
 * Valida una visita propuesta por la IA: estructura (Zod) + IDs de catálogo
 * existentes y activos. Fuerza `estado = borrador` y `origen = ia`.
 */
export async function validarVisitaIA(entrada: unknown): Promise<ResultadoValidacion> {
  const base = (entrada && typeof entrada === 'object' ? entrada : {}) as Record<string, unknown>;
  const candidata = {
    fecha: todayISO(),
    asesor: ASSESSOR_DEFAULT,
    ...base,
    estado: 'borrador',
    origen: 'ia',
  };

  const parsed = VisitaBodySchema.safeParse(candidata);
  if (!parsed.success) {
    return {
      ok: false,
      errores: parsed.error.issues.map((issue) => ({
        path: issue.path.map(String).join('.'),
        message: issue.message,
      })),
    };
  }

  const visita = parsed.data;
  const [hallazgos, recomendaciones] = await Promise.all([
    catalogos.listHallazgos(),
    catalogos.listRecomendaciones(),
  ]);
  const hallazgoIds = new Set(hallazgos.map((h) => h.id));
  const recoIds = new Set(recomendaciones.map((r) => r.id));

  const errores: ErrorValidacion[] = [];
  visita.hallazgos.forEach((item, i) => {
    if (!hallazgoIds.has(item.hallazgo_id)) {
      errores.push({
        path: `hallazgos.${i}.hallazgo_id`,
        message: `"${item.hallazgo_id}" no existe o está inactivo en el catálogo. Usa buscar_catalogo.`,
      });
    }
  });
  visita.recomendaciones.forEach((item, i) => {
    if (!recoIds.has(item.recomendacion_id)) {
      errores.push({
        path: `recomendaciones.${i}.recomendacion_id`,
        message: `"${item.recomendacion_id}" no existe o está inactiva en el catálogo. Usa buscar_catalogo.`,
      });
    }
  });
  const dupH = duplicados(visita.hallazgos.map((h) => h.hallazgo_id));
  const dupR = duplicados(visita.recomendaciones.map((r) => r.recomendacion_id));
  if (dupH.length) errores.push({ path: 'hallazgos', message: `Hallazgos repetidos: ${dupH.join(', ')}` });
  if (dupR.length) errores.push({ path: 'recomendaciones', message: `Recomendaciones repetidas: ${dupR.join(', ')}` });
  if (errores.length) return { ok: false, errores };

  const advertencias: string[] = [];
  const seleccionados = new Set(visita.recomendaciones.map((r) => r.recomendacion_id));
  for (const item of visita.hallazgos) {
    const hallazgo = hallazgos.find((h) => h.id === item.hallazgo_id);
    if (hallazgo?.recomendacion_id && !seleccionados.has(hallazgo.recomendacion_id)) {
      advertencias.push(
        `El hallazgo ${hallazgo.id} sugiere la recomendación ${hallazgo.recomendacion_id}, que no está seleccionada.`,
      );
    }
    if (!item.justificacion.trim()) {
      advertencias.push(`El hallazgo ${item.hallazgo_id} no tiene justificación propia.`);
    }
  }

  const evaluacion = evaluarSecciones(visita.secciones);
  if (evaluacion.evaluadas === 0) {
    advertencias.push('Ninguna sección tiene puntaje: el informe quedará sin puntaje global.');
  }

  return {
    ok: true,
    visita,
    resumen: {
      puntaje_global:
        evaluacion.puntajeGlobal !== null ? redondear(evaluacion.puntajeGlobal, 1) : null,
      clasificacion: evaluacion.clasificacionGlobal.etiqueta,
      secciones_evaluadas: `${evaluacion.evaluadas}/${evaluacion.total}`,
      hallazgos: visita.hallazgos.length,
      recomendaciones: visita.recomendaciones.length,
    },
    advertencias,
  };
}

function duplicados(ids: string[]): string[] {
  const vistos = new Set<string>();
  const repetidos = new Set<string>();
  for (const id of ids) {
    if (vistos.has(id)) repetidos.add(id);
    vistos.add(id);
  }
  return [...repetidos];
}
