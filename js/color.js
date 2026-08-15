// color.js
// Color-space helpers. We match a pixel to a block in CIE-Lab space (perceptual)
// rather than raw RGB, so "nearest color" agrees with how the eye sees it.

// sRGB (0..255) -> linear -> XYZ (D65) -> Lab.
function srgbToLinear(c) {
  c /= 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

const XN = 0.95047, YN = 1.0, ZN = 1.08883; // D65 reference white
function f(t) {
  return t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
}

export function rgbToLab(r, g, b) {
  const rl = srgbToLinear(r), gl = srgbToLinear(g), bl = srgbToLinear(b);
  const x = (rl * 0.4124 + gl * 0.3576 + bl * 0.1805) / XN;
  const y = (rl * 0.2126 + gl * 0.7152 + bl * 0.0722) / YN;
  const z = (rl * 0.0193 + gl * 0.1192 + bl * 0.9505) / ZN;
  const fx = f(x), fy = f(y), fz = f(z);
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}

/**
 * Build a fast matcher for a set of blocks. Precomputes each block's Lab value
 * once, then finds the nearest block for a given RGB via squared CIE76 distance.
 * @param {Array<{rgb:number[]}>} blocks
 * @returns {(r:number,g:number,b:number)=>number} index into `blocks`
 */
export function makeMatcher(blocks) {
  const labs = blocks.map((bk) => rgbToLab(bk.rgb[0], bk.rgb[1], bk.rgb[2]));
  return function nearest(r, g, b) {
    const [L, A, B] = rgbToLab(r, g, b);
    let best = 0, bestD = Infinity;
    for (let i = 0; i < labs.length; i++) {
      const dl = L - labs[i][0], da = A - labs[i][1], db = B - labs[i][2];
      const d = dl * dl + da * da + db * db;
      if (d < bestD) { bestD = d; best = i; }
    }
    return best;
  };
}
