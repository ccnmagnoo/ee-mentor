/**
 * Servidor MCP de EE Mentor (stdio).
 *
 * Expone herramientas deterministas para que un cliente de IA (Claude Desktop /
 * Claude Code) autocomplete una visita en BORRADOR a partir de la descripción de
 * un negocio, usando solo ítems del catálogo y casos históricos como referencia.
 *
 * Uso: npm run mcp   (respeta EE_DATA_DIR)
 * IMPORTANTE: stdout es el canal del protocolo; los logs van a stderr.
 */
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import {
  CATEGORIAS,
  CATEGORIA_ENUM,
  EmpresaBaseSchema,
  ENERGIA_ENUM,
  ENERGOS,
  GRADOS_CONSUMO,
  RUBROS,
  SECCIONES,
  USOS_FINALES,
  VisitaBodySchema,
} from '../src/lib/schemas';
import { DATA_DIR } from '../src/lib/config';
import { catalogos, conocimiento, empresas, visitas } from '../src/lib/repositories';
import { readFuenteMarkdown } from '../src/lib/storage/conocimiento';
import { ESCALA_PUNTAJE } from '../src/lib/scoring';
import { construirInforme } from '../src/lib/services/report-service';
import { validarVisitaIA } from './validacion';

const APP_URL = process.env.EE_APP_URL ?? 'http://localhost:4321';

const server = new McpServer({ name: 'ee-mentor', version: '0.1.0' });

function json(data: unknown) {
  return { content: [{ type: 'text' as const, text: JSON.stringify(data, null, 2) }] };
}

function error(message: string, data?: unknown) {
  return {
    isError: true,
    content: [
      { type: 'text' as const, text: data ? `${message}\n${JSON.stringify(data, null, 2)}` : message },
    ],
  };
}

