/**
 * Comportamiento compartido del cliente. Se mantiene deliberadamente pequeño y
 * sin framework: formularios, filas dinámicas, filtros y acciones de impresión.
 */

const ERROR_CLASS = 'border-rose-400 ring-2 ring-rose-100';

function clearErrors(form: HTMLFormElement): void {
  form.querySelectorAll('[data-form-error]').forEach((el) => {
    el.textContent = '';
    el.classList.add('hidden');
  });
  form.querySelectorAll(`.${ERROR_CLASS.split(' ')[0]}`).forEach((el) => {
    el.classList.remove(...ERROR_CLASS.split(' '));
  });
}

function showError(form: HTMLFormElement, message: string, errors: Array<{ path: string; message: string }> = []): void {
  let box = form.querySelector<HTMLElement>('[data-form-error]');
  if (!box) {
    box = document.createElement('div');
    box.setAttribute('data-form-error', '');
    box.className = 'rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700';
    form.prepend(box);
  }
  box.innerHTML = '';
  const title = document.createElement('p');
  title.className = 'font-semibold';
  title.textContent = message;
  box.appendChild(title);
  if (errors.length) {
    const list = document.createElement('ul');
    list.className = 'mt-1.5 list-disc space-y-0.5 pl-5 text-xs';
    for (const error of errors.slice(0, 8)) {
      const item = document.createElement('li');
      item.textContent = error.path ? `${error.path}: ${error.message}` : error.message;
      list.appendChild(item);
    }
    box.appendChild(list);
  }
  box.classList.remove('hidden');
  box.scrollIntoView({ behavior: 'smooth', block: 'center' });

  for (const error of errors) {
    if (!error.path) continue;
    const field = form.querySelector<HTMLElement>(`[name="${CSS.escape(error.path)}"]`);
    if (field) field.classList.add(...ERROR_CLASS.split(' '));
  }
}

function setBusy(form: HTMLFormElement, busy: boolean): void {
  const buttons = form.querySelectorAll<HTMLButtonElement>('button[type="submit"], button:not([type])');
  buttons.forEach((button) => {
    button.disabled = busy;
    if (busy) {
      button.dataset.originalText = button.innerHTML;
      button.innerHTML = '<span class="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white"></span> Procesando…';
    } else if (button.dataset.originalText) {
      button.innerHTML = button.dataset.originalText;
      delete button.dataset.originalText;
    }
  });
}

document.addEventListener('submit', async (event) => {
  const form = (event.target as HTMLElement).closest<HTMLFormElement>('form[data-api]');
  if (!form) return;
  event.preventDefault();
  clearErrors(form);
  setBusy(form, true);

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });
    const data = (await response.json().catch(() => ({}))) as {
      ok?: boolean;
      message?: string;
      errors?: Array<{ path: string; message: string }>;
      redirect?: string;
      reload?: boolean;
    };

    if (!response.ok || data.ok === false) {
      showError(form, data.message ?? 'No fue posible guardar los datos.', data.errors ?? []);
      return;
    }
    if (data.redirect) {
      window.location.href = data.redirect;
      return;
    }
    if (data.reload) {
      window.location.reload();
      return;
    }
    window.location.reload();
  } catch (error) {
    showError(form, `Error de conexión: ${(error as Error).message}`);
  } finally {
    setBusy(form, false);
  }
});

/* ------------------------------ Filas dinámicas ----------------------------- */

function reindexRows(container: HTMLElement, key: string): void {
  container.querySelectorAll<HTMLElement>('[data-row]').forEach((row, index) => {
    row.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
      'input, select, textarea',
    ).forEach((field) => {
      if (!field.name) return;
      field.name = field.name.replace(
        new RegExp(`^${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\.\\d+\\.`),
        `${key}.${index}.`,
      );
    });
  });
}

document.addEventListener('click', (event) => {
  const target = event.target as HTMLElement;
  const addButton = target.closest<HTMLElement>('[data-add-row]');
  if (addButton) {
    event.preventDefault();
    const key = addButton.dataset.addRow;
    if (!key) return;
    const template = document.querySelector<HTMLTemplateElement>(`template[data-row-template="${key}"]`);
    const container = document.querySelector<HTMLElement>(`[data-rows="${key}"]`);
    if (!template || !container) return;
    const index = container.querySelectorAll('[data-row]').length;
    const html = template.innerHTML.replaceAll('__INDEX__', String(index));
    const wrapper = document.createElement('div');
    wrapper.innerHTML = html.trim();
    const row = wrapper.firstElementChild;
    if (row) {
      container.appendChild(row);
      row.querySelector<HTMLElement>('input, select, textarea')?.focus();
    }
    return;
  }

  const removeButton = target.closest<HTMLElement>('[data-remove-row]');
  if (removeButton) {
    event.preventDefault();
    const row = removeButton.closest<HTMLElement>('[data-row]');
    const container = row?.parentElement;
    row?.remove();
    if (container) {
      const key = container.dataset.rows;
      if (key) reindexRows(container, key);
    }
  }
});

