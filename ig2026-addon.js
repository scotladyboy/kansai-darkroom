// 旅拍輕暗房 v5.5 - 2026 IG 完整擴充外掛（零侵入原 49 捲 app.js，零 .innerHTML）
// 整合：8 款 2026 IG 主流濾鏡（含 CineStill 800T 真實紅橙光暈）× 萊卡白底 EXIF 框 & 135 齒孔底片黑框 × 3:4 安全線與無縫 2/3 格輪播切片
(() => {
  'use strict';

  const IG_PRESETS = [
    {
      id: 'cream', code: 'CREAM', name: '奶油日常', sub: '台韓暖白低對比柔光', accent: '#E5C69B',
      r: 1.04, g: 1.02, b: 0.94, contrast: 0.92, sat: 0.88, lift: 14,
      shTint: [10, 6, 0], hiTint: [12, 8, -4], halation: false, defBloom: 28, defGrain: 10
    },
    {
      id: 'berry', code: 'BERRY', name: '韓系清透', sub: '高亮低飽・白砂與咖啡廳', accent: '#9AD2E0',
      r: 0.98, g: 1.02, b: 1.05, contrast: 0.94, sat: 0.84, lift: 18,
      shTint: [-2, 4, 12], hiTint: [4, 4, 8], halation: false, defBloom: 22, defGrain: 8
    },
    {
      id: 'ccd2000', code: 'CCD 00s', name: '2000s 復古 CCD', sub: '暖金亮部＋微青暗部直閃', accent: '#D8B458',
      r: 1.03, g: 1.05, b: 0.97, contrast: 1.08, sat: 0.96, lift: 8,
      shTint: [-6, 8, 10], hiTint: [14, 10, -8], halation: false, defBloom: 36, defGrain: 30
    },
    {
      id: 'cpm35', code: 'CPM 35', name: 'Dazz 懷舊', sub: '溫潤洋紅微暖・街拍萬用', accent: '#D8828E',
      r: 1.06, g: 1.00, b: 0.95, contrast: 1.03, sat: 0.92, lift: 12,
      shTint: [8, 2, 10], hiTint: [10, 6, -6], halation: false, defBloom: 24, defGrain: 26
    },
    {
      id: 'classicneg', code: 'C-NEG', name: '富士 Classic Neg', sub: '青綠陰影×朱紅・貴船東寺', accent: '#2D8A68',
      r: 1.07, g: 1.01, b: 0.96, contrast: 1.15, sat: 0.90, lift: 6,
      shTint: [-10, 8, 10], hiTint: [12, 2, -6], halation: false, defBloom: 14, defGrain: 24
    },
    {
      id: 'cinestill', code: '800T', name: 'CineStill 800T', sub: '藍調冷影＋紅橙光暈夜拍', accent: '#E25B36',
      r: 0.94, g: 1.02, b: 1.12, contrast: 1.12, sat: 0.95, lift: 10,
      shTint: [-12, 8, 20], hiTint: [16, 4, -8], halation: true, defBloom: 58, defGrain: 28
    },
    {
      id: 'portracold', code: 'PORTRA', name: '冬日港町 Cold', sub: '低飽冷灰藍・舞鶴伊根舟屋', accent: '#5D8AA8',
      r: 0.96, g: 1.00, b: 1.07, contrast: 0.98, sat: 0.80, lift: 12,
      shTint: [-6, 4, 16], hiTint: [8, 4, -2], halation: false, defBloom: 20, defGrain: 22
    },
    {
      id: 'noir', code: 'NOIR', name: '暗黑電影', sub: '高反差藍紫深影・雨夜建築', accent: '#64748B',
      r: 0.96, g: 0.97, b: 1.04, contrast: 1.24, sat: 0.52, lift: 2,
      shTint: [-4, -2, 14], hiTint: [6, 4, 0], halation: false, defBloom: 12, defGrain: 32
    }
  ];

  // DOM References
  const fileInput = document.getElementById('fileInput');
  const previewCanvas = document.getElementById('previewCanvas');
  const overlayCanvas = document.getElementById('igOverlayCanvas');
  const overlayCtx = overlayCanvas ? overlayCanvas.getContext('2d', { willReadFrequently: true }) : null;
  const safeOverlay = document.getElementById('igSafeOverlay');
  const activeCodeEl = document.getElementById('activeFilmCode');
  const activeSubEl = document.getElementById('activeFilmSub');
  const toastEl = document.getElementById('toast');

  const igCatBtn = document.getElementById('ig2026CatBtn');
  const origFilmArea = document.getElementById('origFilmArea');
  const igFilmDeck = document.getElementById('igFilmDeck');
  const igPresetGrid = document.getElementById('igPresetGrid');

  const igFrameEditor = document.getElementById('igFrameEditor');
  const origFrameSubWrap = document.getElementById('origFrameSubWrap');
  const igFrameTitle = document.getElementById('igFrameTitle');
  const igLocInput = document.getElementById('igLocInput');
  const igExifInput = document.getElementById('igExifInput');
  const igBgmInput = document.getElementById('igBgmInput');

  const slStrength = document.getElementById('igStrength');
  const slBloom = document.getElementById('igBloom');
  const slGrain = document.getElementById('igGrain');
  const slTemp = document.getElementById('igTemp');

  const state = {
    rawImg: null,
    rawUrl: '',
    igPresetId: null,     // null = 使用原本 app.js 的 49 捲底片；有值 = 使用 8 款 IG 2026 濾鏡
    igFrame: 'none',      // 'none' | 'exif' | 'film135'
    igRatio: '4:5',       // '4:5' | '3:4' | 'orig'
    guideMode: 'off',     // 'off' | 'safe34' | 'pano2' | 'pano3'
    strength: 80,
    bloom: 24,
    grain: 20,
    temp: 0,
    compareRaw: false,
    internalFrameReset: false
  };

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.add('hidden'), 2400);
  }

  function isAddonCanvasActive() {
    return Boolean(state.igPresetId || state.igFrame !== 'none');
  }

  function getActivePreset() {
    return state.igPresetId ? (IG_PRESETS.find((p) => p.id === state.igPresetId) || null) : null;
  }

  // ===== Capture Raw Full-Res Image on Upload (Zero Double-Stacking with app.js) =====
  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      if (state.rawUrl) {
        try { URL.revokeObjectURL(state.rawUrl); } catch (_) {}
      }
      const url = URL.createObjectURL(f);
      state.rawUrl = url;
      const img = new Image();
      img.onload = () => {
        state.rawImg = img;
        if (isAddonCanvasActive()) schedulePreviewRender();
      };
      img.src = url;
    });
  }

  // ===== Build 8 IG 2026 Film Cards =====
  if (igPresetGrid) {
    IG_PRESETS.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ig-preset-card';
      btn.dataset.igpid = p.id;
      btn.style.borderTopColor = p.accent;

      const c = document.createElement('span'); c.className = 'ig-pc-code'; c.textContent = p.code;
      const n = document.createElement('span'); n.className = 'ig-pc-name'; n.textContent = p.name;
      const s = document.createElement('span'); s.className = 'ig-pc-sub'; s.textContent = p.sub;
      btn.append(c, n, s);

      btn.addEventListener('click', () => {
        state.igPresetId = p.id;
        state.bloom = p.defBloom;
        state.grain = p.defGrain;
        if (slBloom) { slBloom.value = String(p.defBloom); document.getElementById('igBloomVal').textContent = `${p.defBloom}%`; }
        if (slGrain) { slGrain.value = String(p.defGrain); document.getElementById('igGrainVal').textContent = `${p.defGrain}%`; }
        syncPresetCardHighlight();
        updateHeaderReadout();
        schedulePreviewRender();
      });
      igPresetGrid.appendChild(btn);
    });
  }

  function syncPresetCardHighlight() {
    if (!igPresetGrid) return;
    igPresetGrid.querySelectorAll('.ig-preset-card').forEach((c) => {
      c.classList.toggle('active', c.dataset.igpid === state.igPresetId);
    });
  }

  function updateHeaderReadout() {
    const p = getActivePreset();
    if (p && activeCodeEl && activeSubEl) {
      activeCodeEl.textContent = `IG ${p.code}`;
      activeSubEl.textContent = p.name;
    }
  }

  // ===== Category Pill Integration (IG 2026 <-> Original 49 Films) =====
  const origCatBtns = Array.from(document.querySelectorAll('.cat-pill[data-cat]'));
  if (igCatBtn) {
    igCatBtn.addEventListener('click', () => {
      origCatBtns.forEach((b) => b.classList.remove('active'));
      igCatBtn.classList.add('active');
      if (origFilmArea) origFilmArea.classList.add('hidden');
      if (igFilmDeck) igFilmDeck.classList.remove('hidden');
      if (!state.igPresetId) {
        state.igPresetId = 'classicneg';
        const p = getActivePreset();
        if (p) {
          state.bloom = p.defBloom; state.grain = p.defGrain;
          if (slBloom) { slBloom.value = String(p.defBloom); document.getElementById('igBloomVal').textContent = `${p.defBloom}%`; }
          if (slGrain) { slGrain.value = String(p.defGrain); document.getElementById('igGrainVal').textContent = `${p.defGrain}%`; }
        }
      }
      syncPresetCardHighlight();
      updateHeaderReadout();
      schedulePreviewRender();
    });
  }

  origCatBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (igCatBtn) igCatBtn.classList.remove('active');
      if (igFilmDeck) igFilmDeck.classList.add('hidden');
      if (origFilmArea) origFilmArea.classList.remove('hidden');
      state.igPresetId = null;
      syncPresetCardHighlight();
      // 稍待 app.js 重繪回原 49 捲底片，若使用者同時開著萊卡/135相框則套用到該底片上
      setTimeout(schedulePreviewRender, 80);
    });
  });

  // ===== Frame Selector Integration (萊卡 EXIF 框 & 135 齒孔黑框 <-> Original 11 Frames) =====
  const igFrameBtns = Array.from(document.querySelectorAll('.ig-frame-opt[data-igframe]'));
  const origFrameBtns = Array.from(document.querySelectorAll('.frame-opt[data-frame]'));

  function setIgFrameMode(mode) {
    state.igFrame = mode;
    igFrameBtns.forEach((b) => b.classList.toggle('active', b.dataset.igframe === mode));
    if (mode !== 'none') {
      // 先讓 app.js 切回純圖無框，避免相框疊相框
      const noneBtn = document.querySelector('.frame-opt[data-frame="none"]');
      if (noneBtn && !noneBtn.classList.contains('active')) {
        state.internalFrameReset = true;
        noneBtn.click();
        state.internalFrameReset = false;
      }
      origFrameBtns.forEach((b) => b.classList.remove('active'));
      if (igFrameEditor) igFrameEditor.classList.remove('hidden');
      if (origFrameSubWrap) origFrameSubWrap.classList.add('hidden');
      if (igFrameTitle) {
        igFrameTitle.textContent = mode === 'exif'
          ? '萊卡白底 EXIF 框（支援 49+8 全濾鏡）'
          : '135 齒孔底片黑框＋橘紅日期印';
      }
      setTimeout(schedulePreviewRender, 60);
    } else {
      if (igFrameEditor) igFrameEditor.classList.add('hidden');
      if (origFrameSubWrap) origFrameSubWrap.classList.remove('hidden');
      schedulePreviewRender();
    }
  }

  igFrameBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setIgFrameMode(btn.dataset.igframe || 'exif');
    });
  });

  origFrameBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (state.internalFrameReset) return;
      if (state.igFrame !== 'none') {
        state.igFrame = 'none';
        igFrameBtns.forEach((b) => b.classList.remove('active'));
        if (igFrameEditor) igFrameEditor.classList.add('hidden');
        if (origFrameSubWrap) origFrameSubWrap.classList.remove('hidden');
        schedulePreviewRender();
      }
    });
  });

  const frameResetBtn = document.getElementById('frameQuickResetBtn');
  if (frameResetBtn) {
    frameResetBtn.addEventListener('click', () => setIgFrameMode('none'));
  }

  // Ratio buttons inside IG Frame Editor
  document.querySelectorAll('[data-igratio]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.igRatio = btn.getAttribute('data-igratio') || '4:5';
      document.querySelectorAll('[data-igratio]').forEach((x) => x.classList.toggle('active', x === btn));
      schedulePreviewRender();
    });
  });

  // ===== Sliders & Text Inputs =====
  function bindSlider(el, valId, key, suffix) {
    if (!el) return;
    const vEl = document.getElementById(valId);
    el.addEventListener('input', () => {
      state[key] = Number(el.value);
      if (vEl) vEl.textContent = `${state[key]}${suffix}`;
      schedulePreviewRender();
    });
  }
  bindSlider(slStrength, 'igStrengthVal', 'strength', '%');
  bindSlider(slBloom, 'igBloomVal', 'bloom', '%');
  bindSlider(slGrain, 'igGrainVal', 'grain', '%');
  bindSlider(slTemp, 'igTempVal', 'temp', '');

  [igLocInput, igExifInput, igBgmInput].forEach((inp) => {
    if (inp) inp.addEventListener('input', schedulePreviewRender);
  });

  // 當僅開著 IG 相框而使用原 49 捲底片時，追蹤暗房/底片操作以即時同步重繪外框
  const deck = document.querySelector('.control-deck');
  if (deck) {
    const syncIfFramingOrig = () => {
      if (!state.igPresetId && state.igFrame !== 'none') {
        setTimeout(schedulePreviewRender, 120);
      }
    };
    deck.addEventListener('click', syncIfFramingOrig);
    deck.addEventListener('change', syncIfFramingOrig);
    deck.addEventListener('pointerup', syncIfFramingOrig);
  }

  // ===== Hold-to-Compare Original Support =====
  const holdBtn = document.getElementById('holdCompareBtn');
  if (holdBtn) {
    const startCmp = () => {
      if (!isAddonCanvasActive()) return;
      state.compareRaw = true;
      schedulePreviewRender();
    };
    const endCmp = () => {
      if (!state.compareRaw) return;
      state.compareRaw = false;
      schedulePreviewRender();
    };
    holdBtn.addEventListener('mousedown', startCmp);
    holdBtn.addEventListener('mouseup', endCmp);
    holdBtn.addEventListener('mouseleave', endCmp);
    holdBtn.addEventListener('touchstart', startCmp, { passive: true });
    holdBtn.addEventListener('touchend', endCmp);
    holdBtn.addEventListener('touchcancel', endCmp);
  }

  // ===== 2026 IG 3:4 Safe Guide & Carousel Cut Lines =====
  const guideBtns = Array.from(document.querySelectorAll('[data-igguide]'));
  function renderSafeOverlay(mode) {
    state.guideMode = mode || 'off';
    if (!safeOverlay) return;
    safeOverlay.textContent = '';
    if (state.guideMode === 'off') {
      safeOverlay.classList.add('hidden');
      return;
    }
    safeOverlay.classList.remove('hidden');

    if (state.guideMode === 'safe34') {
      const mL = document.createElement('div'); mL.className = 'ig-safe-mask-l';
      const mR = document.createElement('div'); mR.className = 'ig-safe-mask-r';
      const b = document.createElement('div'); b.className = 'ig-safe-badge';
      b.textContent = 'IG 3:4 個人頁安全區（紅邊於 4:5 首頁會裁切）';
      safeOverlay.append(mL, mR, b);
    } else if (state.guideMode === 'pano2' || state.guideMode === 'pano3') {
      const slides = state.guideMode === 'pano3' ? 3 : 2;
      for (let i = 1; i < slides; i++) {
        const ln = document.createElement('div');
        ln.className = 'ig-cut-line';
        ln.style.left = `${(i / slides) * 100}%`;
        safeOverlay.appendChild(ln);
      }
      const b = document.createElement('div'); b.className = 'ig-safe-badge';
      b.textContent = `IG 無縫 ${slides} 格輪播切線預覽`;
      safeOverlay.appendChild(b);
    }
  }
  guideBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-igguide') || 'off';
      guideBtns.forEach((x) => x.classList.toggle('active', x === btn));
      renderSafeOverlay(mode);
    });
  });

  // ===== Core Pixel Grading + Real CineStill Halation Engine =====
  function applyIgColorGrade(targetCanvas, preset) {
    const w = targetCanvas.width, h = targetCanvas.height;
    const c = targetCanvas.getContext('2d', { willReadFrequently: true });
    const imgData = c.getImageData(0, 0, w, h);
    const d = imgData.data;

    const k = state.strength / 100;
    const tShift = state.temp * 0.9;
    const grainAmt = (state.grain / 100) * 26;

    for (let i = 0; i < d.length; i += 4) {
      const r0 = d[i], g0 = d[i + 1], b0 = d[i + 2];
      let r = r0 * preset.r + tShift;
      let g = g0 * preset.g;
      let b = b0 * preset.b - tShift * 0.85;

      r = (r - 128) * preset.contrast + 128 + preset.lift;
      g = (g - 128) * preset.contrast + 128 + preset.lift;
      b = (b - 128) * preset.contrast + 128 + preset.lift;

      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      r = lum + (r - lum) * preset.sat;
      g = lum + (g - lum) * preset.sat;
      b = lum + (b - lum) * preset.sat;

      const lumNorm = Math.max(0, Math.min(1, lum / 255));
      const shW = (1 - lumNorm) * (1 - lumNorm);
      const hiW = lumNorm * lumNorm;
      r += preset.shTint[0] * shW + preset.hiTint[0] * hiW;
      g += preset.shTint[1] * shW + preset.hiTint[1] * hiW;
      b += preset.shTint[2] * shW + preset.hiTint[2] * hiW;

      let rf = r0 + (r - r0) * k;
      let gf = g0 + (g - g0) * k;
      let bf = b0 + (b - b0) * k;

      if (grainAmt > 0.5) {
        const n = (Math.random() - 0.5) * grainAmt;
        rf += n; gf += n; bf += n;
      }

      d[i] = rf < 0 ? 0 : (rf > 255 ? 255 : rf);
      d[i + 1] = gf < 0 ? 0 : (gf > 255 ? 255 : gf);
      d[i + 2] = bf < 0 ? 0 : (bf > 255 ? 255 : bf);
    }
    c.putImageData(imgData, 0, 0);

    // 1/6 Downsampled Bloom / CineStill 800T Red-Orange Halation (Low-RAM Safe)
    if (state.bloom > 2) {
      const bw = Math.max(48, Math.round(w / 6));
      const bh = Math.max(48, Math.round(h / 6));
      const tmp = document.createElement('canvas');
      tmp.width = bw; tmp.height = bh;
      const tc = tmp.getContext('2d');
      tc.drawImage(targetCanvas, 0, 0, bw, bh);
      const td = tc.getImageData(0, 0, bw, bh);
      const px = td.data;
      for (let i = 0; i < px.length; i += 4) {
        const l = 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2];
        if (l < 185) {
          px[i] = 0; px[i + 1] = 0; px[i + 2] = 0;
        } else if (preset.halation) {
          px[i] = Math.min(255, px[i] * 1.28);
          px[i + 1] = px[i + 1] * 0.40;
          px[i + 2] = px[i + 2] * 0.16;
        }
      }
      tc.putImageData(td, 0, 0);

      c.save();
      c.globalCompositeOperation = 'screen';
      c.globalAlpha = (state.bloom / 100) * (preset.halation ? 0.58 : 0.35);
      c.filter = 'blur(11px)';
      c.drawImage(tmp, 0, 0, w, h);
      c.restore();
      tmp.width = 0; tmp.height = 0;
    }
  }

  function drawCover(src, dstCtx, dx, dy, dw, dh) {
    const sw = src.naturalWidth || src.width;
    const sh = src.naturalHeight || src.height;
    if (!sw || !sh) return;
    const srcRatio = sw / sh;
    const dstRatio = dw / dh;
    let sx = 0, sy = 0, cw = sw, ch = sh;
    if (srcRatio > dstRatio) {
      cw = Math.round(sh * dstRatio);
      sx = Math.round((sw - cw) / 2);
    } else {
      ch = Math.round(sw / dstRatio);
      sy = Math.round((sh - ch) / 2);
    }
    dstCtx.imageSmoothingEnabled = true;
    dstCtx.imageSmoothingQuality = 'high';
    dstCtx.drawImage(src, sx, sy, cw, ch, dx, dy, dw, dh);
  }

  // ===== Unified Renderer (Supports Preview & Full-Res Export for 4:5 / 3:4 / Orig / Pano 2 & 3) =====
  function renderComposite({ ratio, maxEdge, skipFrame }) {
    const preset = getActivePreset();
    // 使用 IG 2026 濾鏡時取乾淨原圖；使用原 49 捲底片時取 app.js 已調好的 previewCanvas
    const source = preset ? (state.rawImg || previewCanvas) : previewCanvas;
    const srcW = source ? (source.naturalWidth || source.width) : 0;
    const srcH = source ? (source.naturalHeight || source.height) : 0;
    if (!srcW || !srcH) return null;

    let w, h, slides = 1;
    const effRatio = ratio || (state.igFrame !== 'none' ? state.igRatio : 'orig');
    if (effRatio === '4:5') { w = 1080; h = 1350; }
    else if (effRatio === '3:4') { w = 1080; h = 1440; }
    else if (effRatio === 'pano2') { w = 2160; h = 1350; slides = 2; }
    else if (effRatio === 'pano3') { w = 3240; h = 1350; slides = 3; }
    else {
      const cap = maxEdge || 1600;
      const sc = Math.min(1, cap / Math.max(srcW, srcH));
      w = Math.max(1, Math.round(srcW * sc));
      h = Math.max(1, Math.round(srcH * sc));
    }

    if (maxEdge && Math.max(w, h) > maxEdge) {
      const sc = maxEdge / Math.max(w, h);
      w = Math.max(1, Math.round(w * sc));
      h = Math.max(1, Math.round(h * sc));
    }

    const out = document.createElement('canvas');
    out.width = w; out.height = h;
    const oc = out.getContext('2d', { willReadFrequently: true });

    const activeFrame = (skipFrame || slides > 1) ? 'none' : state.igFrame;
    const padSide = activeFrame === 'exif' ? Math.round(w * 0.045) : (activeFrame === 'film135' ? Math.round(w * 0.03) : 0);
    const padTop = activeFrame === 'exif' ? Math.round(h * 0.04) : (activeFrame === 'film135' ? Math.round(h * 0.075) : 0);
    const padBot = activeFrame === 'exif' ? Math.round(h * 0.13) : (activeFrame === 'film135' ? Math.round(h * 0.075) : 0);

    if (activeFrame === 'exif') {
      oc.fillStyle = '#F6F4EE';
      oc.fillRect(0, 0, w, h);
    } else if (activeFrame === 'film135') {
      oc.fillStyle = '#111214';
      oc.fillRect(0, 0, w, h);
    }

    const innerW = Math.max(1, w - padSide * 2);
    const innerH = Math.max(1, h - padTop - padBot);

    const photoCv = document.createElement('canvas');
    photoCv.width = innerW; photoCv.height = innerH;
    const pc = photoCv.getContext('2d', { willReadFrequently: true });
    drawCover(state.compareRaw && state.rawImg ? state.rawImg : source, pc, 0, 0, innerW, innerH);

    if (preset && !state.compareRaw) {
      applyIgColorGrade(photoCv, preset);
    }
    oc.drawImage(photoCv, padSide, padTop);
    photoCv.width = 0; photoCv.height = 0;

    // 繪製質感相框（萊卡白底 EXIF 框 / 135 齒孔底片黑框）
    const locTxt = (igLocInput && igLocInput.value ? igLocInput.value.trim() : '');
    const exifTxt = (igExifInput && igExifInput.value ? igExifInput.value.trim() : '');
    const bgmTxt = (igBgmInput && igBgmInput.value ? igBgmInput.value.trim() : '');

    if (activeFrame === 'exif') {
      oc.fillStyle = '#1C1E22';
      oc.font = `700 ${Math.max(10, Math.round(h * 0.022))}px "Noto Sans TC", sans-serif`;
      oc.textBaseline = 'middle';
      const y1 = h - padBot * 0.62;
      const y2 = h - padBot * 0.28;
      oc.textAlign = 'left';
      oc.fillText(locTxt || 'KYOTO · JAPAN', padSide, y1);
      oc.fillStyle = '#6D7178';
      oc.font = `500 ${Math.max(9, Math.round(h * 0.0165))}px monospace`;
      oc.fillText(exifTxt, padSide, y2);
      if (bgmTxt) {
        oc.textAlign = 'right';
        oc.fillStyle = '#B84A27';
        oc.font = `600 ${Math.max(9, Math.round(h * 0.017))}px "Noto Sans TC", sans-serif`;
        oc.fillText(bgmTxt, w - padSide, y1);
      }
      oc.fillStyle = '#D63E1C';
      oc.beginPath();
      oc.arc(w - padSide - Math.max(3, Math.round(w * 0.005)), y2, Math.max(2.5, Math.round(h * 0.0036)), 0, Math.PI * 2);
      oc.fill();
    } else if (activeFrame === 'film135') {
      oc.fillStyle = '#E8E5DC';
      const holeW = Math.max(8, Math.round(h * 0.022));
      const holeH = Math.max(11, Math.round(h * 0.032));
      const step = Math.round(holeW * 2.1);
      for (let x = padSide; x < w - padSide - holeW; x += step) {
        oc.fillRect(x, Math.round(padTop * 0.28), holeW, holeH);
        oc.fillRect(x, Math.round(h - padBot * 0.72), holeW, holeH);
      }
      oc.fillStyle = '#D99A4E';
      oc.font = `700 ${Math.max(9, Math.round(h * 0.015))}px monospace`;
      oc.textBaseline = 'middle';
      oc.textAlign = 'left';
      const filmLabel = preset ? preset.code : ((activeCodeEl && activeCodeEl.textContent) || 'KODAK 400');
      oc.fillText(`${filmLabel} · ${locTxt || 'KANSAI'}`, padSide, Math.round(padTop * 0.88));
      if (bgmTxt) {
        oc.textAlign = 'right';
        oc.fillText(bgmTxt, w - padSide, Math.round(h - padBot * 0.14));
      }
      oc.fillStyle = 'rgba(255, 118, 42, 0.88)';
      oc.font = `700 ${Math.max(11, Math.round(innerH * 0.028))}px monospace`;
      oc.textAlign = 'right';
      const stamp = (exifTxt.match(/\d{2,4}[./-]\d{2}[./-]\d{2}/) || ["'27 01 15"])[0];
      oc.fillText(stamp, padSide + innerW - Math.round(innerW * 0.025), padTop + innerH - Math.round(innerH * 0.025));
    }

    return { canvas: out, slides };
  }

  let rafPending = false;
  function schedulePreviewRender() {
    if (!overlayCanvas || !previewCanvas) return;
    if (!isAddonCanvasActive()) {
      overlayCanvas.classList.add('hidden');
      previewCanvas.classList.remove('ig-underlay-hidden');
      return;
    }
    if (!state.rawImg && previewCanvas.width < 10) return;
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      rafPending = false;
      const res = renderComposite({ maxEdge: 780, skipFrame: false });
      if (!res) return;
      overlayCanvas.width = res.canvas.width;
      overlayCanvas.height = res.canvas.height;
      overlayCtx.drawImage(res.canvas, 0, 0);
      res.canvas.width = 0; res.canvas.height = 0;
      previewCanvas.classList.add('ig-underlay-hidden');
      overlayCanvas.classList.remove('hidden');
    });
  }

  // ===== Export Helpers =====
  function downloadCanvasJpg(cv, filename) {
    const url = cv.toDataURL('image/jpeg', 0.94);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    cv.width = 0; cv.height = 0;
  }

  function getExportTag() {
    const p = getActivePreset();
    if (p) return `IG_${p.id}`;
    return (activeCodeEl && activeCodeEl.textContent ? activeCodeEl.textContent.trim().replace(/\s+/g, '_') : 'DARKROOM');
  }

  function exportSingle(ratioOverride) {
    const res = renderComposite({ ratio: ratioOverride, maxEdge: 1600, skipFrame: false });
    if (!res) { showToast('請先裝入相片再輸出'); return; }
    const suffix = ratioOverride ? ratioOverride.replace(':', 'x') : (state.igFrame !== 'none' ? state.igRatio.replace(':', 'x') : 'orig');
    downloadCanvasJpg(res.canvas, `quicksnap_${getExportTag()}_${suffix}.jpg`);
    showToast(`已輸出高畫質成品（${suffix}）`);
  }

  function exportCarousel(slides) {
    const res = renderComposite({ ratio: slides === 3 ? 'pano3' : 'pano2', maxEdge: 0, skipFrame: true });
    if (!res) { showToast('請先裝入相片再切片輸出'); return; }
    const master = res.canvas;
    const tag = getExportTag();
    for (let i = 0; i < slides; i++) {
      setTimeout(() => {
        const sl = document.createElement('canvas');
        sl.width = 1080; sl.height = 1350;
        sl.getContext('2d').drawImage(master, i * 1080, 0, 1080, 1350, 0, 0, 1080, 1350);
        downloadCanvasJpg(sl, `quicksnap_${tag}_ig_slide${i + 1}of${slides}.jpg`);
        if (i === slides - 1) { master.width = 0; master.height = 0; }
      }, i * 320);
    }
    showToast(`已開始下載 IG 無縫 ${slides} 格輪播（每格 1080×1350）`);
  }

  // 當 IG 濾鏡或 IG 質感相框啟用時，攔截原本「直接下載 JPG」鈕，確保印出的是目前畫面而非底層未套濾鏡圖
  const directDlBtn = document.getElementById('directDownloadBtn');
  if (directDlBtn) {
    directDlBtn.addEventListener('click', (e) => {
      if (!isAddonCanvasActive()) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      exportSingle(state.igFrame !== 'none' ? state.igRatio : 'orig');
    }, true);
  }

  const bindClick = (id, fn) => { const b = document.getElementById(id); if (b) b.addEventListener('click', fn); };
  bindClick('igExport45Btn', () => exportSingle('4:5'));
  bindClick('igExport34Btn', () => exportSingle('3:4'));
  bindClick('igExportPano2Btn', () => exportCarousel(2));
  bindClick('igExportPano3Btn', () => exportCarousel(3));
})();
