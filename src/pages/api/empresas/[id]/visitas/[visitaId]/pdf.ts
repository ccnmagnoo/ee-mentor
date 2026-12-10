import type { APIRoute } from 'astro';
import { empresas, informes, visitas } from '@/lib/repositories';
import { construirInforme } from '@/lib/services/report-service';
import { reportStandaloneHtml } from '@/lib/markdown';
import { generarPdfInforme } from '@/lib/pdf';
import { errorResponse } from '@/lib/http';

export const prerender = false;

export const GET: APIRoute = async ({ params }) => {
  const empresaId = params.id;
  const visitaId = params.visitaId;
  if (!empresaId || !visitaId) {
    return errorResponse('Parámetros incompletos', 400);
  }

  const [empresa, visita] = await Promise.all([
    empresas.get(empresaId),
    visitas.get(empresaId, visitaId),
  ]);
  if (!empresa || !visita) {
    return errorResponse('Visita no encontrada', 404);
  }

  const markdown =
    (await informes.read(empresaId, visitaId)) ??
    (await construirInforme(empresaId, visitaId))?.markdown ??
    '';
  if (!markdown) return errorResponse('El informe no está disponible', 404);

  try {
    const html = reportStandaloneHtml(markdown, `Informe ${empresa.nombre} · ${visita.id}`);
    const pdf = await generarPdfInforme(html);
    return new Response(new Uint8Array(pdf), {
      status: 200,
      headers: {
        'content-type': 'application/pdf',
        'content-disposition': `attachment; filename="informe-${empresa.id}-${visita.id}.pdf"`,
        'cache-control': 'no-store',
      },
    });
  } catch (error) {
    console.error('[pdf]', error);
    return errorResponse(error instanceof Error ? error.message : 'No se pudo generar el PDF', 500);
  }
};
