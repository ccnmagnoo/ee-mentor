import { chromium, type Browser } from 'playwright-core';

/**
 * Genera PDFs con el Microsoft Edge instalado en el sistema (playwright-core no
 * descarga navegadores). El navegador se lanza una vez y se reutiliza.
 */
let navegador: Promise<Browser> | null = null;

async function obtenerNavegador(): Promise<Browser> {
  if (navegador) {
    const actual = await navegador.catch(() => null);
    if (actual?.isConnected()) return actual;
    navegador = null;
  }
  navegador = chromium.launch({ channel: 'msedge', headless: true }).catch((error: unknown) => {
    navegador = null;
    const detalle = error instanceof Error ? error.message.split('\n')[0] : String(error);
    throw new Error(
      `No se encontró Microsoft Edge para generar el PDF. Instálalo o usa "Imprimir / PDF". (${detalle})`,
    );
  });
  return navegador;
}

export async function generarPdfInforme(html: string): Promise<Buffer> {
  const browser = await obtenerNavegador();
  const page = await browser.newPage();
  try {
    await page.setContent(html, { waitUntil: 'load' });
    await page.emulateMedia({ media: 'print' });
    return await page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true });
  } finally {
    await page.close().catch(() => undefined);
  }
}