function normalizar(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

function recortar(value: string, max = 240): string {
  const limpio = value.replace(/\s+/g, ' ').trim();
  return limpio.length > max ? `${limpio.slice(0, max - 1)}…` : limpio;
}

/* ------------------------------------------------------------------ */
/* Lectura                                                             */
/* ------------------------------------------------------------------ */

server.registerTool(
  'pauta_visita',
  {
    title: 'Pauta de visita',
    description:
      'Devuelve el JSON Schema de una visita, las etiquetas de cada enumeración y la escala de puntajes 0–5. Llamar primero antes de armar una visita.',
    inputSchema: {},
  },
  async () =>
    json({
      schema_visita: z.toJSONSchema(VisitaBodySchema, { io: 'input', unrepresentable: 'any' }),
      enumeraciones: {
        categorias: CATEGORIAS,
        secciones: SECCIONES,
        energeticos: ENERGOS,
        usos_finales: USOS_FINALES,
        grados_consumo: GRADOS_CONSUMO,
        rubros: RUBROS,
      },
      escala_puntaje: ESCALA_PUNTAJE,
      clasificacion_global: {
        'Crítico': '0,0 – 1,5',
        Deficiente: '1,6 – 2,5',
        Aceptable: '2,6 – 3,5',
        Bueno: '3,6 – 4,5',
        Destacado: '4,6 – 5,0',
      },
      reglas: [
        'Puntaje 0 = sección no evaluada: úsalo cuando la descripción no da evidencia. Se excluye del promedio.',
        'No inventes consumos ni costos: omítelos si no se informan.',
        'hallazgo_id y recomendacion_id deben existir en el catálogo (buscar_catalogo).',
        'Cada hallazgo debe llevar una justificación que cite lo observado en la descripción.',
        'estado y origen los fija el servidor (borrador / ia).',
      ],
    }),
);

server.registerTool(
  'buscar_catalogo',
  {
    title: 'Buscar en catálogo',
    description:
      'Busca hallazgos y/o recomendaciones activos del catálogo por categoría, energético y texto libre. Usa solo IDs devueltos aquí.',
    inputSchema: {
      tipo: z.enum(['hallazgos', 'recomendaciones', 'ambos']).default('ambos'),
      categoria: CATEGORIA_ENUM.optional().describe('Uso tecnológico, p. ej. refrigeracion'),
      energetico: ENERGIA_ENUM.optional(),
      texto: z.string().optional().describe('Palabras clave en título, descripción o tags'),
      limite: z.number().int().min(1).max(100).default(40),
    },
  },
  async ({ tipo, categoria, energetico, texto, limite }) => {
    const terminos = texto ? normalizar(texto).split(/\s+/).filter(Boolean) : [];
    const coincide = (item: {
      categoria: string;
      energetico: string;
      titulo: string;
      descripcion: string;
      tags: string[];
    }) => {
      if (categoria && item.categoria !== categoria) return false;
      if (energetico && item.energetico !== energetico) return false;
      if (!terminos.length) return true;
      const hay = normalizar(`${item.titulo} ${item.descripcion} ${item.tags.join(' ')}`);
      return terminos.some((t) => hay.includes(t));
    };

    const resultado: Record<string, unknown> = {};
    if (tipo !== 'recomendaciones') {
      resultado.hallazgos = (await catalogos.listHallazgos())
        .filter(coincide)
        .slice(0, limite)
        .map((h) => ({
          id: h.id,
          titulo: h.titulo,
          categoria: h.categoria,
          energetico: h.energetico,
          impacto: h.impacto,
          descripcion: recortar(h.descripcion),
          recomendacion_sugerida: h.recomendacion_id || null,
        }));
    }
    if (tipo !== 'hallazgos') {
      resultado.recomendaciones = (await catalogos.listRecomendaciones())
        .filter(coincide)
        .slice(0, limite)
        .map((r) => ({
          id: r.id,
          titulo: r.titulo,
          categoria: r.categoria,
          energetico: r.energetico,
          inversion: r.inversion,
          prioridad: r.prioridad,
          plazo: r.plazo,
          descripcion: recortar(r.descripcion),
          hallazgos_relacionados: r.hallazgos_relacionados,
        }));
    }
    return json(resultado);
  },
);

server.registerTool(
  'casos_similares',
  {
    title: 'Casos históricos similares',
    description:
      'Lista casos históricos de mentorías (ya anonimizados) filtrando por rubro o palabra clave, con los títulos de sus hallazgos y recomendaciones. Con `id` devuelve el Markdown completo de un caso.',
    inputSchema: {
      rubro: z.string().optional(),
      texto: z.string().optional(),
      id: z.string().optional().describe('ID FUE-… para obtener el caso completo'),
      limite: z.number().int().min(1).max(20).default(5),
    },
  },
  async ({ rubro, texto, id, limite }) => {
    const fuentes = await conocimiento.listFuentes();
    if (id) {
      const fuente = fuentes.find((f) => f.id === id);
      if (!fuente) return error(`No existe la fuente ${id}.`);
      return { content: [{ type: 'text' as const, text: (await readFuenteMarkdown(fuente)) ?? '' }] };
    }

    const resultados = [];
    for (const fuente of fuentes) {
      const markdown = (await readFuenteMarkdown(fuente)) ?? '';
      if (rubro && !normalizar(fuente.rubro).includes(normalizar(rubro))) continue;
      if (texto) {
        const hay = normalizar(`${fuente.titulo} ${markdown}`);
        if (!normalizar(texto).split(/\s+/).some((t) => hay.includes(t))) continue;
      }
      resultados.push({
        id: fuente.id,
        titulo: fuente.titulo,
        rubro: fuente.rubro,
        hallazgos: titulosDeSeccion(markdown, 'Hallazgos'),
        recomendaciones: titulosDeSeccion(markdown, 'Recomendaciones'),
      });
      if (resultados.length >= limite) break;
    }
    return json(resultados);
  },
);

function titulosDeSeccion(markdown: string, seccion: string): string[] {
  const titulos: string[] = [];
  let dentro = false;
  for (const linea of markdown.split(/\r?\n/)) {
    if (linea.startsWith('## ')) dentro = linea.slice(3).trim().startsWith(seccion);
    else if (dentro && linea.startsWith('### ')) titulos.push(linea.slice(4).trim());
  }
  return titulos;
}

server.registerTool(
  'listar_empresas',
  {
    title: 'Listar empresas',
    description: 'Busca empresas existentes por nombre, RUT, rubro o comuna.',
    inputSchema: { texto: z.string().optional() },
  },
  async ({ texto }) => {
    const termino = texto ? normalizar(texto) : '';
    const lista = (await empresas.list())
      .filter(
        (e) =>
          !termino || normalizar(`${e.nombre} ${e.rut} ${e.rubro} ${e.comuna}`).includes(termino),
      )
      .map((e) => ({ id: e.id, nombre: e.nombre, rubro: e.rubro, comuna: e.comuna }));
    return json(lista);
  },
);

server.registerTool(
  'obtener_empresa',
  {
    title: 'Obtener empresa',
    description: 'Devuelve la ficha de una empresa y el resumen de sus visitas (incluida la última completa).',
    inputSchema: { empresa_id: z.string() },
  },
  async ({ empresa_id }) => {
    const empresa = await empresas.get(empresa_id);
    if (!empresa) return error(`No existe la empresa ${empresa_id}.`);
    const lista = await visitas.listByEmpresa(empresa_id);
    const ultima = [...lista].sort((a, b) => b.id.localeCompare(a.id))[0] ?? null;
    return json({
      empresa,
      visitas: lista.map((v) => ({ id: v.id, fecha: v.fecha, estado: v.estado, origen: v.origen })),
      ultima_visita: ultima,
    });
  },
);

/* ------------------------------------------------------------------ */
/* Escritura                                                           */
/* ------------------------------------------------------------------ */

const visitaArg = z
  .record(z.string(), z.unknown())
  .describe('Objeto visita según el schema de pauta_visita (sin estado/origen)');

server.registerTool(
  'validar_visita',
  {
    title: 'Validar visita (simulación)',
    description:
      'Valida una visita propuesta sin escribir nada: estructura, IDs de catálogo y puntaje global resultante. Itera hasta que ok = true.',
    inputSchema: { visita: visitaArg },
  },
  async ({ visita }) => {
    const resultado = await validarVisitaIA(visita);
    if (!resultado.ok) return error('La visita no es válida.', resultado.errores);
    return json({ ok: true, resumen: resultado.resumen, advertencias: resultado.advertencias });
  },
);

server.registerTool(
  'crear_empresa',
  {
    title: 'Crear empresa',
    description:
      'Crea la ficha de una empresa nueva. Falla si ya existe una con el mismo nombre o RUT (y la devuelve).',
    inputSchema: {
      empresa: z
        .record(z.string(), z.unknown())
        .describe('nombre (obligatorio), rut, rubro, direccion, comuna, region, trabajadores, superficie_m2, observaciones…'),
    },
  },
  async ({ empresa }) => {
    const parsed = EmpresaBaseSchema.safeParse(empresa);
    if (!parsed.success) {
      return error(
        'La empresa no es válida.',
        parsed.error.issues.map((i) => ({ path: i.path.join('.'), message: i.message })),
      );
    }
    const existentes = await empresas.list();
    const nombre = normalizar(parsed.data.nombre.trim());
    const rut = parsed.data.rut.replace(/[^0-9kK]/g, '').toLowerCase();
    const duplicada = existentes.find(
      (e) =>
        normalizar(e.nombre.trim()) === nombre ||
        (rut && e.rut.replace(/[^0-9kK]/g, '').toLowerCase() === rut),
    );
    if (duplicada) {
      return error('Ya existe una empresa con ese nombre o RUT; usa su ID.', {
        id: duplicada.id,
        nombre: duplicada.nombre,
      });
    }
    const creada = await empresas.create(parsed.data);
    return json({ id: creada.id, nombre: creada.nombre, url: `${APP_URL}/empresas/${creada.id}` });
  },
);

server.registerTool(
  'crear_visita_borrador',
  {
    title: 'Crear visita en borrador',
    description:
      'Valida y crea una visita marcada como borrador / origen IA, y genera su informe. El asesor debe revisarla en la aplicación.',
    inputSchema: { empresa_id: z.string(), visita: visitaArg },
  },
  async ({ empresa_id, visita }) => {
    const empresa = await empresas.get(empresa_id);
    if (!empresa) return error(`No existe la empresa ${empresa_id}.`);
    const resultado = await validarVisitaIA(visita);
    if (!resultado.ok) return error('La visita no es válida; no se creó.', resultado.errores);

    const creada = await visitas.create(empresa_id, resultado.visita);
    const informe = await construirInforme(empresa_id, creada.id);
    return json({
      visita_id: creada.id,
      estado: creada.estado,
      resumen: resultado.resumen,
      advertencias: resultado.advertencias,
      informe: informe?.archivo ?? null,
      url: `${APP_URL}/empresas/${empresa_id}/visitas/${creada.id}`,
    });
  },
);

server.registerTool(
  'actualizar_visita_borrador',
  {
    title: 'Actualizar visita en borrador',
    description:
      'Reemplaza el contenido de una visita que sigue en borrador y regenera su informe. Las visitas finales no se pueden modificar.',
    inputSchema: { empresa_id: z.string(), visita_id: z.string(), visita: visitaArg },
  },
  async ({ empresa_id, visita_id, visita }) => {
    const actual = await visitas.get(empresa_id, visita_id);
    if (!actual) return error(`No existe la visita ${visita_id} en ${empresa_id}.`);
    if (actual.estado !== 'borrador') {
      return error('La visita ya fue revisada (estado final); solo el asesor puede editarla.');
    }
    const resultado = await validarVisitaIA(visita);
    if (!resultado.ok) return error('La visita no es válida; no se actualizó.', resultado.errores);

    await visitas.update(empresa_id, visita_id, resultado.visita);
    const informe = await construirInforme(empresa_id, visita_id);
    return json({
      visita_id,
      resumen: resultado.resumen,
      advertencias: resultado.advertencias,
      informe: informe?.archivo ?? null,
      url: `${APP_URL}/empresas/${empresa_id}/visitas/${visita_id}`,
    });
  },
);

/* ------------------------------------------------------------------ */
/* Prompt                                                              */
/* ------------------------------------------------------------------ */

server.registerPrompt(
  'autocompletar_informe',
  {
    title: 'Autocompletar informe',
    description: 'Genera una visita en borrador a partir de la descripción de un negocio.',
    argsSchema: {
      descripcion: z.string().describe('Descripción del negocio o notas de la visita'),
      empresa_id: z.string().optional().describe('EMP-… si la empresa ya existe'),
    },
  },
  ({ descripcion, empresa_id }) => ({
    messages: [
      {
        role: 'user',
        content: {
          type: 'text',
          text: [
            'Eres un asesor de eficiencia energética para MiPyMEs en Chile. Autocompleta una visita en BORRADOR en EE Mentor a partir de esta descripción:',
            '',
            '"""',
            descripcion,
            '"""',
            '',
            'Pasos:',
            '1. Llama a pauta_visita para conocer el formato y la escala de puntajes.',
            empresa_id
              ? `2. Usa la empresa ${empresa_id} (obtener_empresa) y considera su última visita como base.`
              : '2. Busca la empresa con listar_empresas; si no existe, créala con crear_empresa usando solo datos de la descripción.',
            '3. Llama a casos_similares con el rubro para ver hallazgos típicos.',
            '4. Por cada uso tecnológico mencionado, llama a buscar_catalogo y elige hallazgos y recomendaciones con evidencia en la descripción. Incluye la recomendación sugerida de cada hallazgo cuando aplique.',
            '5. Arma la visita: perfil, energéticos, usos finales, equipos y secciones. Puntúa 1–5 solo las secciones con evidencia; el resto queda en 0. No inventes consumos, costos ni datos de contacto.',
            '6. Llama a validar_visita y corrige hasta obtener ok = true.',
            '7. Llama a crear_visita_borrador y entrega al usuario la URL, el puntaje global y la lista de supuestos que debe verificar en terreno.',
          ].join('\n'),
        },
      },
    ],
  }),
);

const transport = new StdioServerTransport();
await server.connect(transport);
console.error(`[ee-mentor-mcp] listo · datos en ${DATA_DIR}`);