/* -------------------------- Hallazgos y recomendaciones ------------------------- */

function updateCounts(): void {
  const hallazgos = document.querySelectorAll<HTMLInputElement>('input[name="hallazgos[]"]:checked').length;
  const recomendaciones = document.querySelectorAll<HTMLInputElement>('input[name="recomendaciones[]"]:checked').length;
  document.querySelectorAll('[data-count-hallazgos]').forEach((el) => (el.textContent = String(hallazgos)));
  document.querySelectorAll('[data-count-recomendaciones]').forEach((el) => (el.textContent = String(recomendaciones)));
}

function applyTextFilter(input: HTMLInputElement): void {
  const selector = input.dataset.filterTarget;
  if (!selector) return;
  const query = input.value.trim().toLowerCase();
  const items = document.querySelectorAll<HTMLElement>(`${selector} [data-filter-item]`);
  items.forEach((item) => {
    const matches = item.textContent?.toLowerCase().includes(query) ?? false;
    item.classList.toggle('hidden', !matches);
  });
  document.querySelectorAll<HTMLElement>(`${selector} [data-filter-group]`).forEach((group) => {
    const visible = group.querySelectorAll('[data-filter-item]:not(.hidden)').length;
    group.classList.toggle('hidden', visible === 0);
  });
  const picker = input.closest<HTMLElement>('[data-picker]');
  if (picker) {
    const empty = picker.querySelector<HTMLElement>('[data-picker-empty]');
    if (empty) {
      empty.classList.toggle(
        'hidden',
        [...items].some((item) => !item.classList.contains('hidden')),
      );
    }
  }
}

/* ---------------------------- Georreferenciación ---------------------------- */

const MAP_COORDS_PATTERNS = [
  /@(-?\d{1,3}(?:\.\d+)?),\s*(-?\d{1,3}(?:\.\d+)?)/,
  /[?&](?:q|query|ll|sll|center|destination|daddr)=(-?\d{1,3}(?:\.\d+)?),\s*(-?\d{1,3}(?:\.\d+)?)/i,
  /!3d(-?\d{1,3}(?:\.\d+)?)!4d(-?\d{1,3}(?:\.\d+)?)/i,
];

function extraerCoordenadasDeMapa(value: string): { lat: string; lng: string } | null {
  const normalized = value.replace(/%2c/gi, ',').trim();
  for (const pattern of MAP_COORDS_PATTERNS) {
    const match = pattern.exec(normalized);
    if (!match) continue;
    const lat = Number(match[1]);
    const lng = Number(match[2]);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;
    if (lat < -90 || lat > 90 || lng < -180 || lng > 180) continue;
    return { lat: match[1]!, lng: match[2]! };
  }
  return null;
}

/** Completa latitud/longitud desde un enlace de Google Maps si están vacías. */
function autocompletarCoordenadasMapa(input: HTMLInputElement): void {
  const coords = extraerCoordenadasDeMapa(input.value);
  if (!coords) return;

  const latitud = document.querySelector<HTMLInputElement>('#latitud');
  const longitud = document.querySelector<HTMLInputElement>('#longitud');
  if (!latitud || !longitud) return;
  if (latitud.value.trim() !== '' || longitud.value.trim() !== '') return;

  latitud.value = coords.lat;
  longitud.value = coords.lng;
}

/* ---------------------- Recomendación vinculada al hallazgo --------------------- */

const RECO_SCORE_CATEGORIA = 4;
const RECO_SCORE_ENERGETICO = 2;
const RECO_SCORE_PRIORIDAD: Record<string, number> = { alta: 3, media: 2, baja: 1 };

function updateRecoApply(picker: HTMLElement): void {
  const apply = picker.querySelector<HTMLElement>('[data-reco-apply]');
  if (!apply) return;
  const sugerida = [...picker.querySelectorAll<HTMLElement>('[data-reco-item]')].find((item) => {
    const badge = item.querySelector<HTMLElement>('[data-reco-suggested]');
    return badge && !badge.classList.contains('hidden');
  });
  const selected = picker.querySelector<HTMLInputElement>('input[data-reco-input]:checked');
  apply.classList.toggle('hidden', !sugerida || selected?.value === sugerida.dataset.recoId);
}

