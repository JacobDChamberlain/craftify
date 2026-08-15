// main.js
// UI orchestration + app state. Owns the CraftifyRenderer, wires controls,
// renders the block art and its build legend, and handles exports.

import { CraftifyRenderer } from './craftifyRenderer.js';
import { exportPng, exportBuildList } from './exporters/pngExporter.js';

const $ = (id) => document.getElementById(id);
const els = {
  dropzone: $('dropzone'),
  fileInput: $('fileInput'),
  stage: $('stage'),
  output: $('output'),
  canvasWrap: document.querySelector('.canvas-wrap'),
  granularity: $('granularity'),
  colCount: $('colCount'),
  palette: $('palette'),
  gridToggle: $('gridToggle'),
  bevelToggle: $('bevelToggle'),
  exportBtn: $('exportBtn'),
  listBtn: $('listBtn'),
  newFileBtn: $('newFileBtn'),
  status: $('status'),
  legendList: $('legendList'),
  legendMeta: $('legendMeta'),
};

const renderer = new CraftifyRenderer(els.output);

const state = {
  img: null,
  objectUrl: null,
};

// ---------------------------------------------------------------------------
// Status helpers
// ---------------------------------------------------------------------------
let statusTimer = 0;
function setStatus(msg, kind = '') {
  clearTimeout(statusTimer);
  els.status.textContent = msg;
  els.status.className = 'status' + (kind ? ` is-${kind}` : '');
  if (kind === 'ok' && msg) statusTimer = setTimeout(() => setStatus(''), 3000);
}

// ---------------------------------------------------------------------------
// Sizing: fit the block canvas to its container but keep tiles crisp.
// ---------------------------------------------------------------------------
function currentOutputWidth() {
  const wrapW = els.canvasWrap.clientWidth || 640;
  return Math.min(1200, Math.max(240, wrapW));
}

// ---------------------------------------------------------------------------
// Render + legend
// ---------------------------------------------------------------------------
function render() {
  if (!state.img) return;
  const result = renderer.render(
    state.img, state.img.naturalWidth, state.img.naturalHeight, currentOutputWidth()
  );
  renderLegend(result);
}

function renderLegend(result) {
  els.legendList.innerHTML = '';
  if (!result || !result.legend.length) {
    els.legendMeta.textContent = '';
    return;
  }
  const { legend, cols, rows, total } = result;
  els.legendMeta.textContent =
    `${cols} × ${rows} blocks · ${total.toLocaleString()} total · ${legend.length} block types`;

  const frag = document.createDocumentFragment();
  for (const { block, count } of legend) {
    const li = document.createElement('li');
    li.className = 'legend__item';
    const pct = Math.round((count / total) * 100);

    const sw = document.createElement('span');
    sw.className = 'legend__swatch';
    sw.style.background = `rgb(${block.rgb[0]},${block.rgb[1]},${block.rgb[2]})`;

    const name = document.createElement('span');
    name.className = 'legend__name';
    name.textContent = block.name;

    const cnt = document.createElement('span');
    cnt.className = 'legend__count';
    cnt.textContent = `${count.toLocaleString()}`;
    cnt.title = `${pct}% of build`;

    li.append(sw, name, cnt);
    frag.appendChild(li);
  }
  els.legendList.appendChild(frag);
}

// ---------------------------------------------------------------------------
// Loading an image
// ---------------------------------------------------------------------------
function teardown() {
  if (state.objectUrl) URL.revokeObjectURL(state.objectUrl);
  state.objectUrl = null;
  state.img = null;
}

function handleFile(file) {
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    setStatus('Please choose an image file.', 'error');
    return;
  }
  teardown();
  const url = URL.createObjectURL(file);
  state.objectUrl = url;

  const img = new Image();
  img.onload = () => {
    state.img = img;
    enterStage();
    render();
    setStatus('Image crafted.', 'ok');
  };
  img.onerror = () => {
    setStatus("Sorry, this image couldn't be decoded in your browser.", 'error');
    teardown();
  };
  img.src = url;
}

// ---------------------------------------------------------------------------
// View switching
// ---------------------------------------------------------------------------
function enterStage() {
  els.dropzone.hidden = true;
  els.stage.hidden = false;
}

function resetToDropzone() {
  teardown();
  renderer.clear();
  els.legendList.innerHTML = '';
  els.legendMeta.textContent = '';
  els.stage.hidden = true;
  els.dropzone.hidden = false;
  els.fileInput.value = '';
  setStatus('');
}

// ---------------------------------------------------------------------------
// Control wiring
// ---------------------------------------------------------------------------
function bindControls() {
  els.dropzone.addEventListener('click', () => els.fileInput.click());
  els.fileInput.addEventListener('change', (e) => handleFile(e.target.files[0]));

  ['dragenter', 'dragover'].forEach((ev) =>
    els.dropzone.addEventListener(ev, (e) => {
      e.preventDefault();
      els.dropzone.classList.add('is-drag');
    })
  );
  ['dragleave', 'drop'].forEach((ev) =>
    els.dropzone.addEventListener(ev, (e) => {
      e.preventDefault();
      els.dropzone.classList.remove('is-drag');
    })
  );
  els.dropzone.addEventListener('drop', (e) => {
    const file = e.dataTransfer?.files?.[0];
    if (file) handleFile(file);
  });

  // Granularity — live-update the readout, debounce the (heavier) re-render.
  let granTimer = 0;
  els.granularity.addEventListener('input', () => {
    const cols = Number(els.granularity.value);
    els.colCount.textContent = cols;
    renderer.setColumns(cols);
    clearTimeout(granTimer);
    granTimer = setTimeout(render, 60);
  });

  els.palette.addEventListener('change', () => {
    renderer.setPalette(els.palette.value);
    render();
  });
  els.gridToggle.addEventListener('change', () => {
    renderer.setShowGrid(els.gridToggle.checked);
    render();
  });
  els.bevelToggle.addEventListener('change', () => {
    renderer.setBevel(els.bevelToggle.checked);
    render();
  });

  els.exportBtn.addEventListener('click', async () => {
    try {
      await exportPng(els.output, 'craftify');
      setStatus('Saved PNG.', 'ok');
    } catch (err) {
      setStatus('Export failed: ' + (err?.message || err), 'error');
    }
  });
  els.listBtn.addEventListener('click', () => {
    exportBuildList(renderer.lastResult, 'craftify-blocks');
    setStatus('Saved build list.', 'ok');
  });
  els.newFileBtn.addEventListener('click', resetToDropzone);

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { if (state.img) render(); }, 150);
  });
}

function initDefaults() {
  renderer.setColumns(Number(els.granularity.value));
  renderer.setPalette(els.palette.value);
  renderer.setShowGrid(els.gridToggle.checked);
  renderer.setBevel(els.bevelToggle.checked);
  els.colCount.textContent = els.granularity.value;
}

initDefaults();
bindControls();
