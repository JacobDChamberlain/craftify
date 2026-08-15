// craftifyRenderer.js
// Core engine: samples an image into a low-res block grid, maps each cell's
// average color to the nearest Minecraft block, paints the grid as chunky
// block tiles, and returns a tally of how many of each block was used.

import { blocksForPalette } from './blocks.js';
import { makeMatcher } from './color.js';

const MAX_TILE = 40; // px per block cap so huge canvases stay reasonable
const MIN_TILE = 6;

export class CraftifyRenderer {
  /** @param {HTMLCanvasElement} canvas visible output canvas */
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');

    // Offscreen canvas to downsample the source into the block grid.
    this.sample = document.createElement('canvas');
    this.sampleCtx = this.sample.getContext('2d', { willReadFrequently: true });

    // ---- Tunable state (driven by the UI) ----
    this.cols = 64;           // grid width in blocks (granularity)
    this.paletteKey = 'concrete';
    this.showGrid = true;     // draw thin lines between blocks
    this.bevel = true;        // draw a subtle 3D bevel on each block

    this._rebuildPalette();

    this._last = null;        // cached source for re-render
    this.lastResult = null;   // { legend, cols, rows, total }
  }

  // ---- Setters ----
  setColumns(n) { this.cols = Math.max(8, Math.round(n)); }
  setPalette(key) { this.paletteKey = key; this._rebuildPalette(); }
  setShowGrid(on) { this.showGrid = !!on; }
  setBevel(on) { this.bevel = !!on; }

  _rebuildPalette() {
    this.palette = blocksForPalette(this.paletteKey);
    this.matcher = makeMatcher(this.palette);
  }

  /**
   * Render a drawable source into block art.
   * @param {CanvasImageSource} source
   * @param {number} srcW natural source width
   * @param {number} srcH natural source height
   * @param {number} outputWidth target canvas width in CSS px
   * @returns {object} legend result (also stored on this.lastResult)
   */
  render(source, srcW, srcH, outputWidth) {
    if (!srcW || !srcH) return null;
    this._last = { source, srcW, srcH, outputWidth };

    const cols = this.cols;
    const rows = Math.max(1, Math.round(cols * (srcH / srcW)));

    // 1. Downsample the source into a cols x rows grid.
    if (this.sample.width !== cols || this.sample.height !== rows) {
      this.sample.width = cols;
      this.sample.height = rows;
    }
    this.sampleCtx.clearRect(0, 0, cols, rows);
    this.sampleCtx.drawImage(source, 0, 0, cols, rows);
    const px = this.sampleCtx.getImageData(0, 0, cols, rows).data;

    // 2. Match every cell to a block and tally usage.
    const grid = new Int32Array(cols * rows); // block index per cell (-1 = transparent)
    const counts = new Uint32Array(this.palette.length);
    let total = 0;
    for (let c = 0; c < cols * rows; c++) {
      const i = c * 4;
      if (px[i + 3] < 128) { grid[c] = -1; continue; } // treat transparent as empty
      const idx = this.matcher(px[i], px[i + 1], px[i + 2]);
      grid[c] = idx;
      counts[idx]++;
      total++;
    }

    // 3. Size the output canvas and paint the tiles.
    let tile = Math.floor(outputWidth / cols);
    tile = Math.max(MIN_TILE, Math.min(MAX_TILE, tile));
    const outW = tile * cols;
    const outH = tile * rows;
    if (this.canvas.width !== outW || this.canvas.height !== outH) {
      this.canvas.width = outW;
      this.canvas.height = outH;
    }
    this._paint(grid, cols, rows, tile);

    // 4. Build the legend (blocks used, sorted by count desc).
    const legend = [];
    for (let i = 0; i < this.palette.length; i++) {
      if (counts[i] > 0) legend.push({ block: this.palette[i], count: counts[i] });
    }
    legend.sort((a, b) => b.count - a.count);

    this.lastResult = { legend, cols, rows, total };
    return this.lastResult;
  }

  _paint(grid, cols, rows, tile) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.imageSmoothingEnabled = false;

    const bevel = this.bevel && tile >= 8;
    const bw = Math.max(1, Math.floor(tile / 8)); // bevel thickness

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const idx = grid[y * cols + x];
        if (idx < 0) continue;
        const [r, g, b] = this.palette[idx].rgb;
        const px = x * tile, py = y * tile;

        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fillRect(px, py, tile, tile);

        if (bevel) {
          // Light top/left edge, dark bottom/right edge — chunky block look.
          ctx.fillStyle = `rgba(255,255,255,0.16)`;
          ctx.fillRect(px, py, tile, bw);
          ctx.fillRect(px, py, bw, tile);
          ctx.fillStyle = `rgba(0,0,0,0.22)`;
          ctx.fillRect(px, py + tile - bw, tile, bw);
          ctx.fillRect(px + tile - bw, py, bw, tile);
        }
      }
    }

    if (this.showGrid && tile >= 8) {
      ctx.strokeStyle = 'rgba(0,0,0,0.18)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= cols; x++) {
        ctx.moveTo(x * tile + 0.5, 0);
        ctx.lineTo(x * tile + 0.5, rows * tile);
      }
      for (let y = 0; y <= rows; y++) {
        ctx.moveTo(0, y * tile + 0.5);
        ctx.lineTo(cols * tile, y * tile + 0.5);
      }
      ctx.stroke();
    }
  }

  /** Re-render the cached source with current settings. */
  redraw(outputWidth) {
    if (!this._last) return null;
    const w = outputWidth ?? this._last.outputWidth;
    return this.render(this._last.source, this._last.srcW, this._last.srcH, w);
  }

  clear() {
    this._last = null;
    this.lastResult = null;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.canvas.width = 0;
    this.canvas.height = 0;
  }
}