function syncRecoPicker(picker: HTMLElement): void {
  const categoria = document.querySelector<HTMLSelectElement>('#categoria')?.value ?? '';
  const energetico = document.querySelector<HTMLSelectElement>('#energetico')?.value ?? '';
  const items = [...picker.querySelectorAll<HTMLElement>('[data-reco-item]')];
  const candidatos = items.filter((item) => Boolean(item.dataset.recoId));

  const ordenados = candidatos
    .map((item) => ({
      item,
      afinidad:
        (item.dataset.recoCategoria === categoria ? RECO_SCORE_CATEGORIA : 0) +
        (item.dataset.recoEnergetico === energetico ? RECO_SCORE_ENERGETICO : 0) +
        (RECO_SCORE_PRIORIDAD[item.dataset.recoPrioridad ?? ''] ?? 0),
    }))
    .sort(
      (a, b) =>
        b.afinidad - a.afinidad ||
        (a.item.dataset.recoTitulo ?? '').localeCompare(b.item.dataset.recoTitulo ?? '', 'es'),
    );

  const sugeridaId =
    ordenados.find(({ item }) => item.dataset.recoCategoria === categoria)?.item.dataset.recoId ?? '';

  for (const item of candidatos) {
    item
      .querySelector<HTMLElement>('[data-reco-suggested]')
      ?.classList.toggle('hidden', item.dataset.recoId !== sugeridaId);
  }

  const list = picker.querySelector<HTMLElement>('[data-reco-list]');
  if (list) {
    const sinReco = items.find((item) => !item.dataset.recoId);
    for (const { item } of ordenados) list.appendChild(item);
    if (sinReco) list.prepend(sinReco);
  }

  const hint = picker.querySelector<HTMLElement>('[data-reco-hint]');
  if (hint) {
    const sugeridaItem = ordenados.find(({ item }) => item.dataset.recoId === sugeridaId)?.item;
    hint.textContent = sugeridaId
      ? `Sugerida: ${sugeridaItem?.dataset.recoTitulo ?? ''}`
      : 'No hay una recomendación de la misma categoría; elige una manualmente.';
  }

  const autoSelect = picker.dataset.autoselect === 'true';
  const userSelected = picker.dataset.userSelected === 'true';
  if (autoSelect && !userSelected) {
    const selector = sugeridaId
      ? `input[data-reco-input][value="${CSS.escape(sugeridaId)}"]`
      : 'input[data-reco-input][value=""]';
    const target = picker.querySelector<HTMLInputElement>(selector);
    if (target) target.checked = true;
  }

  updateRecoApply(picker);
}

/* ------------------- Hallazgos relacionados a una recomendación ------------------ */

const HALLAZGO_SCORE_CATEGORIA = 4;
const HALLAZGO_SCORE_ENERGETICO = 2;

function updateHallazgoPicker(picker: HTMLElement): void {
  const inputs = [...picker.querySelectorAll<HTMLInputElement>('input[data-hallazgo-input]')];
  const selected = new Set(inputs.filter((input) => input.checked).map((input) => input.value));

  picker.querySelectorAll<HTMLElement>('[data-hallazgo-count]').forEach((el) => {
    el.textContent = String(selected.size);
  });

  const suggested = [...picker.querySelectorAll<HTMLElement>('[data-hallazgo-item]')]
    .filter((item) => {
      const badge = item.querySelector<HTMLElement>('[data-hallazgo-suggested]');
      return badge && !badge.classList.contains('hidden');
    })
    .map((item) => item.dataset.hallazgoId ?? '');

  const apply = picker.querySelector<HTMLElement>('[data-hallazgo-apply]');
  if (apply) {
    const same =
      suggested.length === selected.size && suggested.every((id) => selected.has(id));
    apply.classList.toggle('hidden', suggested.length === 0 || same);
  }
}

