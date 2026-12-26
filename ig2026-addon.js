// 旅拍輕暗房 v5.4 - 2026 IG 3:4 格線安全輔助與無縫輪播切片外掛（零侵入原 49 捲 app.js）
(() => {
  'use strict';

  const overlay = document.getElementById('igSafeOverlay');
  const previewCanvas = document.getElementById('previewCanvas');
  const guideBtns = Array.from(document.querySelectorAll('[data-igguide]'));
  const bgmInput = document.getElementById('igBgmCaptionInput');
  const toastEl = document.getElementById('toast');

  function showAddonToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    clearTimeout(showAddonToast._t);
    showAddonToast._t = setTimeout(() => toastEl.classList.add('hidden'), 2400);
  }

  function renderIgOverlay(mode) {
    if (!overlay) return;
    overlay.textContent = '';
    if (!mode || mode === 'off') {
      overlay.classList.add('hidden');
      return;
    }
    overlay.classList.remove('hidden');

    if (mode === 'safe34') {
      const mL = document.createElement('div'); mL.className = 'ig-safe-mask-l';
      const mR = document.createElement('div'); mR.className = 'ig-safe-mask-r';
      const b = document.createElement('div'); b.className = 'ig-safe-badge';
      b.textContent = 'IG 3:4 個人頁安全區（紅區在 4:5 縮圖會被裁）';
      overlay.append(mL, mR, b);
    } else if (mode === 'pano2' || mode === 'pano3') {
      const slides = mode === 'pano3' ? 3 : 2;
      for (let i = 1; i < slides; i++) {
        const ln = document.createElement('div');
        ln.className = 'ig-cut-line';
        ln.style.left = `${(i / slides) * 100}%`;
        overlay.appendChild(ln);
      }
      const b = document.createElement('div'); b.className = 'ig-safe-badge';
      b.textContent = `IG 無縫 ${slides} 格輪播切線預覽`;
      overlay.appendChild(b);
    }
  }

  guideBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-igguide') || 'off';
      guideBtns.forEach((x) => x.classList.toggle('active', x === btn));
      renderIgOverlay(mode);
    });
  });

  function drawCover(srcCanvas, dstCtx, dx, dy, dw, dh) {
    const sw = srcCanvas.width, sh = srcCanvas.height;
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
    dstCtx.drawImage(srcCanvas, sx, sy, cw, ch, dx, dy, dw, dh);
  }

  function downloadCanvasJpg(cv, filename) {
    const url = cv.toDataURL('image/jpeg', 0.94);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    // 顯式釋放離屏畫布記憶體（防舊款 Android OOM）
    cv.width = 0;
    cv.height = 0;
  }

  function getActiveFilmTag() {
    const codeEl = document.getElementById('activeFilmCode');
    return (codeEl && codeEl.textContent ? codeEl.textContent.trim().replace(/\s+/g, '_') : 'DARKROOM');
  }

  // 1. IG 3:4 個人頁滿版直出 (1080x1440，可選附底部極簡白條與 Spotify 曲名)
  const btn34 = document.getElementById('igExport34Btn');
  if (btn34) {
    btn34.addEventListener('click', () => {
      if (!previewCanvas || previewCanvas.width < 10) {
        showAddonToast('請先裝入相片再輸出');
        return;
      }
      const out = document.createElement('canvas');
      out.width = 1080;
      out.height = 1440;
      const ctx = out.getContext('2d');
      const bgmText = (bgmInput && bgmInput.value ? bgmInput.value.trim() : '');

      if (bgmText) {
        // 極簡白條模式：上方留 1320px 給照片，底部 120px 印曲名與底片型號
        ctx.fillStyle = '#F7F5EF';
        ctx.fillRect(0, 0, 1080, 1440);
        drawCover(previewCanvas, ctx, 32, 32, 1016, 1288);
        ctx.fillStyle = '#1E242B';
        ctx.font = '600 26px "Noto Sans TC", sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(bgmText, 40, 1380);
        ctx.fillStyle = '#6B7280';
        ctx.font = '600 22px monospace';
        ctx.textAlign = 'right';
        ctx.fillText(getActiveFilmTag().replace(/_/g, ' '), 1040, 1380);
      } else {
        drawCover(previewCanvas, ctx, 0, 0, 1080, 1440);
      }
      downloadCanvasJpg(out, `quicksnap_${getActiveFilmTag()}_ig3x4_1080x1440.jpg`);
      showAddonToast('已輸出 IG 3:4 個人頁零裁切版 (1080×1440)');
    });
  }

  // 2. IG 無縫 2 格 / 3 格輪播切片（每格原生 1080x1350 4:5，連續滑動零接縫）
  function exportCarousel(slides) {
    if (!previewCanvas || previewCanvas.width < 10) {
      showAddonToast('請先裝入相片再切片輸出');
      return;
    }
    const master = document.createElement('canvas');
    master.width = 1080 * slides;
    master.height = 1350;
    const mctx = master.getContext('2d');
    drawCover(previewCanvas, mctx, 0, 0, master.width, master.height);

    const tag = getActiveFilmTag();
    for (let i = 0; i < slides; i++) {
      setTimeout(() => {
        const sl = document.createElement('canvas');
        sl.width = 1080;
        sl.height = 1350;
        const sctx = sl.getContext('2d');
        sctx.drawImage(master, i * 1080, 0, 1080, 1350, 0, 0, 1080, 1350);
        downloadCanvasJpg(sl, `quicksnap_${tag}_ig_slide${i + 1}of${slides}.jpg`);
        if (i === slides - 1) {
          master.width = 0;
          master.height = 0;
        }
      }, i * 320);
    }
    showAddonToast(`已開始下載 IG 無縫 ${slides} 格輪播切片（每格 1080×1350）`);
  }

  const btnP2 = document.getElementById('igExportPano2Btn');
  const btnP3 = document.getElementById('igExportPano3Btn');
  if (btnP2) btnP2.addEventListener('click', () => exportCarousel(2));
  if (btnP3) btnP3.addEventListener('click', () => exportCarousel(3));
})();
