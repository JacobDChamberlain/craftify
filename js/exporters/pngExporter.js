// pngExporter.js
// Turn a canvas into a downloadable PNG. Also exports a small download helper
// used for the build-list text export.

export function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function exportPng(canvas, basename = 'craftify') {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) return reject(new Error('Canvas is empty.'));
      triggerDownload(blob, `${basename}.png`);
      resolve();
    }, 'image/png');
  });
}

/** Export the build legend as a plain-text shopping list. */
export function exportBuildList(result, basename = 'craftify-blocks') {
  if (!result) return;
  const lines = [
    'CRAFTIFY BUILD LIST',
    `Dimensions: ${result.cols} x ${result.rows} blocks`,
    `Total blocks: ${result.total}`,
    '',
  ];
  for (const { block, count } of result.legend) {
    lines.push(`${String(count).padStart(6)}  ${block.name}`);
  }
  const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
  triggerDownload(blob, `${basename}.txt`);
}