function syncHallazgoPicker(picker: HTMLElement): void {
  const categoriaSelect = document.querySelector<HTMLSelectElement>('#categoria');
  const categoria = categoriaSelect?.value ?? '';
  const categoriaLabel = categoriaSelect?.selectedOptions[0]?.textContent?.trim() ?? '';
  const energetico = document.querySelector<HTMLSelectElement>('#energetico')?.value ?? '';
  const items = [...picker.querySelectorAll<HTMLElement>('[data-hallazgo-item]')];
  const candidatos = items.filter((item) => Boolean(item.dataset.hallazgoId));

  const ordenados = candidatos
    .map((item) => ({
      item,
      afinidad:
        (item.dataset.hallazgoCategoria === categoria ? HALLAZGO_SCORE_CATEGORIA : 0) +
        (item.dataset.hallazgoEnergetico === energetico ? HALLAZGO_SCORE_ENERGETICO : 0),
    }))
    .sort(
      (a, b) =>
        b.afinidad - a.afinidad ||
        (a.item.dataset.hallazgoTitulo ?? '').localeCompare(
          b.item.dataset.hallazgoTitulo ?? '',
          'es',
        ),
    );

  const sugeridos = ordenados.filter(
    ({ item }) => item.dataset.hallazgoCategoria === categoria,
  );
  const sugeridosIds = new Set(sugeridos.map(({ item }) => item.dataset.hallazgoId ?? ''));

  for (const item of candidatos) {
    item
      .querySelector<HTMLElement>('[data-hallazgo-suggested]')
      ?.classList.toggle('hidden', !sugeridosIds.has(item.dataset.hallazgoId ?? ''));
  }

  const list = picker.querySelector<HTMLElement>('[data-hallazgo-list]');
  if (list) {
    for (const { item } of ordenados) list.appendChild(item);
  }

  const hint = picker.querySelector<HTMLElement>('[data-hallazgo-hint]');
  if (hint) {
    const mismoEnergetico = sugeridos.filter(
      ({ item }) => item.dataset.hallazgoEnergetico === energetico,
    ).length;
    hint.textContent =
      sugeridos.length > 0
        ? `Sugeridos: ${sugeridos.length} ${
            sugeridos.length === 1 ? 'hallazgo' : 'hallazgos'
          } de ${categoriaLabel}${
            mismoEnergetico > 0 && mismoEnergetico < sugeridos.length
              ? ` (${mismoEnergetico} con el mismo energético)`
              : ''
          }`
        : 'No hay hallazgos de la misma categoría; selecciona manualmente.';
  }

  if (picker.dataset.autoselect === 'true' && picker.dataset.userSelected !== 'true') {
    picker.querySelectorAll<HTMLInputElement>('input[data-hallazgo-input]').forEach((input) => {
      input.checked = sugeridosIds.has(input.value);
    });
  }

  updateHallazgoPicker(picker);
}

document.addEventListener('change', (event) => {
  const target = event.target as HTMLInputElement;
  if (target.matches('input[name="hallazgos[]"], input[name="recomendaciones[]"]')) {
    updateCounts();
  }
  if (target.matches('input[name="hallazgos[]"]') && target.checked) {
    const recoId = target.dataset.recomendacion;
    if (recoId) {
      const reco = document.querySelector<HTMLInputElement>(`input[name="recomendaciones[]"][value="${CSS.escape(recoId)}"]`);
      if (reco && !reco.checked) {
        reco.checked = true;
        updateCounts();
      }
    }
  }
  if (target.matches('[data-filter-target]')) {
    applyTextFilter(target);
  }
  if (target.matches('#mapa_url')) {
    autocompletarCoordenadasMapa(target);
  }
  if (target.matches('#categoria, #energetico')) {
    document.querySelectorAll<HTMLElement>('[data-reco-picker]').forEach(syncRecoPicker);
    document.querySelectorAll<HTMLElement>('[data-hallazgo-picker]').forEach(syncHallazgoPicker);
  }
  if (target.matches('[data-reco-input]')) {
    const picker = target.closest<HTMLElement>('[data-reco-picker]');
    if (picker) {
      picker.dataset.userSelected = 'true';
      updateRecoApply(picker);
    }
  }
  if (target.matches('[data-hallazgo-input]')) {
    const picker = target.closest<HTMLElement>('[data-hallazgo-picker]');
    if (picker) {
      picker.dataset.userSelected = 'true';
      updateHallazgoPicker(picker);
    }
  }
});

document.addEventListener('input', (event) => {
  const target = event.target as HTMLInputElement;
  if (target.matches('[data-filter-target]')) applyTextFilter(target);
  if (target.matches('#mapa_url')) autocompletarCoordenadasMapa(target);
});

document.addEventListener('keydown', (event) => {
  const target = event.target as HTMLElement;
  if (event.key === 'Enter' && target.matches('[data-filter-target]')) event.preventDefault();
});

