(() => {
  'use strict';

  const RECIPE_KEY = 'kd_last_recipe_v1';
  const PREVIEW_MAX = 800;

  // ===== 8 Researched Film Presets =====
  const PRESETS = [
    {
      id: 'cc', name: '01 舞鶴冬港', tag: 'Classic Chrome',
      swatch: 'linear-gradient(180deg, #5C7285, #8C3327)',
      wb: [0.99, 1.00, 1.04], contrast: 1.08, lift: 10, sat: 0.78,
      shTint: [-6, 2, 10], hiTint: [6, 3, -4], vermilion: 1.08, halation: 0, grain: 16
    },
    {
      id: 'nc', name: '02 京都街拍', tag: 'Classic Neg.',
      swatch: 'linear-gradient(180deg, #2D5A52, #B8523A)',
      wb: [1.03, 0.99, 0.97], contrast: 1.18, lift: 11, sat: 0.90,
      shTint: [-10, 7, 4], hiTint: [11, -3, 3], vermilion: 1.12, halation: 0, grain: 20
    },
    {
      id: 'portra', name: '03 昭和喫茶', tag: 'Portra 400',
      swatch: 'linear-gradient(180deg, #D9B88C, #8E6444)',
      wb: [1.05, 1.01, 0.93], contrast: 0.92, lift: 16, sat: 0.88,
      shTint: [4, 2, -4], hiTint: [10, 5, -8], vermilion: 1.0, halation: 0, grain: 18
    },
    {
      id: '800t', name: '04 夜間酒場', tag: 'CineStill 800T',
      swatch: 'linear-gradient(180deg, #1E5D70, #E04422)',
      wb: [0.94, 0.99, 1.12], contrast: 1.14, lift: 9, sat: 0.94,
      shTint: [-12, 5, 16], hiTint: [16, 4, -8], vermilion: 1.06, halation: 0.58, grain: 24,
      chContrast: [1.24, 1.07, 1.16]
    },
    {
      id: 'airy', name: '05 伊根海霧', tag: '日系空氣感',
      swatch: 'linear-gradient(180deg, #B5D2DF, #698696)',
      wb: [0.96, 1.01, 1.06], contrast: 0.84, lift: 18, sat: 0.84,
      shTint: [-5, 5, 11], hiTint: [-2, 4, 7], vermilion: 1.02, halation: 0, grain: 10
    },
    {
      id: 'gr', name: '06 鐵道車窗', tag: 'GR 正片高反差',
      swatch: 'linear-gradient(180deg, #163C6B, #C73E2A)',
      wb: [1.01, 0.99, 1.03], contrast: 1.24, lift: 4, sat: 1.12,
      shTint: [-5, 0, 8], hiTint: [4, 0, -3], vermilion: 1.15, halation: 0, grain: 14
    },
    {
      id: 'ccd', name: '07 復古直閃', tag: 'Y2K CCD',
      swatch: 'linear-gradient(180deg, #6289A8, #D9A760)',
      wb: [0.95, 1.00, 1.09], contrast: 1.05, lift: 12, sat: 0.92,
      shTint: [-8, 3, 12], hiTint: [9, 6, -4], vermilion: 1.0, halation: 0.22, grain: 28
    },
    {
      id: 'shrine', name: '08 貴船雪紅', tag: '雪地朱紅專調',
      swatch: 'linear-gradient(180deg, #E8EEF2, #C83E2B)',
      wb: [0.99, 1.00, 1.02], contrast: 1.06, lift: 7, sat: 0.68,
      shTint: [-4, 2, 7], hiTint: [0, 2, 4], vermilion: 1.38, halation: 0, grain: 12
    }
  ];

  const LAYOUTS = [
    { id: 'none', name: '無邊框原圖' },
    { id: 'obi', name: '黑膠側標 Obi' },
    { id: 'rail', name: '鐵道硬券明信片' },
    { id: 'jcard', name: '80s 卡帶 J-Card' },
    { id: 'exif', name: 'EXIF 極簡白框' },
    { id: 'shrine', name: '古寺御朱印框' }
  ];

  const RATIOS = [
    { id: 'orig', label: '原比例' },
    { id: '4:5', label: '4:5 貼文' },
    { id: '3:4', label: '3:4 網格' },
    { id: '1:1', label: '1:1 唱片' },
    { id: '9:16', label: '9:16 限動' }
  ];

  const DEFAULT_SWATCHES = ['#8C3327', '#1B3049', '#243A59', '#C83E2B', '#2F4F4F', '#3A322B'];

  const AI_FIXES = [
    { id: 'crowd', label: '清除背景觀光客', text: 'remove background tourists and pedestrians along the path including their cast shadows on the ground and snow, seamlessly reconstructing natural stone pavement, undisturbed snow, and surrounding architecture' },
    { id: 'wires', label: '清除雜亂電線', text: 'remove overhead power lines and utility cables crossing the sky, replacing them cleanly with continuous overcast winter clouds matching the surrounding sky tone' },
    { id: 'glass', label: '消丹後黑松號車窗反光', text: 'remove all interior train cabin reflections, ceiling lamp glare, and glass smudges across the window pane, revealing the crisp natural winter sea and coastal landscape outside while keeping the wooden window frame intact' },
    { id: 'sun', label: '陰天補柔和冬陽', text: 'relight this overcast winter scene with soft low-angle late-afternoon winter sunlight from the left, adding gentle natural shadows while keeping the sky realistically muted' },
    { id: 'snow', label: '輕微飄雪氛圍', text: 'add subtle fine falling winter snow flakes with realistic depth-of-field blur, matching the cold muted atmosphere without obscuring main subjects' }
  ];

  const AI_STYLES = [
    { id: 'photo', label: '僅修復保寫實', text: 'Maintain authentic unretouched 35mm film photographic texture, natural optical latitude, and subtle film grain; avoid HDR sheen, airbrushed smoothing, or CGI gloss.' },
    { id: 'cinema', label: '80s 電影劇照', text: 'Grade subtly like a 1980s Japanese 35mm cinema still with soft highlight roll-off, understated nostalgic color separation, and organic grain.' },
    { id: 'watercolor', label: '透明日系水彩', text: 'Reinterpret gently in delicate Japanese transparent watercolor travel-sketch style on textured cold-press cotton paper while preserving exact composition.' },
    { id: 'poster', label: '1930s 鐵道海報', text: 'Render in 1930s vintage Japanese Government Railways travel poster illustration style with restrained flat color blocks and serene winter light, without adding distorted text.' }
  ];

  const AI_GUARDS = [
    { id: 'arch', label: '鎖定建築與招牌漢字', on: true, text: 'Strictly preserve exact building geometry, wooden eaves, roof proportions, torii gates, train details, and every Japanese kanji or kana character on signs and lanterns.' },
    { id: 'face', label: '鎖定人物五官輪廓', on: false, text: 'Keep all human faces, expressions, clothing, and poses completely identical without beautification or distortion.' },
    { id: 'frame', label: '鎖定構圖與透視', on: true, text: 'Keep original camera angle, focal perspective, and framing unchanged. Change nothing else.' }
  ];

  // ===== State =====
  const state = {
    img: null,
    file: null,
    proxyCanvas: null,
    proxyOrigData: null,
    exif: null,
    swatches: [...DEFAULT_SWATCHES],
    accentColor: '#8C3327',
    presetId: 'cc',
    strength: 85,
    exposure: 0,
    dehaze: 0,
    temp: 0,
    grain: 18,
    dateStamp: false,
    halationMode: 'auto', // 'auto' | 'on' | 'off'
    layoutId: 'none',
    ratioId: 'orig',
    title: '舞鶴冬港',
    sub: '西舞鶴 → 天橋立',
    dateText: '2027.01.15 · 3°C',
    stampText: '舞',
    showHud: false,
    comparing: false,
    aiFix: 'crowd',
    aiStyle: 'photo',
    aiGuards: new Set(['arch', 'frame'])
  };

  const $ = (id) => document.getElementById(id);
  let renderRaf = 0;
  let grainPatternCanvas = null;

  // ===== Pre-baked 256x256 Monochrome Film Grain =====
  function getGrainCanvas() {
    if (grainPatternCanvas) return grainPatternCanvas;
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    const imgData = ctx.createImageData(256, 256);
    const d = imgData.data;
    // Deterministic fast PRNG for consistent organic grain
    let seed = 19790701;
    for (let i = 0; i < d.length; i += 4) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const u1 = ((seed >>> 8) & 0xff) / 255;
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const u2 = ((seed >>> 8) & 0xff) / 255;
      const g = Math.round(128 + ((u1 + u2 - 1) * 72));
      d[i] = d[i + 1] = d[i + 2] = Math.max(0, Math.min(255, g));
      d[i + 3] = 255;
    }
    ctx.putImageData(imgData, 0, 0);
    grainPatternCanvas = c;
    return c;
  }

  // ===== Lightweight 2KB JPEG APP1 EXIF Reader =====
  async function readJpegExif(file) {
    try {
      const buf = await file.slice(0, 131072).arrayBuffer();
      const view = new DataView(buf);
      if (view.byteLength < 12 || view.getUint16(0, false) !== 0xFFD8) return null;
      let offset = 2;
      while (offset + 4 < view.byteLength) {
        const marker = view.getUint16(offset, false);
        offset += 2;
        if (marker === 0xFFE1) {
          if (view.getUint32(offset + 2, false) !== 0x45786966) return null;
          const tiff = offset + 8;
          const le = view.getUint16(tiff, false) === 0x4949;
          const firstIfd = tiff + view.getUint32(tiff + 4, le);
          const out = {};

          const readAscii = (valOff, count) => {
            let s = '';
            const start = count > 4 ? tiff + valOff : valOff;
            for (let i = 0; i < count - 1 && start + i < view.byteLength; i++) {
              const ch = view.getUint8(start + i);
              if (!ch) break;
              s += String.fromCharCode(ch);
            }
            return s.trim();
          };
          const readRat = (valOff) => {
            const p = tiff + valOff;
            if (p + 8 > view.byteLength) return 0;
            const num = view.getUint32(p, le);
            const den = view.getUint32(p + 4, le);
            return den ? num / den : 0;
          };

          const parseIfd = (ifdPos) => {
            if (ifdPos + 2 > view.byteLength) return;
            const entries = view.getUint16(ifdPos, le);
            for (let i = 0; i < entries; i++) {
              const ep = ifdPos + 2 + i * 12;
              if (ep + 12 > view.byteLength) break;
              const tag = view.getUint16(ep, le);
              const count = view.getUint32(ep + 4, le);
              const valOff = count > 4 ? view.getUint32(ep + 8, le) : ep + 8;
              if (tag === 0x010F) out.make = readAscii(valOff, count);
              else if (tag === 0x0110) out.model = readAscii(valOff, count);
              else if (tag === 0x8769) parseIfd(tiff + view.getUint32(ep + 8, le));
              else if (tag === 0x829A) out.exposureTime = readRat(valOff);
              else if (tag === 0x829D) out.fNumber = readRat(valOff);
              else if (tag === 0x8827) out.iso = view.getUint16(ep + 8, le);
              else if (tag === 0x920A) out.focal = readRat(valOff);
              else if (tag === 0x9003) out.dateOrig = readAscii(valOff, count);
            }
          };
          parseIfd(firstIfd);
          return out;
        }
        if ((marker & 0xFF00) !== 0xFF00) break;
        offset += view.getUint16(offset, false);
      }
    } catch (_) {}
    return null;
  }

  // ===== MMCQ 32x32 Dominant Palette Extractor + WCAG 2.1 Contrast =====
  function extractPalette(img) {
    const c = document.createElement('canvas');
    c.width = 32;
    c.height = 32;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, 32, 32);
    const data = ctx.getImageData(0, 0, 32, 32).data;
    const buckets = new Map();
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const max = Math.max(r, g, b), min = Math.min(r, g, b);
      // Skip near-pure white/black for richer accent swatches
      if (max < 28 || min > 235) continue;
      const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
      const cur = buckets.get(key) || { r: 0, g: 0, b: 0, n: 0, sat: 0 };
      cur.r += r; cur.g += g; cur.b += b; cur.n += 1;
      cur.sat += (max - min);
      buckets.set(key, cur);
    }
    const sorted = [...buckets.values()]
      .sort((a, b) => (b.n * (1 + b.sat / (b.n * 180))) - (a.n * (1 + a.sat / (a.n * 180))));
    const picked = [];
    for (const b of sorted) {
      const rgb = [Math.round(b.r / b.n), Math.round(b.g / b.n), Math.round(b.b / b.n)];
      if (picked.every((p) => Math.hypot(p[0] - rgb[0], p[1] - rgb[1], p[2] - rgb[2]) > 46)) {
        picked.push(rgb);
        if (picked.length >= 4) break;
      }
    }
    c.width = 0; c.height = 0;
    const hexes = picked.map(([r, g, b]) => '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase());
    return [...hexes, '#8C3327', '#1B3049', '#2F4F4F'].slice(0, 6);
  }

  function hexToRgb(hex) {
    const h = hex.replace('#', '');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }

  function relLuma([r, g, b]) {
    const f = (v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  }

  function autoContrastText(bgHex) {
    const lBg = relLuma(hexToRgb(bgHex));
    const cLight = (Math.max(lBg, 0.92) + 0.05) / (Math.min(lBg, 0.92) + 0.05);
    const cDark = (Math.max(lBg, 0.02) + 0.05) / (Math.min(lBg, 0.02) + 0.05);
    return cLight >= cDark ? '#F6F1E5' : '#1A1E24';
  }

  // ===== Fast Pure-JS Box Blur (for 1/8 Downsampled Halation, Zero ctx.filter) =====
  function boxBlurRGBA(data, w, h, radius) {
    const tmp = new Uint8ClampedArray(data.length);
    const div = radius * 2 + 1;
    // Horizontal
    for (let y = 0; y < h; y++) {
      let rSum = 0, gSum = 0, bSum = 0;
      const row = y * w;
      for (let i = -radius; i <= radius; i++) {
        const x = Math.max(0, Math.min(w - 1, i));
        const idx = (row + x) * 4;
        rSum += data[idx]; gSum += data[idx + 1]; bSum += data[idx + 2];
      }
      for (let x = 0; x < w; x++) {
        const oi = (row + x) * 4;
        tmp[oi] = rSum / div; tmp[oi + 1] = gSum / div; tmp[oi + 2] = bSum / div; tmp[oi + 3] = 255;
        const addX = Math.min(w - 1, x + radius + 1);
        const remX = Math.max(0, x - radius);
        const ai = (row + addX) * 4, ri = (row + remX) * 4;
        rSum += data[ai] - data[ri];
        gSum += data[ai + 1] - data[ri + 1];
        bSum += data[ai + 2] - data[ri + 2];
      }
    }
    // Vertical
    for (let x = 0; x < w; x++) {
      let rSum = 0, gSum = 0, bSum = 0;
      for (let i = -radius; i <= radius; i++) {
        const y = Math.max(0, Math.min(h - 1, i));
        const idx = (y * w + x) * 4;
        rSum += tmp[idx]; gSum += tmp[idx + 1]; bSum += tmp[idx + 2];
      }
      for (let y = 0; y < h; y++) {
        const oi = (y * w + x) * 4;
        data[oi] = rSum / div; data[oi + 1] = gSum / div; data[oi + 2] = bSum / div; data[oi + 3] = 255;
        const addY = Math.min(h - 1, y + radius + 1);
        const remY = Math.max(0, y - radius);
        const ai = (addY * w + x) * 4, ri = (remY * w + x) * 4;
        rSum += tmp[ai] - tmp[ri];
        gSum += tmp[ai + 1] - tmp[ri + 1];
        bSum += tmp[ai + 2] - tmp[ri + 2];
      }
    }
  }

  // ===== Core Film Grading Pipeline =====
  function getActivePreset() {
    return PRESETS.find((p) => p.id === state.presetId) || PRESETS[0];
  }

  function gradeImageCanvas(srcCanvas, isPreview) {
    const w = srcCanvas.width;
    const h = srcCanvas.height;
    const out = document.createElement('canvas');
    out.width = w;
    out.height = h;
    const ctx = out.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(srcCanvas, 0, 0);

    if (state.comparing && isPreview) return { canvas: out, rClipPct: 0, hiClipPct: 0 };

    const preset = getActivePreset();
    const mix = state.strength / 100;
    const imgData = ctx.getImageData(0, 0, w, h);
    const d = imgData.data;

    const expMul = Math.pow(2, state.exposure / 10);
    const dehazeAdd = state.dehaze / 100;
    const tempR = 1 + (state.temp / 180);
    const tempB = 1 - (state.temp / 180);

    const wbR = (1 + (preset.wb[0] - 1) * mix) * expMul * tempR;
    const wbG = (1 + (preset.wb[1] - 1) * mix) * expMul;
    const wbB = (1 + (preset.wb[2] - 1) * mix) * expMul * tempB;

    const baseCon = (1 + (preset.contrast - 1) * mix) * (1 + dehazeAdd * 0.45);
    const chCon = preset.chContrast
      ? preset.chContrast.map((c) => 1 + (c - 1) * mix)
      : [1, 1, 1];
    const lift = Math.max(0, preset.lift * mix - Math.max(0, dehazeAdd) * 14);
    const sat = 1 + (preset.sat - 1) * mix + Math.max(0, dehazeAdd) * 0.12;
    const vermBoost = 1 + (preset.vermilion - 1) * mix;

    const shR = preset.shTint[0] * mix, shG = preset.shTint[1] * mix, shB = preset.shTint[2] * mix;
    const hiR = preset.hiTint[0] * mix, hiG = preset.hiTint[1] * mix, hiB = preset.hiTint[2] * mix;

    // Precompute 1D channel tone LUT (256 entries per channel)
    const lutR = new Uint8ClampedArray(256);
    const lutG = new Uint8ClampedArray(256);
    const lutB = new Uint8ClampedArray(256);
    const buildCurve = (v, mul, cMul) => {
      let x = (v * mul) / 255;
      x = Math.max(0, Math.min(1, x));
      // Soft shoulder roll-off above 0.85
      if (x > 0.85) x = 0.85 + (x - 0.85) * 0.82;
      const c = baseCon * cMul;
      x = ((x - 0.5) * c) + 0.5;
      x = Math.max(0, Math.min(1, x));
      return Math.round(lift + x * (255 - lift));
    };
    for (let i = 0; i < 256; i++) {
      lutR[i] = buildCurve(i, wbR, chCon[0]);
      lutG[i] = buildCurve(i, wbG, chCon[1]);
      lutB[i] = buildCurve(i, wbB, chCon[2]);
    }

    let rClip = 0, hiClip = 0;
    const totalPx = w * h;

    for (let i = 0; i < d.length; i += 4) {
      let r = lutR[d[i]];
      let g = lutG[d[i + 1]];
      let b = lutB[d[i + 2]];

      const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      const isVermilion = (r > g + 26) && (r > b + 36) && (g > b * 0.65);
      const localSat = isVermilion ? sat * vermBoost : sat;

      r = luma + (r - luma) * localSat;
      g = luma + (g - luma) * localSat;
      b = luma + (b - luma) * localSat;

      const t = Math.max(0, Math.min(1, luma / 255));
      const sw = (1 - t) * (1 - t);
      const hw = t * t;

      r += shR * sw + hiR * hw;
      g += shG * sw + hiG * hw;
      b += shB * sw + hiB * hw;

      const rr = r < 0 ? 0 : (r > 255 ? 255 : r);
      const gg = g < 0 ? 0 : (g > 255 ? 255 : g);
      const bb = b < 0 ? 0 : (b > 255 ? 255 : b);
      d[i] = rr; d[i + 1] = gg; d[i + 2] = bb;

      if (rr >= 250 && gg < 210) rClip++;
      if (rr >= 250 && gg >= 250 && bb >= 250) hiClip++;
    }
    ctx.putImageData(imgData, 0, 0);

    // 1/8 Downsampled Halation Red Glow (CineStill 800T / Manual ON)
    const halAmt = state.halationMode === 'off' ? 0
      : (state.halationMode === 'on' ? Math.max(0.45, preset.halation * mix) : preset.halation * mix);

    if (halAmt > 0.05) {
      const hw = Math.max(32, Math.round(w / 8));
      const hh = Math.max(32, Math.round(h / 8));
      const hc = document.createElement('canvas');
      hc.width = hw; hc.height = hh;
      const hctx = hc.getContext('2d', { willReadFrequently: true });
      hctx.drawImage(out, 0, 0, hw, hh);
      const hd = hctx.getImageData(0, 0, hw, hh);
      const p = hd.data;
      for (let i = 0; i < p.length; i += 4) {
        const lum = 0.2126 * p[i] + 0.7152 * p[i + 1] + 0.0722 * p[i + 2];
        if (lum > 208) {
          const k = Math.min(1, (lum - 208) / 47);
          p[i] = Math.round(235 * k);
          p[i + 1] = Math.round(72 * k);
          p[i + 2] = Math.round(28 * k);
        } else {
          p[i] = p[i + 1] = p[i + 2] = 0;
        }
      }
      boxBlurRGBA(p, hw, hh, 3);
      boxBlurRGBA(p, hw, hh, 2);
      hctx.putImageData(hd, 0, 0);
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = Math.min(0.8, halAmt);
      ctx.drawImage(hc, 0, 0, w, h);
      ctx.restore();
      hc.width = 0; hc.height = 0;
    }

    // Pre-baked Seamless Monochrome Grain Overlay
    const grainAmt = Math.min(100, state.grain) / 100;
    if (grainAmt > 0.01) {
      const pat = ctx.createPattern(getGrainCanvas(), 'repeat');
      if (pat) {
        ctx.save();
        ctx.globalCompositeOperation = 'overlay';
        ctx.globalAlpha = grainAmt * 0.45;
        ctx.fillStyle = pat;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      }
    }

    // Optional Vintage Orange Quartz Date Stamp
    if (state.dateStamp) {
      const fs = Math.max(14, Math.round(Math.min(w, h) * 0.034));
      const dTxt = formatQuartzDate(state.dateText);
      ctx.save();
      ctx.font = `700 ${fs}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'bottom';
      ctx.shadowColor = 'rgba(255, 84, 24, 0.85)';
      ctx.shadowBlur = Math.round(fs * 0.35);
      ctx.fillStyle = '#FF7E33';
      ctx.fillText(dTxt, w - fs * 0.9, h - fs * 0.7);
      ctx.restore();
    }

    return {
      canvas: out,
      rClipPct: (rClip / totalPx) * 100,
      hiClipPct: (hiClip / totalPx) * 100
    };
  }

  function formatQuartzDate(str) {
    const m = String(str || '').match(/(\d{4})[.\-\/](\d{1,2})[.\-\/](\d{1,2})/);
    if (m) return `'${m[1].slice(2)} ${m[2].padStart(2, '0')} ${m[3].padStart(2, '0')}`;
    return "'27 01 15";
  }

  // ===== True Vertical CJK Canvas Text Renderer =====
  function fillTextVertical(ctx, text, x, y, fontSize, lineHeightMul = 1.12) {
    const step = fontSize * lineHeightMul;
    let cy = y;
    const rotChars = /[A-Za-z0-9\-–—~～:\/→·\(\)\[\]]/;
    for (const ch of Array.from(String(text || ''))) {
      if (rotChars.test(ch)) {
        ctx.save();
        ctx.translate(x, cy);
        ctx.rotate(Math.PI / 2);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(ch, 0, 0);
        ctx.restore();
        cy += fontSize * 0.72;
      } else {
        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        if (ch === '、' || ch === '。') {
          ctx.fillText(ch, x + fontSize * 0.32, cy - fontSize * 0.28);
        } else {
          ctx.fillText(ch, x, cy);
        }
        ctx.restore();
        cy += step;
      }
    }
  }

  // ===== Aspect Ratio Crop & Cross-Media Layout Compositor =====
  function resolveCanvasSize(photoW, photoH, layoutId, ratioId) {
    const base = Math.max(photoW, photoH);
    const ratios = { '4:5': 4 / 5, '3:4': 3 / 4, '1:1': 1, '9:16': 9 / 16 };
    if (ratios[ratioId]) {
      const r = ratios[ratioId];
      return r >= 1 ? [base, Math.round(base / r)] : [Math.round(base * r), base];
    }
    if (layoutId === 'obi') return [base, base];
    if (layoutId === 'jcard') return [Math.round(base * 0.72), base];
    if (layoutId === 'rail') return [Math.round(base * 1.14), Math.round(base * 0.86)];
    if (layoutId === 'exif' || layoutId === 'shrine') {
      const pad = Math.round(base * 0.06);
      return [photoW + pad * 2, photoH + Math.round(pad * 3.8)];
    }
    return [photoW, photoH];
  }

  function drawCover(ctx, imgCanvas, dx, dy, dw, dh) {
    const sr = imgCanvas.width / imgCanvas.height;
    const dr = dw / dh;
    let sx = 0, sy = 0, sw = imgCanvas.width, sh = imgCanvas.height;
    if (sr > dr) {
      sw = Math.round(imgCanvas.height * dr);
      sx = Math.round((imgCanvas.width - sw) / 2);
    } else {
      sh = Math.round(imgCanvas.width / dr);
      sy = Math.round((imgCanvas.height - sh) / 2);
    }
    ctx.drawImage(imgCanvas, sx, sy, sw, sh, dx, dy, dw, dh);
  }

  function composeLayout(gradedCanvas) {
    const lid = state.layoutId;
    const rid = state.ratioId;
    if (lid === 'none' && rid === 'orig') return gradedCanvas;

    const [W, H] = resolveCanvasSize(gradedCanvas.width, gradedCanvas.height, lid, rid);
    const out = document.createElement('canvas');
    out.width = W;
    out.height = H;
    const ctx = out.getContext('2d');
    const S = Math.min(W, H);
    const SANS = '"Noto Sans CJK TC","PingFang TC","Hiragino Sans","Microsoft JhengHei",sans-serif';
    const SERIF = '"Noto Serif CJK TC","Songti TC","Hiragino Mincho ProN",serif';
    const MONO = 'ui-monospace,SFMono-Regular,Menlo,Consolas,monospace';
    const preset = getActivePreset();

    if (lid === 'none') {
      drawCover(ctx, gradedCanvas, 0, 0, W, H);
      return out;
    }

    if (lid === 'obi') {
      // 1. Japanese Vinyl Obi Strip
      drawCover(ctx, gradedCanvas, 0, 0, W, H);
      const obiW = Math.round(W * 0.185);
      const obiX = Math.round(W * 0.045);
      const bg = state.accentColor || '#8C3327';
      const fg = autoContrastText(bg);

      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.45)';
      ctx.shadowBlur = Math.round(S * 0.025);
      ctx.fillStyle = bg;
      ctx.fillRect(obiX, 0, obiW, H);
      ctx.restore();

      // Top STEREO pill
      const pillY = Math.round(H * 0.055);
      const fsSmall = Math.max(10, Math.round(obiW * 0.13));
      ctx.strokeStyle = fg;
      ctx.lineWidth = Math.max(1.5, S * 0.0022);
      ctx.strokeRect(obiX + obiW * 0.14, pillY, obiW * 0.72, fsSmall * 2.1);
      ctx.fillStyle = fg;
      ctx.font = `800 ${fsSmall}px ${MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('STEREO', obiX + obiW * 0.5, pillY + fsSmall * 1.05);

      // Vertical Main Title & Sub
      const fsMain = Math.max(18, Math.round(obiW * 0.30));
      ctx.font = `800 ${fsMain}px ${SERIF}`;
      ctx.fillStyle = fg;
      fillTextVertical(ctx, state.title || '舞鶴冬港', obiX + obiW * 0.62, H * 0.18, fsMain, 1.14);

      const fsSub = Math.max(11, Math.round(obiW * 0.145));
      ctx.font = `600 ${fsSub}px ${SANS}`;
      ctx.globalAlpha = 0.85;
      fillTextVertical(ctx, state.sub || preset.tag, obiX + obiW * 0.26, H * 0.21, fsSub, 1.15);
      ctx.globalAlpha = 1;

      // Bottom catalog block
      ctx.font = `700 ${Math.max(9, Math.round(obiW * 0.11))}px ${MONO}`;
      ctx.fillText('KD-2027', obiX + obiW * 0.5, H * 0.91);
      ctx.fillText(state.dateText.slice(0, 10), obiX + obiW * 0.5, H * 0.945);
      return out;
    }

    if (lid === 'rail') {
      // 2. 1930s Railway Postcard + Edmundson Hard Ticket + Station Stamp
      ctx.fillStyle = '#EAE2CF';
      ctx.fillRect(0, 0, W, H);
      const pad = Math.round(S * 0.048);
      const botH = Math.round(H * 0.19);
      const imgW = W - pad * 2;
      const imgH = H - pad - botH;
      drawCover(ctx, gradedCanvas, pad, pad, imgW, imgH);

      ctx.strokeStyle = '#9D937E';
      ctx.lineWidth = Math.max(1.5, S * 0.002);
      ctx.strokeRect(pad, pad, imgW, imgH);

      // Bottom Title & Divider
      const baseY = pad + imgH + Math.round(botH * 0.42);
      ctx.fillStyle = '#1F2226';
      ctx.font = `800 ${Math.round(S * 0.044)}px ${SERIF}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(`鐵道紀行 // ${state.title || '丹後冬旅'}`, pad, baseY);

      ctx.fillStyle = '#575248';
      ctx.font = `600 ${Math.round(S * 0.024)}px ${MONO}`;
      ctx.fillText(`${state.sub || '西舞鶴 → 天橋立'}   |   ${state.dateText}`, pad, baseY + Math.round(S * 0.045));

      // Edmundson Hard Ticket Stub on right
      const tw = Math.round(W * 0.21);
      const th = Math.round(botH * 0.62);
      const tx = W - pad - tw;
      const ty = pad + imgH + Math.round((botH - th) * 0.5);
      ctx.fillStyle = '#D9CBAE';
      ctx.strokeStyle = '#7A6D55';
      ctx.lineWidth = Math.max(1.5, S * 0.002);
      ctx.fillRect(tx, ty, tw, th);
      ctx.strokeRect(tx, ty, tw, th);
      ctx.fillStyle = '#2A2620';
      ctx.font = `800 ${Math.max(10, Math.round(th * 0.24))}px ${SERIF}`;
      ctx.textAlign = 'center';
      ctx.fillText('特等乘車券', tx + tw / 2, ty + th * 0.36);
      ctx.font = `700 ${Math.max(9, Math.round(th * 0.20))}px ${MONO}`;
      ctx.fillText('NO.0115 · KD', tx + tw / 2, ty + th * 0.72);

      // Distressed Station Circular Stamp overlapping corner
      const sr = Math.round(S * 0.068);
      const scx = W - pad - sr * 0.9;
      const scy = pad + imgH - sr * 0.35;
      ctx.save();
      ctx.translate(scx, scy);
      ctx.rotate(-0.18);
      ctx.strokeStyle = 'rgba(184, 62, 43, 0.85)';
      ctx.fillStyle = 'rgba(244, 237, 222, 0.82)';
      ctx.lineWidth = Math.max(2, S * 0.004);
      ctx.beginPath();
      ctx.arc(0, 0, sr, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.lineWidth = Math.max(1, S * 0.0018);
      ctx.beginPath();
      ctx.arc(0, 0, sr * 0.82, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(184, 62, 43, 0.9)';
      ctx.font = `900 ${Math.round(sr * 0.82)}px ${SERIF}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText((state.stampText || '旅').slice(0, 1), 0, sr * 0.04);
      ctx.restore();
      return out;
    }

    if (lid === 'jcard') {
      // 3. 80s Cassette J-Card Mixtape (Matching TPS-L2 Sunset 3 Stripes)
      ctx.fillStyle = '#F3ECD8';
      ctx.fillRect(0, 0, W, H);
      const pad = Math.round(W * 0.055);
      const headH = Math.round(H * 0.16);
      const footH = Math.round(H * 0.18);

      // Header text
      ctx.fillStyle = '#191D24';
      ctx.font = `900 ${Math.round(W * 0.066)}px ${MONO}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText('AWESOME MIX', pad, Math.round(headH * 0.20));

      ctx.textAlign = 'right';
      ctx.font = `800 ${Math.round(W * 0.032)}px ${MONO}`;
      ctx.fillStyle = '#77331C';
      ctx.fillText('SIDE A · C-90', W - pad, Math.round(headH * 0.24));
      ctx.font = `700 ${Math.round(W * 0.025)}px ${MONO}`;
      ctx.fillStyle = '#4B4438';
      ctx.fillText('TYPE II · DOLBY B', W - pad, Math.round(headH * 0.46));

      // Sunset 3-color stripe bar (#B84232, #CA692A, #C79E3B)
      const stY = Math.round(headH * 0.72);
      const stH = Math.max(4, Math.round(H * 0.011));
      ctx.fillStyle = '#C79E3B'; ctx.fillRect(pad, stY, W - pad * 2, stH);
      ctx.fillStyle = '#CA692A'; ctx.fillRect(pad, stY + stH, W - pad * 2, stH);
      ctx.fillStyle = '#B84232'; ctx.fillRect(pad, stY + stH * 2, W - pad * 2, stH);

      // Photo Window
      const imgY = headH;
      const imgH = H - headH - footH;
      drawCover(ctx, gradedCanvas, pad, imgY, W - pad * 2, imgH);
      ctx.strokeStyle = '#25282F';
      ctx.lineWidth = Math.max(2, S * 0.003);
      ctx.strokeRect(pad, imgY, W - pad * 2, imgH);

      // Footer Track Index
      const fy = imgY + imgH + Math.round(footH * 0.20);
      ctx.strokeStyle = '#B5A88C';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pad, fy + Math.round(footH * 0.25));
      ctx.lineTo(W - pad, fy + Math.round(footH * 0.25));
      ctx.moveTo(pad, fy + Math.round(footH * 0.56));
      ctx.lineTo(W - pad, fy + Math.round(footH * 0.56));
      ctx.stroke();

      ctx.fillStyle = '#1B1E24';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = `800 ${Math.round(W * 0.044)}px ${SANS}`;
      ctx.fillText(`01. ${state.title || '舞鶴冬港'}`, pad, fy + Math.round(footH * 0.11));
      ctx.font = `600 ${Math.round(W * 0.032)}px ${MONO}`;
      ctx.fillStyle = '#4B4337';
      ctx.fillText(`♪ ${state.sub || 'SPOTIFY BGM MIX'}`, pad, fy + Math.round(footH * 0.41));
      ctx.font = `700 ${Math.round(W * 0.028)}px ${MONO}`;
      ctx.fillStyle = '#7A6E5A';
      ctx.fillText(`${state.dateText}   //   ${preset.tag.toUpperCase()}`, pad, fy + Math.round(footH * 0.70));
      return out;
    }

    if (lid === 'exif') {
      // 4. Minimalist EXIF Gallery White Mat
      ctx.fillStyle = '#FAFAFA';
      ctx.fillRect(0, 0, W, H);
      const pad = Math.round(S * 0.05);
      const botH = Math.round(H * 0.15);
      drawCover(ctx, gradedCanvas, pad, pad, W - pad * 2, H - pad - botH);

      const cy = H - Math.round(botH * 0.52);
      ctx.fillStyle = '#171A1F';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = `800 ${Math.round(S * 0.032)}px ${SANS}`;
      ctx.fillText(state.title || 'KANSAI WINTER', pad, cy - Math.round(S * 0.015));

      ctx.fillStyle = '#6B7280';
      ctx.font = `600 ${Math.round(S * 0.020)}px ${MONO}`;
      const filmLabel = (state.stampText && state.stampText.length > 1) ? state.stampText : preset.tag;
      ctx.fillText(`${filmLabel}  ·  ${state.dateText}`, pad, cy + Math.round(S * 0.022));

      // Right side EXIF parameters (auto-read or graceful fallback)
      const ex = state.exif;
      let spec = state.sub || '35mm  f/2.0  1/250s  ISO 400';
      if (ex && (ex.focal || ex.fNumber || ex.iso)) {
        const parts = [];
        if (ex.focal) parts.push(`${Math.round(ex.focal)}mm`);
        if (ex.fNumber) parts.push(`f/${ex.fNumber.toFixed(1)}`);
        if (ex.exposureTime) parts.push(ex.exposureTime < 1 ? `1/${Math.round(1 / ex.exposureTime)}s` : `${ex.exposureTime.toFixed(1)}s`);
        if (ex.iso) parts.push(`ISO ${ex.iso}`);
        if (parts.length) spec = parts.join('  ');
      }
      ctx.textAlign = 'right';
      ctx.fillStyle = '#252930';
      ctx.font = `700 ${Math.round(S * 0.022)}px ${MONO}`;
      ctx.fillText(spec, W - pad, cy);
      return out;
    }

    if (lid === 'shrine') {
      // 5. Traditional Goshuin Washi Paper Frame
      ctx.fillStyle = '#F7F4EC';
      ctx.fillRect(0, 0, W, H);
      const pad = Math.round(S * 0.06);
      const rightW = Math.round(W * 0.18);
      const imgW = W - pad * 2 - rightW;
      const imgH = H - pad * 2;
      drawCover(ctx, gradedCanvas, pad, pad, imgW, imgH);

      // Subtle hairline rule
      ctx.strokeStyle = '#D5CCB8';
      ctx.lineWidth = Math.max(1, S * 0.002);
      ctx.strokeRect(pad, pad, imgW, imgH);

      const colX = pad + imgW + Math.round(rightW * 0.56);
      const fsMain = Math.max(18, Math.round(rightW * 0.27));
      ctx.fillStyle = '#1E1D1B';
      ctx.font = `700 ${fsMain}px ${SERIF}`;
      fillTextVertical(ctx, state.title || '貴船神社', colX, pad + fsMain * 1.1, fsMain, 1.18);

      const fsDate = Math.max(11, Math.round(rightW * 0.14));
      ctx.fillStyle = '#6C665B';
      ctx.font = `600 ${fsDate}px ${SERIF}`;
      fillTextVertical(ctx, state.dateText.slice(0, 10), colX - Math.round(rightW * 0.30), pad + fsMain * 1.4, fsDate, 1.08);

      // Vermilion Square Hanko Seal (#C83E2B)
      const sealS = Math.round(rightW * 0.50);
      const sx = colX - sealS / 2;
      const sy = H - pad - sealS - Math.round(S * 0.02);
      ctx.strokeStyle = '#C83E2B';
      ctx.lineWidth = Math.max(2, S * 0.004);
      ctx.strokeRect(sx, sy, sealS, sealS);
      ctx.fillStyle = '#C83E2B';
      ctx.font = `900 ${Math.round(sealS * 0.66)}px ${SERIF}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText((state.stampText || '參').slice(0, 1), sx + sealS / 2, sy + sealS / 2 + sealS * 0.04);
      return out;
    }

    return out;
  }

  // ===== Histogram & Zebra Overexposure HUD =====
  function drawHudAndZebra(previewCanvas, gradedInfo) {
    if (!state.showHud) return;
    const histCanvas = $('histCanvas');
    const hctx = histCanvas.getContext('2d');
    const pctx = previewCanvas.getContext('2d', { willReadFrequently: true });
    const w = previewCanvas.width, h = previewCanvas.height;
    const data = pctx.getImageData(0, 0, w, h).data;
    const binsR = new Uint32Array(64), binsG = new Uint32Array(64), binsB = new Uint32Array(64);
    let maxBin = 1;

    // Sample every 4th pixel for ultra-fast histogram on older Android
    for (let i = 0; i < data.length; i += 16) {
      const r = data[i] >> 2, g = data[i + 1] >> 2, b = data[i + 2] >> 2;
      if (++binsR[r] > maxBin) maxBin = binsR[r];
      if (++binsG[g] > maxBin) maxBin = binsG[g];
      if (++binsB[b] > maxBin) maxBin = binsB[b];
    }

    hctx.clearRect(0, 0, 128, 44);
    const drawCh = (bins, color) => {
      hctx.fillStyle = color;
      for (let i = 0; i < 64; i++) {
        const bh = Math.round((bins[i] / maxBin) * 42);
        hctx.fillRect(i * 2, 44 - bh, 2, bh);
      }
    };
    drawCh(binsR, 'rgba(235, 80, 60, 0.55)');
    drawCh(binsG, 'rgba(80, 210, 120, 0.45)');
    drawCh(binsB, 'rgba(70, 150, 240, 0.55)');

    $('hudStats').textContent = `R-CLIP ${gradedInfo.rClipPct.toFixed(1)}% · HI ${gradedInfo.hiClipPct.toFixed(1)}%`;

    // Zebra stripe overlay on preview canvas for clipped snow or vermilion red
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (((x + y) & 7) >= 2) continue;
        const idx = (y * w + x) * 4;
        const r = data[idx], g = data[idx + 1], b = data[idx + 2];
        if (r >= 250 && g >= 250 && b >= 250) {
          data[idx] = 255; data[idx + 1] = 220; data[idx + 2] = 60;
        } else if (r >= 250 && g < 200) {
          data[idx] = 255; data[idx + 1] = 45; data[idx + 2] = 160;
        }
      }
    }
    pctx.putImageData(new ImageData(data, w, h), 0, 0);
  }

  // ===== Render Scheduling =====
  function scheduleRender() {
    if (!state.proxyCanvas) return;
    if (renderRaf) cancelAnimationFrame(renderRaf);
    renderRaf = requestAnimationFrame(() => {
      renderRaf = 0;
      const graded = gradeImageCanvas(state.proxyCanvas, true);
      const finalCanvas = composeLayout(graded.canvas);
      const pv = $('previewCanvas');
      pv.width = finalCanvas.width;
      pv.height = finalCanvas.height;
      const pctx = pv.getContext('2d', { willReadFrequently: true });
      pctx.drawImage(finalCanvas, 0, 0);
      if (state.showHud && !state.comparing) drawHudAndZebra(pv, graded);

      if (finalCanvas !== graded.canvas) { finalCanvas.width = 0; finalCanvas.height = 0; }
      graded.canvas.width = 0; graded.canvas.height = 0;
    });
  }

  // ===== High-Res Safe Export (1600px / 2048px + Memory Release) =====
  async function exportHighRes() {
    if (!state.img) return;
    const maxEdge = Number($('selExportSize').value || 1600);
    const btn = $('btnExport');
    btn.disabled = true;
    btn.textContent = '運算中';

    try {
      const scale = Math.min(1, maxEdge / Math.max(state.img.naturalWidth, state.img.naturalHeight));
      const src = document.createElement('canvas');
      src.width = Math.max(1, Math.round(state.img.naturalWidth * scale));
      src.height = Math.max(1, Math.round(state.img.naturalHeight * scale));
      src.getContext('2d', { willReadFrequently: true }).drawImage(state.img, 0, 0, src.width, src.height);

      const graded = gradeImageCanvas(src, false);
      const finalC = composeLayout(graded.canvas);
      saveLastRecipe();

      const blob = await new Promise((res) => finalC.toBlob(res, 'image/jpeg', 0.92));
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `KansaiDarkroom_${state.presetId}_${state.layoutId}_${Date.now().toString().slice(-5)}.jpg`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 4000);

      // Explicitly zero temporary canvases to protect older Android RAM
      src.width = 0; src.height = 0;
      if (finalC !== graded.canvas) { finalC.width = 0; finalC.height = 0; }
      graded.canvas.width = 0; graded.canvas.height = 0;
      showToast(`已輸出 ${maxEdge}px 完稿並記住本次配方`);
    } catch (err) {
      showToast('輸出失敗：請改選 1600px 重試');
    } finally {
      btn.disabled = false;
      btn.textContent = '存檔';
    }
  }

  // ===== Load Image into 800px Preview Proxy =====
  async function handleFileSelect(file) {
    if (!file) return;
    if (/heic|heif/i.test(file.type || file.name)) {
      showToast('舊版瀏覽器可能不支援 HEIC，建議改用 JPEG 照片');
    }
    state.file = file;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = async () => {
      URL.revokeObjectURL(url);
      state.img = img;
      const scale = Math.min(1, PREVIEW_MAX / Math.max(img.naturalWidth, img.naturalHeight));
      const pc = document.createElement('canvas');
      pc.width = Math.max(1, Math.round(img.naturalWidth * scale));
      pc.height = Math.max(1, Math.round(img.naturalHeight * scale));
      pc.getContext('2d', { willReadFrequently: true }).drawImage(img, 0, 0, pc.width, pc.height);
      if (state.proxyCanvas) { state.proxyCanvas.width = 0; state.proxyCanvas.height = 0; }
      state.proxyCanvas = pc;

      state.swatches = extractPalette(img);
      state.accentColor = state.swatches[0] || '#8C3327';
      renderSwatches();

      state.exif = await readJpegExif(file);
      if (state.exif && (state.exif.model || state.exif.focal || state.exif.iso)) {
        const info = [
          state.exif.model,
          state.exif.focal ? `${Math.round(state.exif.focal)}mm` : '',
          state.exif.fNumber ? `f/${state.exif.fNumber.toFixed(1)}` : '',
          state.exif.iso ? `ISO ${state.exif.iso}` : ''
        ].filter(Boolean).join(' · ');
        $('exifLine').textContent = `EXIF：${info}（印章欄填底片名可隱藏舊機型號）`;
      } else {
        $('exifLine').textContent = 'EXIF：無元資料，EXIF 框將自動套用底片代號與副標';
      }

      $('emptyStage').hidden = true;
      $('canvasStage').hidden = false;
      $('btnExport').disabled = false;
      $('statusSub').textContent = `原圖 ${img.naturalWidth}×${img.naturalHeight} · 預覽 ${pc.width}×${pc.height}`;
      scheduleRender();
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      showToast('無法讀取此圖檔，請確認為 JPG / PNG / WebP');
    };
    img.src = url;
  }

  // ===== Gemini Pro Prompt Builder + Two-Step Android Share Relay =====
  function buildAiPrompt() {
    const fix = AI_FIXES.find((f) => f.id === state.aiFix);
    const sty = AI_STYLES.find((s) => s.id === state.aiStyle);
    const guards = AI_GUARDS.filter((g) => state.aiGuards.has(g.id)).map((g) => g.text);
    const parts = [];
    if (fix) parts.push(`Using this photo, ${fix.text}.`);
    else parts.push('Using this photo, perform gentle optical cleanup while keeping natural photographic realism.');
    if (sty) parts.push(sty.text);
    if (guards.length) parts.push(guards.join(' '));
    const text = parts.join(' ');
    $('aiPromptOut').value = text;
    return text;
  }

  async function copyTextSafe(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {}
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (_) {}
    document.body.removeChild(ta);
    return ok;
  }

  // ===== Recipe Save / Load (localStorage < 2KB) =====
  function saveLastRecipe() {
    try {
      localStorage.setItem(RECIPE_KEY, JSON.stringify({
        presetId: state.presetId, strength: state.strength, exposure: state.exposure,
        dehaze: state.dehaze, temp: state.temp, grain: state.grain,
        dateStamp: state.dateStamp, halationMode: state.halationMode,
        layoutId: state.layoutId, ratioId: state.ratioId
      }));
    } catch (_) {}
  }

  function loadLastRecipe() {
    try {
      const raw = localStorage.getItem(RECIPE_KEY);
      if (!raw) { showToast('尚未儲存過上一張配方'); return; }
      const r = JSON.parse(raw);
      Object.assign(state, r);
      syncUiFromState();
      scheduleRender();
      showToast('已套用上一張照片的濾鏡與排版配方');
    } catch (_) {
      showToast('讀取配方失敗');
    }
  }

  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.hidden = true; }, 2600);
  }

  // ===== UI Builders & Sync =====
  function renderPresets() {
    const grid = $('presetGrid');
    grid.innerHTML = '';
    PRESETS.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'preset-card' + (state.presetId === p.id ? ' is-active' : '');
      btn.innerHTML = `<span class="preset-dot" style="background:${p.swatch}"></span><div><div class="preset-name">${p.name}</div><div class="preset-tag">${p.tag}</div></div>`;
      btn.addEventListener('click', () => {
        state.presetId = p.id;
        state.grain = p.grain;
        syncUiFromState();
        scheduleRender();
      });
      grid.appendChild(btn);
    });
  }

  function renderLayouts() {
    const strip = $('layoutStrip');
    strip.innerHTML = '';
    LAYOUTS.forEach((l) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'layout-chip' + (state.layoutId === l.id ? ' is-active' : '');
      b.textContent = l.name;
      b.addEventListener('click', () => {
        state.layoutId = l.id;
        renderLayouts();
        scheduleRender();
      });
      strip.appendChild(b);
    });
  }

  function renderRatios() {
    const wrap = $('ratioChips');
    wrap.innerHTML = '';
    RATIOS.forEach((r) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ratio-btn' + (state.ratioId === r.id ? ' is-active' : '');
      b.textContent = r.label;
      b.addEventListener('click', () => {
        state.ratioId = r.id;
        renderRatios();
        scheduleRender();
      });
      wrap.appendChild(b);
    });
  }

  function renderSwatches() {
    const wrap = $('swatchList');
    wrap.innerHTML = '';
    state.swatches.forEach((hex) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'swatch' + (state.accentColor === hex ? ' is-active' : '');
      b.style.background = hex;
      b.title = hex;
      b.addEventListener('click', () => {
        state.accentColor = hex;
        renderSwatches();
        scheduleRender();
      });
      wrap.appendChild(b);
    });
  }

  function renderAiChips() {
    const fill = (id, list, isSelected, onPick) => {
      const el = $(id);
      el.innerHTML = '';
      list.forEach((item) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ai-chip' + (isSelected(item) ? ' is-active' : '');
        b.textContent = item.label;
        b.addEventListener('click', () => { onPick(item); renderAiChips(); buildAiPrompt(); });
        el.appendChild(b);
      });
    };
    fill('aiFixChips', AI_FIXES, (x) => state.aiFix === x.id, (x) => { state.aiFix = state.aiFix === x.id ? '' : x.id; });
    fill('aiStyleChips', AI_STYLES, (x) => state.aiStyle === x.id, (x) => { state.aiStyle = x.id; });
    fill('aiGuardChips', AI_GUARDS, (x) => state.aiGuards.has(x.id), (x) => {
      if (state.aiGuards.has(x.id)) state.aiGuards.delete(x.id);
      else state.aiGuards.add(x.id);
    });
  }

  function syncUiFromState() {
    $('rngStrength').value = state.strength;
    $('valStrength').textContent = `${state.strength}%`;
    $('rngExposure').value = state.exposure;
    $('valExposure').textContent = (state.exposure / 10).toFixed(1);
    $('rngDehaze').value = state.dehaze;
    $('valDehaze').textContent = String(state.dehaze);
    $('rngTemp').value = state.temp;
    $('valTemp').textContent = String(state.temp);
    $('rngGrain').value = state.grain;
    $('valGrain').textContent = String(state.grain);

    $('btnDateStamp').textContent = `復古日期章：${state.dateStamp ? '開' : '關'}`;
    $('btnDateStamp').classList.toggle('is-on', state.dateStamp);
    const halMap = { auto: '自動', on: '強制開', off: '關閉' };
    $('btnHalation').textContent = `夜間紅暈：${halMap[state.halationMode]}`;
    $('btnHalation').classList.toggle('is-on', state.halationMode === 'on');

    renderPresets();
    renderLayouts();
    renderRatios();
    renderSwatches();
  }

  // ===== Event Wiring =====
  $('fileInput').addEventListener('change', (e) => handleFileSelect(e.target.files && e.target.files[0]));
  $('btnExport').addEventListener('click', exportHighRes);

  $('btnZebra').addEventListener('click', () => {
    state.showHud = !state.showHud;
    $('btnZebra').classList.toggle('is-on', state.showHud);
    $('hudOverlay').hidden = !state.showHud;
    scheduleRender();
  });

  // Long-press viewfinder for instant Before/After
  const pv = $('previewCanvas');
  const startCmp = (e) => { if (!state.proxyCanvas) return; e.preventDefault(); state.comparing = true; $('comparePill').hidden = false; scheduleRender(); };
  const endCmp = () => { if (!state.comparing) return; state.comparing = false; $('comparePill').hidden = true; scheduleRender(); };
  pv.addEventListener('pointerdown', startCmp);
  window.addEventListener('pointerup', endCmp);
  window.addEventListener('pointercancel', endCmp);

  // Sliders
  $('rngStrength').addEventListener('input', (e) => { state.strength = Number(e.target.value); $('valStrength').textContent = `${state.strength}%`; scheduleRender(); });
  $('rngExposure').addEventListener('input', (e) => { state.exposure = Number(e.target.value); $('valExposure').textContent = (state.exposure / 10).toFixed(1); scheduleRender(); });
  $('rngDehaze').addEventListener('input', (e) => { state.dehaze = Number(e.target.value); $('valDehaze').textContent = String(state.dehaze); scheduleRender(); });
  $('rngTemp').addEventListener('input', (e) => { state.temp = Number(e.target.value); $('valTemp').textContent = String(state.temp); scheduleRender(); });
  $('rngGrain').addEventListener('input', (e) => { state.grain = Number(e.target.value); $('valGrain').textContent = String(state.grain); scheduleRender(); });

  $('btnDeBlue').addEventListener('click', () => {
    state.temp = Math.min(35, state.temp + 10);
    state.exposure = Math.min(15, state.exposure + 4);
    syncUiFromState();
    scheduleRender();
    showToast('已修正雪地藍偏並微提曝光');
  });

  $('btnDateStamp').addEventListener('click', () => {
    state.dateStamp = !state.dateStamp;
    syncUiFromState();
    scheduleRender();
  });

  $('btnHalation').addEventListener('click', () => {
    const order = ['auto', 'on', 'off'];
    state.halationMode = order[(order.indexOf(state.halationMode) + 1) % 3];
    syncUiFromState();
    scheduleRender();
  });

  $('btnApplyLast').addEventListener('click', loadLastRecipe);
  $('btnResetAll').addEventListener('click', () => {
    state.strength = 85; state.exposure = 0; state.dehaze = 0; state.temp = 0;
    state.grain = getActivePreset().grain; state.dateStamp = false; state.halationMode = 'auto';
    state.layoutId = 'none'; state.ratioId = 'orig';
    syncUiFromState();
    scheduleRender();
    showToast('已重設微調與排版');
  });

  // Layout inputs
  $('inpTitle').addEventListener('input', (e) => { state.title = e.target.value; scheduleRender(); });
  $('inpSub').addEventListener('input', (e) => { state.sub = e.target.value; scheduleRender(); });
  $('inpDate').addEventListener('input', (e) => { state.dateText = e.target.value; scheduleRender(); });
  $('inpStamp').addEventListener('input', (e) => { state.stampText = e.target.value; scheduleRender(); });

  // Tabs
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const target = btn.dataset.tab;
      ['filter', 'tune', 'layout', 'ai'].forEach((id) => {
        $(`panel-${id}`).hidden = (id !== target);
      });
    });
  });

  // AI Relay Buttons
  $('btnCopyPrompt').addEventListener('click', async () => {
    const ok = await copyTextSafe(buildAiPrompt());
    showToast(ok ? '防變形提示詞已複製！直接貼給 Gemini App 即可' : '複製失敗，請手動選取文字框');
  });

  $('btnShareGemini').addEventListener('click', async () => {
    const prompt = buildAiPrompt();
    await copyTextSafe(prompt);
    if (!state.file) {
      showToast('提示詞已複製（尚未選取照片，請先選圖再分享）');
      return;
    }
    if (navigator.canShare && navigator.canShare({ files: [state.file] })) {
      showToast('提示詞已複製，即將開啟分享面板選取 Gemini…');
      try {
        await navigator.share({ files: [state.file], title: 'Kansai Darkroom', text: prompt });
      } catch (_) {}
    } else {
      showToast('提示詞已複製！請開啟 Gemini App 貼上並附上原圖');
    }
  });

  // Register Service Worker when served over HTTPS (GitHub Pages)
  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // Init
  syncUiFromState();
  renderAiChips();
  buildAiPrompt();
})();
