// 旅拍輕暗房 v5.6 - 2026 IG 所見即所得完整擴充（零衝突、零 .innerHTML、Capture-Phase 安全接軌）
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

  // DOM
  const previewCanvas = document.getElementById('previewCanvas');
  const overlayCanvas = document.getElementById('igOverlayCanvas');
  const overlayCtx = overlayCanvas ? overlayCanvas.getContext('2d', { willReadFrequently: true }) : null;
  const safeOverlay = document.getElementById('igSafeOverlay');
  const activeCodeEl = document.getElementById('activeFilmCode');
  const activeSubEl = document.getElementById('activeFilmSub');
  const stageHintEl = document.getElementById('stageHint');
  const igRecenterBtn = document.getElementById('igRecenterBtn');
  const compareBadgeEl = document.getElementById('compareBadge');
  const toastEl = document.getElementById('toast');
  const exportBtn = document.getElementById('exportBtn');
  const exportSheet = document.getElementById('exportSheet');
  const exportMetaTitle = document.getElementById('exportMetaTitle');
  const nativeShareBtn = document.getElementById('nativeShareBtn');
  const directDownloadBtn = document.getElementById('directDownloadBtn');

  const igCatBtn = document.getElementById('ig2026CatBtn');
  const origFilmArea = document.getElementById('origFilmArea');
  const igFilmDeck = document.getElementById('igFilmDeck');
  const igPresetGrid = document.getElementById('igPresetGrid');

  const igFrameBtns = Array.from(document.querySelectorAll('.ig-frame-btn[data-igframe]'));
  const origFrameBtns = Array.from(document.querySelectorAll('.frame-opt[data-frame]'));
  const igFrameEditor = document.getElementById('igFrameEditor');
  const origFrameSubWrap = document.getElementById('origFrameSubWrap');
  const igFrameTitle = document.getElementById('igFrameTitle');
  const igFrameResetBtn = document.getElementById('igFrameResetBtn');
  const igLocInput = document.getElementById('igLocInput');
  const igExifInput = document.getElementById('igExifInput');
  const igBgmInput = document.getElementById('igBgmInput');

  const igCropBtns = Array.from(document.querySelectorAll('.ig-crop-btn[data-igcrop]'));
  const origCropBtns = Array.from(document.querySelectorAll('.chip-btn[data-crop]'));
  const igSafe34Toggle = document.getElementById('igSafe34Toggle');
  const slStraighten = document.getElementById('slStraighten');

  const slStrength = document.getElementById('igStrength');
  const slBloom = document.getElementById('igBloom');
  const slGrain = document.getElementById('igGrain');
  const slTemp = document.getElementById('igTemp');

  const state = {
    rawSource: null,      // ImageBitmap or HTMLImageElement (full res, EXIF-oriented)
    rawPreview: null,     // Downsampled <= 900px canvas for instant slider smoothness
    rawUrl: '',
    igPresetId: null,     // null = 原 49 捲；有值 = 8 款 IG 2026 濾鏡
    igFrame: 'none',      // 'none' | 'exif' | 'film135'
    igCrop: 'none',       // 'none' | '3:4' | 'pano2' | 'pano3'
    showSafe34: false,
    strength: 80,
    bloom: 24,
    grain: 20,
    temp: 0,
    panX: 0.5,
    panY: 0.5,
    compareRaw: false,
    internalReset: false,
    pendingFiles: null    // [{ blob, fileName }] for IG export sheet
  };

  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.add('hidden'), 2400);
  }

  function isAddonActive() {
    return Boolean(state.igPresetId || state.igFrame !== 'none' || state.igCrop !== 'none');
  }

  function getActivePreset() {
    return state.igPresetId ? (IG_PRESETS.find((p) => p.id === state.igPresetId) || null) : null;
  }

  function getOrigCropMode() {
    const active = origCropBtns.find((b) => b.classList.contains('active'));
    return (active && active.dataset.crop) ? active.dataset.crop : 'orig';
  }

  function getEffectiveRatio() {
    if (state.igCrop !== 'none') return state.igCrop; // '3:4' | 'pano2' | 'pano3'
    return getOrigCropMode(); // 'orig' | '3:2' | '4:5' | '1:1'
  }

  function getStraightenDeg() {
    return slStraighten ? (Number(slStraighten.value) || 0) / 10 : 0;
  }

  function makeResized(src, maxEdge) {
    const sw = src.width || src.naturalWidth;
    const sh = src.height || src.naturalHeight;
    if (!sw || !sh) return null;
    const sc = Math.min(1, maxEdge / Math.max(sw, sh));
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(sw * sc));
    c.height = Math.max(1, Math.round(sh * sc));
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(src, 0, 0, c.width, c.height);
    return c;
  }

  async function readExifDateShort(file) {
    try {
      const buf = await file.slice(0, 65536).arrayBuffer();
      const bytes = new Uint8Array(buf);
      let s = '';
      for (let i = 0; i < bytes.length; i++) s += (bytes[i] >= 32 && bytes[i] <= 126) ? String.fromCharCode(bytes[i]) : ' ';
      const m = s.match(/(20\d{2}|19\d{2}):(0[1-9]|1[0-2]):(0[1-9]|[12]\d|3[01])/);
      if (m) return `${m[1]}.${m[2]}.${m[3]}`;
    } catch (_) {}
    const d = file && file.lastModified ? new Date(file.lastModified) : new Date();
    return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
  }

  // ===== 關鍵修正 1：在 CAPTURE 階段攔截 #fileInput（必先於 app.js 清空 e.target.value！） =====
  document.addEventListener('change', async (e) => {
    if (!e.target || e.target.id !== 'fileInput') return;
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    // 同步更新 EXIF 預設日期
    readExifDateShort(file).then((ymd) => {
      if (igExifInput && /^50mm · \d{4}\.\d{2}\.\d{2}$/.test(igExifInput.value.trim())) {
        igExifInput.value = `50mm · ${ymd}`;
      }
    });

    try {
      if (state.rawSource && state.rawSource.close) {
        try { state.rawSource.close(); } catch (_) {}
      }
      if (state.rawUrl) {
        try { URL.revokeObjectURL(state.rawUrl); } catch (_) {}
        state.rawUrl = '';
      }

      let decoded;
      if (window.createImageBitmap) {
        decoded = await createImageBitmap(file, { imageOrientation: 'from-image' });
      } else {
        const url = URL.createObjectURL(file);
        state.rawUrl = url;
        decoded = await new Promise((resolve, reject) => {
          const im = new Image();
          im.onload = () => resolve(im);
          im.onerror = reject;
          im.src = url;
        });
      }
      state.rawSource = decoded;
      state.rawPreview = makeResized(decoded, 900);
      state.panX = 0.5;
      state.panY = 0.5;

      // 等 app.js 完成展開畫布並解鎖出片鍵後同步重繪
      setTimeout(() => {
        if (isAddonActive()) schedulePreviewRender();
        updateGuidesAndHints();
      }, 120);
    } catch (_) {}
  }, true);

  // ===== 建立 8 款 2026 IG 主流濾鏡撥盤 =====
  if (igPresetGrid) {
    IG_PRESETS.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ig-preset-card';
      btn.dataset.igpid = p.id;
      btn.style.setProperty('--ig-accent', p.accent);

      const top = document.createElement('div'); top.className = 'ig-pc-top';
      const code = document.createElement('span'); code.className = 'ig-pc-code'; code.textContent = p.code;
      const tag = document.createElement('span'); tag.className = 'ig-pc-tag'; tag.textContent = 'IG26';
      top.append(code, tag);

      const name = document.createElement('span'); name.className = 'ig-pc-name'; name.textContent = p.name;
      const sub = document.createElement('span'); sub.className = 'ig-pc-sub'; sub.textContent = p.sub;
      btn.append(top, name, sub);

      btn.addEventListener('click', () => {
        selectIgPreset(p.id);
      });
      igPresetGrid.appendChild(btn);
    });
  }

  function selectIgPreset(presetId) {
    state.igPresetId = presetId;
    const p = getActivePreset();
    if (p) {
      state.bloom = p.defBloom;
      state.grain = p.defGrain;
      if (slBloom) { slBloom.value = String(p.defBloom); document.getElementById('igBloomVal').textContent = `${p.defBloom}%`; }
      if (slGrain) { slGrain.value = String(p.defGrain); document.getElementById('igGrainVal').textContent = `${p.defGrain}%`; }
      if (activeCodeEl) activeCodeEl.textContent = `IG ${p.code}`;
      if (activeSubEl) activeSubEl.textContent = p.name;
    }
    if (igPresetGrid) {
      igPresetGrid.querySelectorAll('.ig-preset-card').forEach((c) => {
        const hit = c.dataset.igpid === state.igPresetId;
        c.classList.toggle('active', hit);
        if (hit) c.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      });
    }
    schedulePreviewRender();
  }

  // ===== 關鍵修正 2：獨立 .ig-cat-btn，不跟 app.js .cat-pill 互撞 =====
  const origCatBtns = Array.from(document.querySelectorAll('.cat-pill[data-cat]'));
  if (igCatBtn) {
    igCatBtn.addEventListener('click', () => {
      origCatBtns.forEach((b) => b.classList.remove('active'));
      igCatBtn.classList.add('active');
      if (origFilmArea) origFilmArea.classList.add('hidden');
      if (igFilmDeck) igFilmDeck.classList.remove('hidden');
      selectIgPreset(state.igPresetId || 'classicneg');
    });
  }

  origCatBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (igCatBtn) igCatBtn.classList.remove('active');
      if (igFilmDeck) igFilmDeck.classList.add('hidden');
      if (origFilmArea) origFilmArea.classList.remove('hidden');
      if (state.igPresetId) {
        state.igPresetId = null;
        if (igPresetGrid) igPresetGrid.querySelectorAll('.ig-preset-card').forEach((c) => c.classList.remove('active'));
        // 觸發目前選中的原版底片還原機頂文字
        const activeOrigChip = document.querySelector('#filmWheel .film-chip.active');
        if (activeOrigChip) activeOrigChip.click();
        setTimeout(schedulePreviewRender, 80);
      }
    });
  });

  // ===== 關鍵修正 3：獨立 .ig-frame-btn，徹底解決雙選綁定與無效果 =====
  function setIgFrameMode(mode) {
    state.igFrame = mode;
    igFrameBtns.forEach((b) => {
      const hit = b.dataset.igframe === mode;
      b.classList.toggle('active', hit);
      if (hit) b.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    });

    if (mode !== 'none') {
      // 若原本開著其他相紙，先把 app.js 切回純圖無框，避免相框疊相框
      const noneBtn = document.querySelector('.frame-opt[data-frame="none"]');
      if (noneBtn && !noneBtn.classList.contains('active')) {
        state.internalReset = true;
        noneBtn.click();
        state.internalReset = false;
      }
      // 取消「純圖無框」的綠底，讓使用者清楚看到只有選中的這一款亮橘色
      origFrameBtns.forEach((b) => b.classList.remove('active'));
      if (igFrameEditor) igFrameEditor.classList.remove('hidden');
      if (origFrameSubWrap) origFrameSubWrap.classList.add('hidden');
      if (igFrameTitle) {
        igFrameTitle.textContent = mode === 'exif'
          ? '萊卡白底 EXIF 框（支援全 57 捲濾鏡與裁切比例）'
          : '135 齒孔底片黑框＋橘紅日期印';
      }
      setTimeout(schedulePreviewRender, 60);
    } else {
      if (igFrameEditor) igFrameEditor.classList.add('hidden');
      if (origFrameSubWrap) origFrameSubWrap.classList.remove('hidden');
      const noneBtn = document.querySelector('.frame-opt[data-frame="none"]');
      if (noneBtn && !origFrameBtns.some((b) => b.classList.contains('active'))) {
        noneBtn.classList.add('active');
      }
      schedulePreviewRender();
    }
    updateGuidesAndHints();
  }

  igFrameBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.igframe;
      if (target) setIgFrameMode(target);
    });
  });

  origFrameBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (state.internalReset) return;
      if (state.igFrame !== 'none') {
        state.igFrame = 'none';
        igFrameBtns.forEach((b) => b.classList.remove('active'));
        if (igFrameEditor) igFrameEditor.classList.add('hidden');
        if (origFrameSubWrap) origFrameSubWrap.classList.remove('hidden');
        setTimeout(schedulePreviewRender, 60);
        updateGuidesAndHints();
      }
    });
  });

  if (igFrameResetBtn) {
    igFrameResetBtn.addEventListener('click', () => {
      setIgFrameMode('none');
      showToast('已回復純圖無框');
    });
  }

  // ===== 關鍵修正 4：裁切水平所見即所得（3:4 IG / 2格輪播 / 3格輪播 + 3:4 安全線） =====
  function setIgCropMode(mode) {
    state.igCrop = mode;
    state.panX = 0.5;
    state.panY = 0.5;

    igCropBtns.forEach((b) => b.classList.toggle('active', b.dataset.igcrop === mode));
    if (mode !== 'none') {
      // 讓 app.js 保持原圖不雙重裁切，並只亮起所選的 IG 比例鈕
      const origBtn = document.querySelector('.chip-btn[data-crop="orig"]');
      if (origBtn && !origBtn.classList.contains('active')) {
        state.internalReset = true;
        origBtn.click();
        state.internalReset = false;
      }
      origCropBtns.forEach((b) => b.classList.remove('active'));
      setTimeout(() => {
        schedulePreviewRender();
        updateGuidesAndHints();
      }, 60);
    } else {
      schedulePreviewRender();
      updateGuidesAndHints();
    }
  }

  igCropBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.igcrop;
      if (mode) setIgCropMode(mode);
    });
  });

  origCropBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (state.internalReset) return;
      if (state.igCrop !== 'none') {
        state.igCrop = 'none';
        igCropBtns.forEach((b) => b.classList.remove('active'));
      }
      state.panX = 0.5;
      state.panY = 0.5;
      setTimeout(() => {
        schedulePreviewRender();
        updateGuidesAndHints();
      }, 80);
    });
  });

  if (igSafe34Toggle) {
    igSafe34Toggle.addEventListener('change', () => {
      state.showSafe34 = igSafe34Toggle.checked;
      updateGuidesAndHints();
    });
  }

  // 重設暗房按鈕時順手還原 IG 裁切與安全線
  const resetAdjBtn = document.getElementById('resetAdjustBtn');
  if (resetAdjBtn) {
    resetAdjBtn.addEventListener('click', () => {
      state.igCrop = 'none';
      state.showSafe34 = false;
      state.panX = 0.5;
      state.panY = 0.5;
      igCropBtns.forEach((b) => b.classList.remove('active'));
      if (igSafe34Toggle) igSafe34Toggle.checked = false;
      setTimeout(() => {
        schedulePreviewRender();
        updateGuidesAndHints();
      }, 80);
    });
  }

  // ===== IG 輔助線（2/3 格輪播自動切線 + 3:4 首頁安全線）與拖曳微調構圖 =====
  function updateGuidesAndHints() {
    const ratio = getEffectiveRatio();
    if (safeOverlay) {
      safeOverlay.textContent = '';
      if (ratio === 'pano2' || ratio === 'pano3') {
        const slides = ratio === 'pano3' ? 3 : 2;
        safeOverlay.classList.remove('hidden');
        for (let i = 1; i < slides; i++) {
          const ln = document.createElement('div');
          ln.className = 'ig-cut-line';
          ln.style.left = `${(i / slides) * 100}%`;
          safeOverlay.appendChild(ln);
        }
        const badge = document.createElement('div');
        badge.className = 'ig-safe-badge';
        badge.textContent = `無縫 ${slides} 格輪播預覽（出片自動切 ${slides} 張 1080×1350）`;
        safeOverlay.appendChild(badge);
      } else if (state.showSafe34) {
        safeOverlay.classList.remove('hidden');
        const mL = document.createElement('div'); mL.className = 'ig-safe-mask-l';
        const mR = document.createElement('div'); mR.className = 'ig-safe-mask-r';
        const badge = document.createElement('div'); badge.className = 'ig-safe-badge';
        badge.textContent = 'IG 3:4 首頁安全區（紅邊於 4:5 縮圖會裁切）';
        safeOverlay.append(mL, mR, badge);
      } else {
        safeOverlay.classList.add('hidden');
      }
    }

    const canPan = isAddonActive() && ratio !== 'orig';
    const offCenter = Math.abs(state.panX - 0.5) > 0.015 || Math.abs(state.panY - 0.5) > 0.015;
    if (igRecenterBtn) igRecenterBtn.classList.toggle('hidden', !(canPan && offCenter));

    if (stageHintEl && isAddonActive()) {
      if (ratio === 'pano2' || ratio === 'pano3') {
        stageHintEl.textContent = `拖曳微調輪播構圖｜按「出片」自動切成 ${ratio === 'pano3' ? 3 : 2} 張 1080×1350`;
      } else if (ratio === '3:4') {
        stageHintEl.textContent = 'IG 3:4 滿版預覽（拖曳微調構圖，按「出片」直出 1080×1440）';
      } else if (canPan) {
        stageHintEl.textContent = '手指拖曳畫面可微調裁切構圖';
      } else {
        stageHintEl.textContent = '長按右上角「按住看原圖」可隨時對照';
      }
    }
  }

  if (igRecenterBtn) {
    igRecenterBtn.addEventListener('click', () => {
      state.panX = 0.5;
      state.panY = 0.5;
      schedulePreviewRender();
      updateGuidesAndHints();
      showToast('裁切構圖已置中');
    });
  }

  // 直接在 #igOverlayCanvas 上拖曳微調裁切構圖
  if (overlayCanvas) {
    let dragging = false, sx = 0, sy = 0, initPx = 0.5, initPy = 0.5, rect = null;
    overlayCanvas.addEventListener('pointerdown', (e) => {
      if (!isAddonActive() || getEffectiveRatio() === 'orig') return;
      e.preventDefault();
      try { overlayCanvas.setPointerCapture && overlayCanvas.setPointerCapture(e.pointerId); } catch (_) {}
      dragging = true;
      sx = e.clientX; sy = e.clientY;
      initPx = state.panX; initPy = state.panY;
      rect = overlayCanvas.getBoundingClientRect();
    });
    overlayCanvas.addEventListener('pointermove', (e) => {
      if (!dragging || !rect) return;
      const dx = (e.clientX - sx) / Math.max(120, rect.width);
      const dy = (e.clientY - sy) / Math.max(120, rect.height);
      state.panX = clamp(initPx - dx * 1.15, 0, 1);
      state.panY = clamp(initPy - dy * 1.15, 0, 1);
      schedulePreviewRender();
      updateGuidesAndHints();
    });
    const endPan = (e) => {
      if (!dragging) return;
      dragging = false;
      try { e && overlayCanvas.releasePointerCapture && overlayCanvas.releasePointerCapture(e.pointerId); } catch (_) {}
    };
    overlayCanvas.addEventListener('pointerup', endPan);
    overlayCanvas.addEventListener('pointercancel', endPan);
  }

  // ===== 滑桿與文字輸入綁定 =====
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
  if (slStraighten) {
    slStraighten.addEventListener('input', () => { if (isAddonActive()) schedulePreviewRender(); });
    slStraighten.addEventListener('change', () => { if (isAddonActive()) schedulePreviewRender(); });
  }

  // 使用原 49 捲底片搭配 IG 相框或 IG 比例時，監聽暗房／底片變動自動同步重繪
  let syncOrigTimer = null;
  const deckEl = document.querySelector('.control-deck');
  if (deckEl) {
    const syncFromOrig = () => {
      if (!state.igPresetId && (state.igFrame !== 'none' || state.igCrop !== 'none')) {
        clearTimeout(syncOrigTimer);
        syncOrigTimer = setTimeout(schedulePreviewRender, 200);
      }
    };
    deckEl.addEventListener('click', syncFromOrig);
    deckEl.addEventListener('change', syncFromOrig);
    deckEl.addEventListener('pointerup', syncFromOrig);
  }

  // ===== 按住看原圖支援 =====
  const holdBtn = document.getElementById('holdCompareBtn');
  if (holdBtn) {
    const startCmp = () => {
      if (!isAddonActive() || !state.rawPreview) return;
      state.compareRaw = true;
      if (compareBadgeEl) compareBadgeEl.classList.remove('hidden');
      schedulePreviewRender();
    };
    const endCmp = () => {
      if (!state.compareRaw) return;
      state.compareRaw = false;
      if (compareBadgeEl) compareBadgeEl.classList.add('hidden');
      schedulePreviewRender();
    };
    holdBtn.addEventListener('pointerdown', startCmp, true);
    window.addEventListener('pointerup', endCmp);
    window.addEventListener('pointercancel', endCmp);
  }

  // ===== 核心像素調色 ＋ CineStill 800T 真實紅橙光暈 (Halation) =====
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

      const lumNorm = clamp(lum / 255, 0, 1);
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

    // 1/6 降採樣柔光／紅橙光暈（低記憶體安全）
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

  function drawCoverWithPanAndRotate(src, dstCtx, dx, dy, dw, dh, deg, panX, panY) {
    const sw = src.width || src.naturalWidth;
    const sh = src.height || src.naturalHeight;
    if (!sw || !sh) return;

    const srcRatio = sw / sh;
    const dstRatio = dw / dh;
    let cw = sw, ch = sh;
    if (srcRatio > dstRatio) cw = sh * dstRatio;
    else ch = sw / dstRatio;

    const sx = clamp(sw * panX - cw / 2, 0, Math.max(0, sw - cw));
    const sy = clamp(sh * panY - ch / 2, 0, Math.max(0, sh - ch));

    dstCtx.save();
    dstCtx.beginPath();
    dstCtx.rect(dx, dy, dw, dh);
    dstCtx.clip();
    dstCtx.imageSmoothingEnabled = true;
    dstCtx.imageSmoothingQuality = 'high';

    if (Math.abs(deg) > 0.05) {
      const rad = (deg * Math.PI) / 180;
      const absR = Math.abs(rad);
      const fillScale = Math.cos(absR) + Math.sin(absR) * Math.max(dw / dh, dh / dw);
      dstCtx.translate(dx + dw / 2, dy + dh / 2);
      dstCtx.rotate(rad);
      dstCtx.scale(fillScale, fillScale);
      dstCtx.drawImage(src, sx, sy, cw, ch, -dw / 2, -dh / 2, dw, dh);
    } else {
      dstCtx.drawImage(src, sx, sy, cw, ch, dx, dy, dw, dh);
    }
    dstCtx.restore();
  }

  // ===== 統一所見即所得合成器（預覽與高解析出片共用完全同一份管線！） =====
  function renderComposite({ isExport }) {
    const preset = getActivePreset();
    // 若套用 IG 濾鏡 → 取乾淨原圖；若套用原 49 捲底片 → 取 previewCanvas（已含原版調色）
    const baseImg = preset
      ? (isExport ? (state.rawSource || state.rawPreview || previewCanvas) : (state.rawPreview || state.rawSource || previewCanvas))
      : previewCanvas;

    const srcW = baseImg ? (baseImg.width || baseImg.naturalWidth) : 0;
    const srcH = baseImg ? (baseImg.height || baseImg.naturalHeight) : 0;
    if (!srcW || !srcH) return null;

    const effRatio = getEffectiveRatio();
    let w, h, slides = 1;
    if (effRatio === '4:5') { w = 1080; h = 1350; }
    else if (effRatio === '3:4') { w = 1080; h = 1440; }
    else if (effRatio === '1:1') { w = 1080; h = 1080; }
    else if (effRatio === '3:2') {
      if (srcH > srcW) { w = 1080; h = 1620; }
      else { w = 1620; h = 1080; }
    } else if (effRatio === 'pano2') { w = 2160; h = 1350; slides = 2; }
    else if (effRatio === 'pano3') { w = 3240; h = 1350; slides = 3; }
    else {
      const cap = isExport ? 2000 : 820;
      const sc = Math.min(1, cap / Math.max(srcW, srcH));
      w = Math.max(1, Math.round(srcW * sc));
      h = Math.max(1, Math.round(srcH * sc));
    }

    // 預覽自動降採樣（最長邊 ≤ 840px），保護舊款 Android 拖拉桿流暢不爆記憶體
    if (!isExport && Math.max(w, h) > 840) {
      const pSc = 840 / Math.max(w, h);
      w = Math.max(1, Math.round(w * pSc));
      h = Math.max(1, Math.round(h * pSc));
    }

    const out = document.createElement('canvas');
    out.width = w; out.height = h;
    const oc = out.getContext('2d', { willReadFrequently: true });

    const activeFrame = state.compareRaw ? 'none' : state.igFrame;
    const padSide = activeFrame === 'exif' ? Math.round(Math.min(w, h) * 0.048) : (activeFrame === 'film135' ? Math.round(Math.min(w, h) * 0.028) : 0);
    const padTop = activeFrame === 'exif' ? Math.round(h * 0.042) : (activeFrame === 'film135' ? Math.round(h * 0.078) : 0);
    const padBot = activeFrame === 'exif' ? Math.round(h * 0.135) : (activeFrame === 'film135' ? Math.round(h * 0.078) : 0);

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

    const drawSrc = (state.compareRaw && (state.rawPreview || state.rawSource))
      ? (state.rawPreview || state.rawSource)
      : baseImg;
    // 只有使用 IG 濾鏡時才重複套旋轉（使用 app.js 的 previewCanvas 時它已旋轉過）
    const rotDeg = preset ? getStraightenDeg() : 0;
    drawCoverWithPanAndRotate(drawSrc, pc, 0, 0, innerW, innerH, rotDeg, state.panX, state.panY);

    if (preset && !state.compareRaw) {
      applyIgColorGrade(photoCv, preset);
    }
    oc.drawImage(photoCv, padSide, padTop);
    photoCv.width = 0; photoCv.height = 0;

    // 繪製「萊卡白底 EXIF 框」或「135 齒孔底片黑框」
    const locTxt = (igLocInput && igLocInput.value ? igLocInput.value.trim() : '');
    const exifTxt = (igExifInput && igExifInput.value ? igExifInput.value.trim() : '');
    const bgmTxt = (igBgmInput && igBgmInput.value ? igBgmInput.value.trim() : '');

    if (activeFrame === 'exif') {
      const refH = h;
      oc.fillStyle = '#1C1E22';
      oc.font = `700 ${Math.max(10, Math.round(refH * 0.023))}px "Noto Sans TC", sans-serif`;
      oc.textBaseline = 'middle';
      const y1 = h - padBot * 0.62;
      const y2 = h - padBot * 0.28;
      oc.textAlign = 'left';
      oc.fillText(locTxt || 'KYOTO · JAPAN', padSide, y1);
      oc.fillStyle = '#6D7178';
      oc.font = `500 ${Math.max(9, Math.round(refH * 0.017))}px monospace`;
      oc.fillText(exifTxt, padSide, y2);
      if (bgmTxt) {
        oc.textAlign = 'right';
        oc.fillStyle = '#B84A27';
        oc.font = `600 ${Math.max(9, Math.round(refH * 0.0175))}px "Noto Sans TC", sans-serif`;
        oc.fillText(bgmTxt, w - padSide, y1);
      }
      // 萊卡經典紅點
      oc.fillStyle = '#D63E1C';
      oc.beginPath();
      oc.arc(w - padSide - Math.max(4, Math.round(refH * 0.006)), y2, Math.max(2.5, Math.round(refH * 0.004)), 0, Math.PI * 2);
      oc.fill();
    } else if (activeFrame === 'film135') {
      oc.fillStyle = '#E8E5DC';
      const holeW = Math.max(7, Math.round(h * 0.022));
      const holeH = Math.max(10, Math.round(h * 0.032));
      const step = Math.round(holeW * 2.15);
      for (let x = padSide; x < w - padSide - holeW; x += step) {
        oc.fillRect(x, Math.round(padTop * 0.28), holeW, holeH);
        oc.fillRect(x, Math.round(h - padBot * 0.72), holeW, holeH);
      }
      oc.fillStyle = '#D99A4E';
      oc.font = `700 ${Math.max(9, Math.round(h * 0.0155))}px monospace`;
      oc.textBaseline = 'middle';
      oc.textAlign = 'left';
      const filmLabel = preset ? preset.code : ((activeCodeEl && activeCodeEl.textContent) || 'KODAK 400');
      oc.fillText(`${filmLabel} · ${locTxt || 'KANSAI'}`, padSide, Math.round(padTop * 0.88));
      if (bgmTxt) {
        oc.textAlign = 'right';
        oc.fillText(bgmTxt, w - padSide, Math.round(h - padBot * 0.14));
      }
      // 橘紅石英日期印
      oc.fillStyle = 'rgba(255, 118, 42, 0.90)';
      oc.font = `700 ${Math.max(11, Math.round(innerH * 0.028))}px monospace`;
      oc.textAlign = 'right';
      const mDate = exifTxt.match(/(\d{2,4})[./-](\d{2})[./-](\d{2})/);
      const stamp = mDate ? `'${mDate[1].slice(-2)} ${mDate[2]} ${mDate[3]}` : "'27 01 15";
      oc.fillText(stamp, padSide + innerW - Math.round(innerH * 0.03), padTop + innerH - Math.round(innerH * 0.03));
    }

    return { canvas: out, slides, effRatio };
  }

  let rafPending = false;
  function schedulePreviewRender() {
    if (!overlayCanvas || !previewCanvas) return;
    if (!isAddonActive()) {
      overlayCanvas.classList.add('hidden');
      previewCanvas.classList.remove('ig-underlay-hidden');
      updateGuidesAndHints();
      return;
    }
    if (!state.rawPreview && previewCanvas.width < 10) return;
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      rafPending = false;
      const res = renderComposite({ isExport: false });
      if (!res) return;
      overlayCanvas.width = res.canvas.width;
      overlayCanvas.height = res.canvas.height;
      overlayCtx.drawImage(res.canvas, 0, 0);
      res.canvas.width = 0; res.canvas.height = 0;
      previewCanvas.classList.add('ig-underlay-hidden');
      overlayCanvas.classList.remove('hidden');
      updateGuidesAndHints();
    });
  }

  // ===== 關鍵修正 5：在 CAPTURE 階段接管「出片」鍵，確保 100% 所見即所得（含 2/3 格輪播自動切片） =====
  function canvasToBlob(cv) {
    return new Promise((resolve) => cv.toBlob((b) => resolve(b), 'image/jpeg', 0.94));
  }

  function downloadBlob(blob, fileName) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  async function runIgWysiwygExport() {
    if (!state.rawSource && previewCanvas.width < 10) {
      showToast('請先裝入相片');
      return;
    }
    if (exportBtn) exportBtn.disabled = true;
    showToast('暗房沖印中…');

    setTimeout(async () => {
      try {
        const res = renderComposite({ isExport: true });
        if (!res) {
          if (exportBtn) exportBtn.disabled = false;
          showToast('沖印失敗，請重新裝片');
          return;
        }
        const tag = state.igPresetId ? `IG_${state.igPresetId}` : ((activeCodeEl && activeCodeEl.textContent) || 'DARKROOM').trim().replace(/\s+/g, '_');
        const frameTag = state.igFrame !== 'none' ? `_${state.igFrame}` : '';
        const outList = [];

        if (res.slides > 1) {
          const sw = Math.round(res.canvas.width / res.slides);
          const sh = res.canvas.height;
          for (let i = 0; i < res.slides; i++) {
            const sl = document.createElement('canvas');
            sl.width = sw; sl.height = sh;
            sl.getContext('2d').drawImage(res.canvas, i * sw, 0, sw, sh, 0, 0, sw, sh);
            const blob = await canvasToBlob(sl);
            sl.width = 0; sl.height = 0;
            if (blob) {
              outList.push({ blob, fileName: `Darkroom_${tag}${frameTag}_slide${i + 1}of${res.slides}.jpg` });
            }
          }
        } else {
          const blob = await canvasToBlob(res.canvas);
          if (blob) {
            outList.push({ blob, fileName: `Darkroom_${tag}${frameTag}_${res.effRatio.replace(':', 'x')}.jpg` });
          }
        }
        const finalW = res.slides > 1 ? Math.round(res.canvas.width / res.slides) : res.canvas.width;
        const finalH = res.canvas.height;
        res.canvas.width = 0; res.canvas.height = 0;
        if (exportBtn) exportBtn.disabled = false;

        if (!outList.length) { showToast('匯出失敗'); return; }
        state.pendingFiles = outList;

        // 檢查手機是否支援原生檔案分享（多圖輪播亦可一次分享！）
        let canShare = false;
        try {
          const files = outList.map((it) => new File([it.blob], it.fileName, { type: 'image/jpeg' }));
          canShare = Boolean(navigator.share && (!navigator.canShare || navigator.canShare({ files })));
        } catch (_) {}

        if (canShare && exportSheet && exportMetaTitle && nativeShareBtn) {
          const totalKb = Math.round(outList.reduce((acc, it) => acc + it.blob.size, 0) / 1024);
          exportMetaTitle.textContent = outList.length > 1
            ? `無縫 ${outList.length} 格輪播（每格 ${finalW}×${finalH} · 共 ${totalKb} KB）`
            : `${finalW}×${finalH} · ${totalKb} KB`;
          nativeShareBtn.classList.remove('hidden');
          exportSheet.classList.remove('hidden');
          exportSheet.setAttribute('aria-hidden', 'false');
        } else {
          outList.forEach((it, idx) => setTimeout(() => downloadBlob(it.blob, it.fileName), idx * 320));
          showToast(outList.length > 1 ? `沖印完成，已下載 ${outList.length} 張無縫輪播切片` : '沖印完成，已下載至相簿／下載資料夾');
        }
      } catch (err) {
        if (exportBtn) exportBtn.disabled = false;
        showToast('沖印發生錯誤');
      }
    }, 30);
  }

  if (exportBtn) {
    exportBtn.addEventListener('click', (e) => {
      if (!isAddonActive()) return; // 未啟用 IG 模式時完全交回原 app.js
      e.preventDefault();
      e.stopImmediatePropagation();
      runIgWysiwygExport();
    }, true);
  }

  if (directDownloadBtn) {
    directDownloadBtn.addEventListener('click', (e) => {
      if (!state.pendingFiles || !isAddonActive()) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      state.pendingFiles.forEach((it, idx) => setTimeout(() => downloadBlob(it.blob, it.fileName), idx * 320));
      if (exportSheet) { exportSheet.classList.add('hidden'); exportSheet.setAttribute('aria-hidden', 'true'); }
      showToast(state.pendingFiles.length > 1 ? `已下載 ${state.pendingFiles.length} 張輪播圖` : '已下載至相簿／下載資料夾');
    }, true);
  }

  if (nativeShareBtn) {
    nativeShareBtn.addEventListener('click', async (e) => {
      if (!state.pendingFiles || !isAddonActive()) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const files = state.pendingFiles.map((it) => new File([it.blob], it.fileName, { type: 'image/jpeg' }));
      try {
        await navigator.share({ files, title: '旅拍輕暗房沖印成品' });
        if (exportSheet) { exportSheet.classList.add('hidden'); exportSheet.setAttribute('aria-hidden', 'true'); }
      } catch (err) {
        if (err && err.name !== 'AbortError') {
          state.pendingFiles.forEach((it, idx) => setTimeout(() => downloadBlob(it.blob, it.fileName), idx * 320));
          if (exportSheet) { exportSheet.classList.add('hidden'); exportSheet.setAttribute('aria-hidden', 'true'); }
        }
      }
    }, true);
  }
})();