document.addEventListener('click', (event) => {
  const target = event.target as HTMLElement;

  const recoApply = target.closest<HTMLElement>('[data-reco-apply]');
  if (recoApply) {
    event.preventDefault();
    const picker = recoApply.closest<HTMLElement>('[data-reco-picker]');
    if (!picker) return;
    const sugerida = [...picker.querySelectorAll<HTMLElement>('[data-reco-item]')].find((item) => {
      const badge = item.querySelector<HTMLElement>('[data-reco-suggested]');
      return badge && !badge.classList.contains('hidden');
    });
    const input = sugerida?.querySelector<HTMLInputElement>('input[data-reco-input]');
    if (!input) return;
    input.checked = true;
    picker.dataset.userSelected = 'true';
    input.dispatchEvent(new Event('change', { bubbles: true }));
    return;
  }

  const hallazgoApply = target.closest<HTMLElement>('[data-hallazgo-apply]');
  if (!hallazgoApply) return;
  event.preventDefault();
  const picker = hallazgoApply.closest<HTMLElement>('[data-hallazgo-picker]');
  if (!picker) return;
  const sugeridos = new Set(
    [...picker.querySelectorAll<HTMLElement>('[data-hallazgo-item]')]
      .filter((item) => {
        const badge = item.querySelector<HTMLElement>('[data-hallazgo-suggested]');
        return badge && !badge.classList.contains('hidden');
      })
      .map((item) => item.dataset.hallazgoId ?? ''),
  );
  picker.querySelectorAll<HTMLInputElement>('input[data-hallazgo-input]').forEach((input) => {
    input.checked = sugeridos.has(input.value);
  });
  picker.dataset.userSelected = 'true';
  updateHallazgoPicker(picker);
});

/* ------------------------------- Puntajes ---------------------------------- */

function updateScoreOutputs(): void {
  document.querySelectorAll<HTMLSelectElement>('select[data-score]').forEach((select) => {
    const output = document.querySelector<HTMLElement>(`[data-score-output="${select.dataset.score}"]`);
    if (!output) return;
    const option = select.selectedOptions[0];
    output.textContent = select.value === '0' ? 'No aplica' : (option?.textContent ?? '');
  });
}

document.addEventListener('change', (event) => {
  if ((event.target as HTMLElement).matches('select[data-score]')) updateScoreOutputs();
});

/* --------------------------- Enviar informe por correo --------------------------- */

async function enviarInformePorCorreo(button: HTMLButtonElement): Promise<void> {
  const { pdf, mailto, archivo } = button.dataset;
  if (!pdf || !mailto) return;
  const aviso = document.querySelector<HTMLElement>('[data-correo-aviso]');
  aviso?.classList.add('hidden');

  const original = button.innerHTML;
  button.disabled = true;
  button.innerHTML =
    '<span class="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white"></span> Generando PDF…';

  try {
    const response = await fetch(pdf);
    if (!response.ok) {
      const data = await response.json().catch(() => null);
      throw new Error(data?.message ?? `Error ${response.status} al generar el PDF`);
    }
    const url = URL.createObjectURL(await response.blob());
    const enlace = document.createElement('a');
    enlace.href = url;
    enlace.download = archivo ?? 'informe.pdf';
    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
  } catch (error) {
    if (aviso) {
      aviso.textContent = `No se pudo descargar el PDF: ${error instanceof Error ? error.message : String(error)}. Se abrirá el correo igualmente; adjunta el PDF usando “Imprimir”.`;
      aviso.classList.remove('hidden');
    }
  } finally {
    button.disabled = false;
    button.innerHTML = original;
  }

  window.location.href = mailto;
}

/* --------------------------------- Varios ---------------------------------- */

document.addEventListener('click', (event) => {
  const target = event.target as HTMLElement;
  if (target.closest('[data-print]')) {
    event.preventDefault();
    window.print();
  }
  const correoInforme = target.closest<HTMLButtonElement>('[data-correo-informe]');
  if (correoInforme) {
    event.preventDefault();
    void enviarInformePorCorreo(correoInforme);
  }
  const confirmAction = target.closest<HTMLElement>('[data-confirm]');
  if (confirmAction && !window.confirm(confirmAction.dataset.confirm ?? '¿Confirmar acción?')) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
});

function init(): void {
  updateCounts();
  updateScoreOutputs();
  document.querySelectorAll<HTMLElement>('[data-reco-picker]').forEach(syncRecoPicker);
  document.querySelectorAll<HTMLElement>('[data-hallazgo-picker]').forEach(syncHallazgoPicker);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
