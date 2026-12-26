// 旅拍輕暗房 v5.7 - 原生核心整合載入器
// 100% 保留原本 app.js 49 捲底片＋11 款相紙，將 8 款 IG 2026 濾鏡＋小抄、135 穿孔底片（照片打黑孔／仿舊黑框）、
// 萊卡 EXIF 框與 3:4／2格／3格無縫輪播直接併入 app.js 原生管線（全 57 捲濾鏡 × 全 13 款相紙完全互通！）
(() => {
  'use strict';

  // 先行註冊 v5.7 Service Worker（不依賴 window load，避免非同步載入錯過時機）
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // ===== 1. 8 款 2026 IG 主流濾鏡配方＋完整拍攝小抄 =====
  const IG_FILMS_SNIPPET = `
    // --- 2026 IG 主流濾鏡 (ig2026) ---
    {
      id: 'ig_cream',
      category: 'ig2026',
      code: 'IG CREAM',
      label: 'CREAM SOFT / 奶油日常',
      name: '奶油日常・暖白柔光',
      accent: '#d9b382',
      defaultGrain: 10,
      halation: 0,
      pastelBloom: 0.14,
      softMist: 0.14,
      coarseGrain: false,
      vignette: 0.04,
      grade: {
        lift: 14, contrast: 0.92, sat: 0.88,
        rGain: 1.04, gGain: 1.02, bGain: 0.94,
        shR: 10, shG: 6, shB: 0,
        hiR: 12, hiG: 8, hiB: -4,
        skinProtect: 0.20,
        mono: false
      },
      tips: [
        '2026 台韓 IG 最耐看的奶油日常調性：低反差暖白加上輕微柔光，拍咖啡廳桌景、甜點與生活碎片最順眼。',
        '室內窗邊光線偏冷時直接套用最自然；若現場原本就是黃光，把濾鏡濃度收到 70–80% 才不會過黃。',
        '搭配「萊卡 EXIF 框（暖白棉紙）」或「沖印相紙」並填上 Spotify 曲名，排版很像日韓咖啡誌。'
      ]
    },
    {
      id: 'ig_berry',
      category: 'ig2026',
      code: 'IG BERRY',
      label: 'BERRY CLEAN / 韓系清透',
      name: '韓系清透・高亮透氣',
      accent: '#7db8c9',
      defaultGrain: 8,
      halation: 0,
      pastelBloom: 0.12,
      softMist: 0.10,
      coarseGrain: false,
      vignette: 0.03,
      grade: {
        lift: 17, contrast: 0.94, sat: 0.84,
        rGain: 0.98, gGain: 1.02, bGain: 1.05,
        shR: -2, shG: 4, shB: 12,
        hiR: 4, hiG: 4, hiB: 8,
        deYellow: 0.18,
        skinProtect: 0.18,
        mono: false
      },
      tips: [
        '高亮低飽加上去黃淨白，專攻白砂廣場（平安神宮、上賀茂神社）、雪景與乾淨白牆咖啡廳。',
        '拍照現場可以比平常多留 1/3 天空或白牆留白，曝光微拉 +0.3 EV，畫面通透感會立刻出來。',
        '配合「對焦 → 單點景深」把前景杯子或建築邊角輕微虛化，最接近韓系小相機直出。'
      ]
    },
    {
      id: 'ig_ccd2000',
      category: 'ig2026',
      code: 'IG CCD',
      label: 'DIGI CCD 2000s / 復古',
      name: '2000s 復古 CCD・直閃感',
      accent: '#c9a347',
      defaultGrain: 26,
      halation: 0.08,
      pastelBloom: 0.18,
      softMist: 0.06,
      coarseGrain: false,
      vignette: 0.14,
      grade: {
        lift: 8, contrast: 1.08, sat: 0.96,
        rGain: 1.03, gGain: 1.05, bGain: 0.97,
        shR: -6, shG: 8, shB: 10,
        hiR: 14, hiG: 10, hiB: -8,
        mono: false
      },
      tips: [
        '重現千禧年卡片數位機（Canon IXY／Sony Cyber-shot）招牌的微青暗部配暖金亮部，帶一點老機顆粒。',
        '傍晚藍調、霓虹街角、便利商店門口或車窗隨拍特別對味；不需要構圖太工整反而更有生活味。',
        '開「日期／印章 → 90s 石英日期章」或切「135 穿孔底片」都有很強的千禧懷舊感。'
      ]
    },
    {
      id: 'ig_cpm35',
      category: 'ig2026',
      code: 'IG CPM35',
      label: 'DAZZ CPM35 / 懷舊底片',
      name: 'Dazz 懷舊 CPM35・溫潤日常',
      accent: '#c76d7c',
      defaultGrain: 24,
      halation: 0,
      pastelBloom: 0.10,
      softMist: 0.08,
      coarseGrain: false,
      vignette: 0.12,
      grade: {
        lift: 11, contrast: 1.04, sat: 0.92,
        rGain: 1.06, gGain: 1.00, bGain: 0.95,
        shR: 8, shG: 2, shB: 10,
        hiR: 10, hiG: 6, hiB: -6,
        skinProtect: 0.14,
        mono: false
      },
      tips: [
        'IG 上點名率最高的日常萬用底片調：略帶溫潤洋紅與暖調高光，人像氣色跟街頭食物都很討喜。',
        '陰天或室內暖燈下特別穩，若想再收斂一點紅調，進暗房把色調微調 -6 至 -12 即可。',
        '很適合搭「135 穿孔底片（照片打黑孔）」或「拼貼印樣」把一整天的街拍串起來。'
      ]
    },
    {
      id: 'ig_classicneg',
      category: 'ig2026',
      code: 'IG C-NEG',
      label: 'IG CLASSIC NEG / 負片',
      name: '富士負片 Classic Neg・貴船東寺',
      accent: '#b84a2c',
      defaultGrain: 22,
      halation: 0,
      pastelBloom: 0,
      softMist: 0,
      coarseGrain: false,
      vignette: 0.17,
      grade: {
        lift: 6, contrast: 1.18, sat: 0.90,
        rGain: 1.07, gGain: 1.01, bGain: 0.96,
        shR: -10, shG: 8, shB: 10,
        hiR: 12, hiG: 2, hiB: -6,
        redShift: 0.12,
        greenCool: 0.16,
        sCurveColor: 0.22,
        mono: false
      },
      tips: [
        '針對 IG 發文再微調克制版的富士負片：青綠深影配鮮明朱紅，拍貴船神社紅獻燈、平安神宮與東寺五重塔必殺。',
        '陰天或雪天拍建築時，測光拉低 -0.3 EV，朱紅鳥居與深色木造屋簷的層次最紮實。',
        '若同時切進「暗房 → 裁切水平 → 3:4 IG」，直接滿版呈現神社縱深且個人頁零裁切。'
      ]
    },
    {
      id: 'ig_cinestill',
      category: 'ig2026',
      code: 'IG 800T',
      label: 'CINESTILL 800T / 紅光暈',
      name: 'CineStill 800T・雪夜紅光暈',
      accent: '#e25b36',
      defaultGrain: 26,
      halation: 0.68,
      pastelBloom: 0.10,
      softMist: 0.06,
      coarseGrain: false,
      vignette: 0.19,
      nightDefaults: { nightLift: 14, highlightRoll: 28, chromaDenoise: 22, sodiumFix: 18 },
      grade: {
        lift: 8, contrast: 1.12, sat: 0.95,
        rGain: 0.94, gGain: 1.02, bGain: 1.12,
        shR: -12, shG: 8, shB: 20,
        hiR: 16, hiG: 4, hiB: -8,
        mono: false
      },
      tips: [
        '內建高光紅橙光暈（Halation）與冷藍陰影：傍晚貴船點燈、梅田梅田巷弄鳥居、車燈與販賣機光點最有電影感。',
        '拍照時直接點在最亮的燈籠或招牌上測光，讓光暈只在燈源邊緣暈開，避免整片天空過曝死白。',
        '若現場路燈太黃，切進「暗房 → 夜景救援」再補一點「去黃綠燈」與「高光柔抑」就會乾淨很多。'
      ]
    },
    {
      id: 'ig_portracold',
      category: 'ig2026',
      code: 'IG PORTRA',
      label: 'PORTRA COLD / 冬日港町',
      name: '冬日港町 Portra Cold・舞鶴伊根',
      accent: '#4d7c99',
      defaultGrain: 20,
      halation: 0,
      pastelBloom: 0.08,
      softMist: 0.06,
      coarseGrain: false,
      vignette: 0.11,
      grade: {
        lift: 12, contrast: 0.98, sat: 0.80,
        rGain: 0.96, gGain: 1.00, bGain: 1.07,
        shR: -6, shG: 4, shB: 16,
        hiR: 8, hiG: 4, hiB: -2,
        deYellow: 0.16,
        mono: false
      },
      tips: [
        '低飽和冷灰藍裡刻意留住一點暖黃室內光：專攻舞鶴吉原入江運河、伊根舟屋與冬日天橋立海景。',
        '拍黑松號車內窗景或海灣遠景時，搭「2格輪播」或「3格輪播」橫切滑動非常有港町紀錄片氣息。',
        '陰天水面偏灰時曝光別拉太亮，保持中暗調最能凸顯遠處漁船與木屋的靜謐感。'
      ]
    },
    {
      id: 'ig_noir',
      category: 'ig2026',
      code: 'IG NOIR',
      label: 'CINEMA NOIR / 暗黑電影',
      name: '暗黑電影 Noir・高反差冷影',
      accent: '#4f5d73',
      defaultGrain: 30,
      halation: 0.12,
      pastelBloom: 0,
      softMist: 0,
      coarseGrain: false,
      vignette: 0.26,
      grade: {
        lift: 2, contrast: 1.24, sat: 0.52,
        rGain: 0.96, gGain: 0.97, bGain: 1.04,
        shR: -4, shG: -2, shB: 14,
        hiR: 6, hiG: 4, hiB: 0,
        sCurveColor: 0.26,
        mono: false
      },
      tips: [
        '低彩度高反差搭冷藍紫深影，保留極克制的顏色而非純黑白，適合雨夜柏油路、鐵道結構與工業感建築。',
        '把測光對準畫面中唯一的高光面（積水反光、鐵軌、窗光），讓其餘暗部沉進去張力最強。',
        '搭「135 穿孔底片（照片打黑孔）」或「萊卡 EXIF 框（炭黑底片）」很有獨立攝影集質感。'
      ]
    },
  `;

  // ===== 2. 新增「135 穿孔底片（照片打黑孔／仿舊黑框）」與「萊卡 EXIF 框」渲染引擎＋3:4安全線與輪播切片 =====
  const EXTRA_FRAMES_AND_IG_FUNCS = `
  // =========================================================
  // v5.7 135 穿孔底片相紙（照片打黑孔仿實拍範例圖 ＋ 仿舊非純白黑框）
  // =========================================================
  function fillRoundedRectPath(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr);
    ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  }

  // 繪製底片邊緣真實感 DX 光學條碼（帶微弱乳白暖暈，絕非生硬純白）
  function drawFilmEdgeDxBarcode(ctx, x, y, w, h, seedVal, inkFill, glowCol) {
    if (w < 8 || h < 4) return;
    let s = seedVal | 0;
    const unit = Math.max(1.5, h * 0.16);
    let cx = x;
    ctx.save();
    ctx.fillStyle = inkFill;
    ctx.shadowColor = glowCol;
    ctx.shadowBlur = Math.max(1.5, h * 0.14);

    let stepIdx = 0;
    while (cx < x + w - unit * 1.2) {
      s = (s * 1664525 + 1013904223) | 0;
      const r0 = (s >>> 24) & 0xff;
      const bw = Math.min(((r0 % 2 === 0) ? 1.55 : 0.95) * unit, x + w - cx);
      const isTall = (stepIdx % 3 !== 1);
      const bh = isTall ? h : h * 0.56;
      const by = isTall ? y : y; // 靠上對齊形成真實 DX 齒狀方塊
      ctx.fillRect(cx, by, bw, bh);
      // 偶爾補下方細點增加光學編碼層次
      if (!isTall && (r0 & 4)) {
        ctx.fillRect(cx, y + h * 0.68, bw, h * 0.30);
      }
      cx += bw + unit * (r0 & 1 ? 0.95 : 0.65);
      stepIdx++;
    }
    ctx.restore();
  }

  function wrapSprocket135Frame(photoCanvas, film) {
    const pw = photoCanvas.width;
    const ph = photoCanvas.height;
    const isPunch = state.sprocketMode !== 'dark'; // 預設 'punch' = 照片打黑孔（對齊參考照）

    // 計算真實 35mm 膠捲上下片緣帶高度（橫拍與直拍皆保持端正比例）
    const bandH = isPunch
      ? Math.max(36, Math.round(Math.min(ph * 0.158, pw * 0.185)))
      : Math.max(38, Math.round(Math.min(ph * 0.135, pw * 0.165)));
    const sidePad = isPunch ? 0 : Math.max(10, Math.round(Math.min(pw, ph) * 0.022));

    const outW = isPunch ? pw : pw + sidePad * 2;
    const outH = isPunch ? ph : ph + bandH * 2;

    const out = document.createElement('canvas');
    out.width = outW;
    out.height = outH;
    const ctx = out.getContext('2d');

    const photoX = sidePad;
    const photoY = isPunch ? 0 : bandH;

    if (isPunch) {
      // === 模式 A：照片打黑孔（穿孔全幅曝光，照片滿版延伸穿過齒孔） ===
      ctx.drawImage(photoCanvas, 0, 0);

      // 1. 片緣暗褐顯影微壓邊（保有底下照片細節，模擬實拍穿孔底片上下遮光壓暗）
      const topVig = ctx.createLinearGradient(0, 0, 0, bandH * 1.08);
      topVig.addColorStop(0, 'rgba(20, 10, 8, 0.56)');
      topVig.addColorStop(0.55, 'rgba(24, 12, 10, 0.24)');
      topVig.addColorStop(1, 'rgba(24, 12, 10, 0)');
      ctx.fillStyle = topVig;
      ctx.fillRect(0, 0, outW, bandH * 1.08);

      const botVig = ctx.createLinearGradient(0, outH, 0, outH - bandH * 1.08);
      botVig.addColorStop(0, 'rgba(20, 10, 8, 0.58)');
      botVig.addColorStop(0.55, 'rgba(24, 12, 10, 0.25)');
      botVig.addColorStop(1, 'rgba(24, 12, 10, 0)');
      ctx.fillStyle = botVig;
      ctx.fillRect(0, outH - bandH * 1.08, outW, bandH * 1.08);
    } else {
      // === 模式 B：仿舊黑框（真實炭黑膠捲片基＋微顆粒，絕非死板純黑純白） ===
      fillPaperTexture(ctx, outW, outH, '#12100f', 7);
      ctx.drawImage(photoCanvas, sidePad, bandH);
      // 畫幅內緣微細膠捲槽線
      ctx.strokeStyle = 'rgba(220, 206, 182, 0.08)';
      ctx.lineWidth = Math.max(1, Math.min(pw, ph) * 0.0014);
      ctx.strokeRect(sidePad, bandH, pw, ph);
    }

    // 2. 齒孔幾何參數（對齊 135 膠捲真實長寬比與間距）
    const holeH = Math.max(12, Math.round(bandH * 0.43));
    const holeW = Math.max(9, Math.round(holeH * 0.72));
    const pitch = Math.max(holeW + 10, Math.round(holeW * 2.28));
    const holeR = Math.max(2, Math.round(holeW * 0.24));

    const topHoleY = Math.round(bandH * 0.38);
    const botHoleY = outH - Math.round(bandH * 0.38) - holeH;

    // 3. 孔道紅洋紅光暈帶（參考圖靈魂細節：橫貫齒孔列的紅洋紅片緣光暈）
    if (state.sprocketRed !== 'off') {
      const redAlpha = state.sprocketRed === 'subtle' ? 0.30 : 0.62;
      const drawRedStreak = (centerY) => {
        const halfT = holeH * 0.42;
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const g = ctx.createLinearGradient(0, centerY - halfT, 0, centerY + halfT);
        g.addColorStop(0, 'rgba(255, 24, 72, 0)');
        g.addColorStop(0.32, \`rgba(255, 32, 78, \${(redAlpha * 0.72).toFixed(3)})\`);
        g.addColorStop(0.50, \`rgba(255, 42, 88, \${redAlpha.toFixed(3)})\`);
        g.addColorStop(0.68, \`rgba(255, 32, 78, \${(redAlpha * 0.72).toFixed(3)})\`);
        g.addColorStop(1, 'rgba(255, 24, 72, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, centerY - halfT, outW, halfT * 2);
        // 微微不均勻的光帶亮度變化（模擬真實底片導軌漏光）
        const hMod = ctx.createLinearGradient(0, 0, outW, 0);
        hMod.addColorStop(0, 'rgba(255, 60, 90, 0.22)');
        hMod.addColorStop(0.28, 'rgba(255, 20, 60, 0.04)');
        hMod.addColorStop(0.52, 'rgba(255, 55, 92, 0.25)');
        hMod.addColorStop(0.78, 'rgba(255, 20, 60, 0.05)');
        hMod.addColorStop(1, 'rgba(255, 48, 84, 0.20)');
        ctx.fillStyle = hMod;
        ctx.fillRect(0, centerY - halfT * 0.55, outW, halfT * 1.1);
        ctx.restore();
      };
      drawRedStreak(topHoleY + holeH * 0.5);
      drawRedStreak(botHoleY + holeH * 0.5);
    }

    // 4. 繪製齒孔（照片打黑孔 = 實體暗黑沖孔；仿舊黑框 = 非純白真實燈箱暖象牙孔）
    const numHoles = Math.ceil(outW / pitch) + 1;
    const totalSpan = (numHoles - 1) * pitch + holeW;
    const startX = Math.round((outW - totalSpan) / 2);

    const drawHoleRow = (yPos) => {
      for (let i = 0; i < numHoles; i++) {
        const hx = startX + i * pitch;
        if (hx + holeW < -4 || hx > outW + 4) continue;
        ctx.save();
        fillRoundedRectPath(ctx, hx, yPos, holeW, holeH, holeR);
        if (isPunch) {
          // 照片打黑孔：深炭黑＋極細微孔緣暈影（像真的底片打穿黑孔）
          ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
          ctx.shadowBlur = Math.max(1.5, holeW * 0.09);
          ctx.fillStyle = '#070606';
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = 'rgba(25, 16, 14, 0.55)';
          ctx.lineWidth = Math.max(0.8, holeW * 0.04);
          ctx.stroke();
        } else {
          // 仿舊黑框：絕不用死白 #FFFFFF！改用帶暗房燈箱擴散與暖灰漸層的真實感米灰象牙白
          const hg = ctx.createRadialGradient(
            hx + holeW * 0.5, yPos + holeH * 0.48, holeW * 0.08,
            hx + holeW * 0.5, yPos + holeH * 0.5, holeH * 0.72
          );
          hg.addColorStop(0, '#dbd4c5');
          hg.addColorStop(0.68, '#ccc4b4');
          hg.addColorStop(1, '#b6ae9d');
          ctx.fillStyle = hg;
          ctx.fill();
          // 輕微內暗框模擬膠片厚度陰影
          ctx.strokeStyle = 'rgba(28, 22, 18, 0.45)';
          ctx.lineWidth = Math.max(1, holeW * 0.055);
          ctx.stroke();
        }
        ctx.restore();
      }
    };
    drawHoleRow(topHoleY);
    drawHoleRow(botHoleY);

    // 5. 解析加印項目（仿參考圖：S-400 / 33A / FUJI / 34 / S-400 / 34A / H68）
    const filmCodeRaw = resolveTextField(state.spCode, '');
    const filmCode = (filmCodeRaw || film.code.replace(/^IG\\s+/i, '') || 'S-400').toUpperCase();
    const brandTxt = resolveTextField(state.spBrand, 'FUJI').toUpperCase();
    const frameRaw = resolveTextField(state.spFrame, '');
    const frameNum = parseInt(frameRaw, 10) || Math.max(2, state.frameCount || 34);
    const prevA = \`\${Math.max(1, frameNum - 1)}A\`;
    const curN = String(frameNum);
    const curA = \`\${frameNum}A\`;
    const tailTxt = resolveTextField(state.spTail, 'H68').toUpperCase();
    const bgmTxt = resolveTextField(state.spBgm, '');

    // 仿舊暖乳白底片乳劑印字色（不死白、帶柔和琥珀背印光暈）
    const inkWarm = 'rgba(232, 221, 198, 0.87)';
    const inkStrong = 'rgba(240, 232, 214, 0.92)';
    const glowWarm = 'rgba(228, 162, 82, 0.48)';

    // 上方片緣加印（0 .. topHoleY 之間）
    const topTextY = Math.round(topHoleY * 0.54);
    const fSmall = Math.max(9, Math.round(bandH * 0.195));
    const fBig = Math.max(12, Math.round(bandH * 0.275));

    ctx.save();
    ctx.textBaseline = 'middle';
    ctx.shadowColor = glowWarm;
    ctx.shadowBlur = Math.max(2, bandH * 0.07);

    const topItems = [
      { x: 0.065, txt: filmCode, big: false },
      { x: 0.225, txt: prevA, big: false },
      { x: 0.370, txt: brandTxt, big: false },
      { x: 0.515, txt: curN, big: true },
      { x: 0.660, txt: filmCode, big: false },
      { x: 0.805, txt: curA, big: false },
      { x: 0.945, txt: tailTxt, big: false }
    ];
    topItems.forEach((it) => {
      if (!it.txt) return;
      ctx.fillStyle = it.big ? inkStrong : inkWarm;
      ctx.font = makeFontStr(it.big ? 700 : 600, it.big ? fBig : fSmall, true);
      ctx.textAlign = 'center';
      drawSpacedText(ctx, it.txt, outW * it.x, topTextY, (it.big ? fBig : fSmall) * 0.08, outW * 0.15);
    });
    ctx.restore();

    // 6. 下方片緣加印（botHoleY + holeH .. outH：DX 光學條碼穿插 →33A / 34 / →34A）
    const botZoneTop = botHoleY + holeH + Math.max(2, Math.round(bandH * 0.05));
    const botZoneH = Math.max(10, outH - botZoneTop - Math.max(2, Math.round(bandH * 0.05)));
    const botCenterY = botZoneTop + botZoneH * 0.52;

    if (state.spDxBarcode) {
      // 四段 DX 光學條碼＋三組箭頭格號（完整重現參考圖底部節奏）
      drawFilmEdgeDxBarcode(ctx, outW * 0.015, botZoneTop, outW * 0.155, botZoneH, 1021 + frameNum, inkWarm, glowWarm);
      drawFilmEdgeDxBarcode(ctx, outW * 0.275, botZoneTop, outW * 0.195, botZoneH, 2049 + frameNum, inkWarm, glowWarm);
      drawFilmEdgeDxBarcode(ctx, outW * 0.555, botZoneTop, outW * 0.205, botZoneH, 3087 + frameNum, inkWarm, glowWarm);
      drawFilmEdgeDxBarcode(ctx, outW * 0.855, botZoneTop, outW * 0.130, botZoneH, 4123 + frameNum, inkWarm, glowWarm);
    }

    ctx.save();
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.shadowColor = glowWarm;
    ctx.shadowBlur = Math.max(2, bandH * 0.07);

    ctx.fillStyle = inkWarm;
    ctx.font = makeFontStr(600, fSmall, true);
    drawSpacedText(ctx, \`→\${prevA}\`, outW * 0.222, botCenterY, fSmall * 0.05, outW * 0.11);

    ctx.fillStyle = inkStrong;
    ctx.font = makeFontStr(700, fBig, true);
    drawSpacedText(ctx, curN, outW * 0.515, botCenterY, fBig * 0.06, outW * 0.09);

    ctx.fillStyle = inkWarm;
    ctx.font = makeFontStr(600, fSmall, true);
    drawSpacedText(ctx, \`→\${curA}\`, outW * 0.808, botCenterY, fSmall * 0.05, outW * 0.11);
    ctx.restore();

    // 7. 選填音樂／備註細字（自然壓印於下齒孔上方右側，不遮主體、同色系仿舊乳白）
    if (bgmTxt) {
      const fMeta = getActiveFont();
      const bgmSize = Math.max(10, Math.round(Math.min(outW, outH) * 0.020));
      ctx.save();
      ctx.font = makeFontStr(fMeta.weightSub, bgmSize, false);
      ctx.fillStyle = 'rgba(235, 226, 206, 0.88)';
      ctx.shadowColor = 'rgba(10, 8, 6, 0.72)';
      ctx.shadowBlur = Math.max(3, bgmSize * 0.35);
      ctx.textAlign = 'right';
      ctx.textBaseline = 'bottom';
      const bgmY = (isPunch ? botHoleY : bandH + ph) - Math.max(6, Math.round(bandH * 0.12));
      drawSpacedText(ctx, bgmTxt, outW - Math.max(14, Math.round(outW * 0.032)), bgmY, bgmSize * 0.05, outW * 0.62);
      ctx.restore();
    }

    // 日期章安全蓋於有效畫面區內（閃開上下齒孔列）
    const safeTop = isPunch ? bandH : bandH;
    const safeH = isPunch ? Math.max(1, outH - bandH * 2) : ph;
    maybeStampInRect(ctx, photoX, safeTop, pw, safeH);

    return {
      canvas: out,
      meta: { canvasW: outW, canvasH: outH, photoRect: { x: photoX, y: safeTop, w: pw, h: safeH }, collageRects: [] }
    };
  }

  // =========================================================
  // v5.7 萊卡 EXIF 相紙框（暖白棉紙 / 炭黑底片 ＋ 地點 / 焦段日期 / Spotify 曲名條）
  // =========================================================
  function wrapLeicaExifFrame(photoCanvas, film) {
    const pw = photoCanvas.width;
    const ph = photoCanvas.height;
    const base = Math.min(pw, ph);
    const fMeta = getActiveFont();
    const isDark = state.exifTone === 'dark';

    const padSide = Math.round(base * 0.048);
    const padTop = Math.round(base * 0.046);
    const padBot = Math.round(base * 0.145);

    const out = document.createElement('canvas');
    out.width = pw + padSide * 2;
    out.height = ph + padTop + padBot;
    const ctx = out.getContext('2d');

    fillPaperTexture(ctx, out.width, out.height, isDark ? '#151616' : '#f2efe7', isDark ? 5 : 6);
    ctx.drawImage(photoCanvas, padSide, padTop);
    maybeStampInRect(ctx, padSide, padTop, pw, ph);

    ctx.strokeStyle = isDark ? 'rgba(235, 228, 214, 0.12)' : 'rgba(28, 26, 22, 0.10)';
    ctx.lineWidth = Math.max(1, base * 0.0014);
    ctx.strokeRect(padSide, padTop, pw, ph);

    const locTxt = resolveTextField(state.exifLoc, 'KYOTO · JAPAN');
    const lensTxt = resolveTextField(state.exifLens, '50mm');
    const dateStr = formatPaperDate(state.dateText);
    const subLeft = [lensTxt, film.code, dateStr].filter(Boolean).join(' · ');
    const bgmTxt = resolveTextField(state.exifBgm, '');

    const titleSz = Math.max(11, Math.round(base * 0.023));
    const subSz = Math.max(9, Math.round(base * 0.0155));
    const y1 = padTop + ph + padBot * 0.38;
    const y2 = padTop + ph + padBot * 0.72;

    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillStyle = isDark ? '#eae4d8' : '#1c1e21';
    ctx.font = makeFontStr(fMeta.weightTitle, titleSz, false);
    if (locTxt) drawSpacedText(ctx, locTxt, padSide, y1, titleSz * fMeta.trackTitle * 0.7, pw * 0.56);

    ctx.fillStyle = isDark ? '#989388' : '#6c6a63';
    ctx.font = makeFontStr(500, subSz, true);
    drawSpacedText(ctx, subLeft, padSide, y2, subSz * 0.08, pw * 0.72);

    if (bgmTxt) {
      ctx.textAlign = 'right';
      ctx.fillStyle = isDark ? '#e69467' : '#b54a28';
      ctx.font = makeFontStr(fMeta.weightSub, Math.max(10, Math.round(base * 0.018)), false);
      drawSpacedText(ctx, bgmTxt, out.width - padSide, y1, subSz * 0.06, pw * 0.44);
    }

    // 經典萊卡小紅點（低飽和暖朱紅，不刺眼）
    const dotR = Math.max(3, Math.round(base * 0.0052));
    ctx.fillStyle = '#c83b23';
    ctx.beginPath();
    ctx.arc(out.width - padSide - dotR, y2, dotR, 0, Math.PI * 2);
    ctx.fill();

    return {
      canvas: out,
      meta: { canvasW: out.width, canvasH: out.height, photoRect: { x: padSide, y: padTop, w: pw, h: ph }, collageRects: [] }
    };
  }

  // =========================================================
  // v5.7 2026 IG 3:4 首頁安全線與 2/3 格輪播預覽切線
  // =========================================================
  function updateIgGuidesOverlay() {
    const ov = document.getElementById('igSafeOverlay');
    if (!ov) return;
    ov.textContent = '';
    if (!state.slots[0] || state.comparing) {
      ov.classList.add('hidden');
      return;
    }
    if (state.crop === 'pano2' || state.crop === 'pano3') {
      const slides = state.crop === 'pano3' ? 3 : 2;
      ov.classList.remove('hidden');
      for (let i = 1; i < slides; i++) {
        const ln = document.createElement('div');
        ln.className = 'ig-cut-line';
        ln.style.left = \`\${(i / slides) * 100}%\`;
        ov.appendChild(ln);
      }
      const badge = document.createElement('div');
      badge.className = 'ig-safe-badge';
      badge.textContent = \`無縫 \${slides} 格輪播預覽（出片自動切 \${slides} 張）\`;
      ov.appendChild(badge);
      return;
    }
    if (state.igSafe34) {
      ov.classList.remove('hidden');
      const mL = document.createElement('div'); mL.className = 'ig-safe-mask-l';
      const mR = document.createElement('div'); mR.className = 'ig-safe-mask-r';
      const badge = document.createElement('div'); badge.className = 'ig-safe-badge';
      badge.textContent = 'IG 3:4 首頁安全區（紅邊於 4:5 縮圖會裁切）';
      ov.append(mL, mR, badge);
      return;
    }
    ov.classList.add('hidden');
  }

  // 無縫 2/3 格輪播切片匯出（純本機 Canvas 切片並立即釋放記憶體）
  async function exportSeamlessCarousel(fullCanvas, slides, film) {
    const sw = Math.round(fullCanvas.width / slides);
    const sh = fullCanvas.height;
    const stampClean = formatPaperDate(state.dateText).replace(/\\./g, '');
    const items = [];
    for (let i = 0; i < slides; i++) {
      const sl = document.createElement('canvas');
      sl.width = sw;
      sl.height = sh;
      sl.getContext('2d').drawImage(fullCanvas, i * sw, 0, sw, sh, 0, 0, sw, sh);
      const blob = await new Promise((res) => sl.toBlob((b) => res(b), 'image/jpeg', 0.93));
      sl.width = 0; sl.height = 0;
      if (blob) {
        items.push({ blob, fileName: \`Darkroom_\${film.id}_slide\${i + 1}of\${slides}_\${stampClean}.jpg\` });
      }
    }
    return { items, sw, sh };
  }
  `;

    function safeReplace(code, anchor, repl, label) {
    const matched = typeof anchor === 'string' ? code.includes(anchor) : anchor.test(code);
    if (!matched) {
      throw new Error('anchor_missing:' + label);
    }
    return code.replace(anchor, () => repl);
  }

  function patchAppSource(src) {
    let code = src;

    // 1. 注入 8 款 IG 2026 濾鏡與小抄至 FILMS 陣列
    const filmAnchor = '// --- 韓系奶霜底片 (korean) ---';
    code = safeReplace(code, filmAnchor, IG_FILMS_SNIPPET + '\n    ' + filmAnchor, 'films');

    // 2. buildFilmWheel 補上 IG26 徽章
    code = safeReplace(
      code,
      /else\s+if\s*\(\s*film\.category\s*===\s*'korean'\s*\)\s*tagHtml\s*=\s*'<span class="fc-tag kr">KR<\/span>';/,
      "else if (film.category === 'korean') tagHtml = '<span class=\"fc-tag kr\">KR</span>';\n      else if (film.category === 'ig2026') tagHtml = '<span class=\"fc-tag ig26\">IG26</span>';",
      'wheel'
    );

    // 3. updateFilmHeaderAndTips 補上 IG 2026 小抄標題
    code = safeReplace(
      code,
      /else\s+if\s*\(\s*film\.category\s*===\s*'korean'\s*\)\s*\{/,
      "else if (film.category === 'ig2026') {\n      elTipsKicker.textContent = 'IG 2026 TREND / 2026 IG 主流濾鏡小抄';\n      elTipsFilmHeading.textContent = '這捲 2026 IG 濾鏡怎麼拍最出片';\n    } else if (film.category === 'korean') {",
      'tips'
    );

    // 4. FRAME_LABELS 加入 sprocket & exif
    code = safeReplace(
      code,
      /bluenote\s*:\s*'Blue Note'/,
      "bluenote: 'Blue Note',\n    sprocket: '135穿孔底片',\n    exif: '萊卡EXIF'",
      'frame_labels'
    );

    // 5. state 與 PERSIST_KEYS 加入 135 穿孔／萊卡 EXIF／IG 安全線狀態
    code = safeReplace(
      code,
      /bnCat\s*:\s*'BLP 4018'\s*,/,
      `bnCat: 'BLP 4018',
    sprocketMode: 'punch',
    sprocketRed: 'full',
    spDxBarcode: true,
    spCode: '',
    spBrand: 'FUJI',
    spFrame: '34',
    spTail: 'H68',
    spBgm: '',
    exifTone: 'warm',
    exifLoc: 'KYOTO · MAIZURU',
    exifLens: '50mm',
    exifBgm: '',
    igSafe34: false,`,
      'state_fields'
    );

    code = safeReplace(
      code,
      /'bnTheme'\s*,\s*'bnCat'\s*,\s*'kansaiStamp'/,
      "'bnTheme', 'bnCat', 'kansaiStamp', 'sprocketMode', 'sprocketRed', 'spDxBarcode', 'spBrand', 'spTail', 'exifTone', 'exifLoc', 'exifLens'",
      'persist_keys'
    );

    // 6. DOM 參照注入（在 elToast 之前）
    code = safeReplace(
      code,
      /const\s+elToast\s*=\s*\$\('toast'\);/,
      `const elOptSprocketRow = $('optSprocketRow');
  const elOptExifRow = $('optExifRow');
  const elFieldsSprocket = $('fieldsSprocket');
  const elFieldsExif = $('fieldsExif');
  const elSpDxToggle = $('spDxToggle');
  const elSpCodeInput = $('spCodeInput');
  const elSpBrandInput = $('spBrandInput');
  const elSpFrameInput = $('spFrameInput');
  const elSpTailInput = $('spTailInput');
  const elSpBgmInput = $('spBgmInput');
  const elExifLocInput = $('exifLocInput');
  const elExifLensInput = $('exifLensInput');
  const elExifBgmInput = $('exifBgmInput');
  const elIgSafe34Toggle = $('igSafe34Toggle');
  const elToast = $('toast');`,
      'dom_refs'
    );

    // 7. syncAllUIFromState 同步新控制項狀態
    code = safeReplace(
      code,
      /elBnCatInput\.value\s*=\s*state\.bnCat;/,
      `elBnCatInput.value = state.bnCat;
    document.querySelectorAll('.seg-btn[data-spmode]').forEach((b) => b.classList.toggle('active', b.dataset.spmode === state.sprocketMode));
    document.querySelectorAll('.seg-btn[data-spred]').forEach((b) => b.classList.toggle('active', b.dataset.spred === state.sprocketRed));
    document.querySelectorAll('.seg-btn[data-exiftone]').forEach((b) => b.classList.toggle('active', b.dataset.exiftone === state.exifTone));
    if (elSpDxToggle) elSpDxToggle.checked = !!state.spDxBarcode;
    if (elSpCodeInput) elSpCodeInput.value = state.spCode;
    if (elSpBrandInput) elSpBrandInput.value = state.spBrand;
    if (elSpFrameInput) elSpFrameInput.value = state.spFrame;
    if (elSpTailInput) elSpTailInput.value = state.spTail;
    if (elSpBgmInput) elSpBgmInput.value = state.spBgm;
    if (elExifLocInput) elExifLocInput.value = state.exifLoc;
    if (elExifLensInput) elExifLensInput.value = state.exifLens;
    if (elExifBgmInput) elExifBgmInput.value = state.exifBgm;
    if (elIgSafe34Toggle) elIgSafe34Toggle.checked = !!state.igSafe34;`,
      'sync_ui'
    );

    // 8. initUI 綁定新控制項事件
    code = safeReplace(
      code,
      /elExportBtn\.addEventListener\('click',\s*exportHighRes\);/,
      `// v5.7 135 穿孔底片、萊卡 EXIF 框與 IG 3:4 安全線事件綁定
    document.querySelectorAll('.seg-btn[data-spmode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(5);
        document.querySelectorAll('.seg-btn[data-spmode]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.sprocketMode = btn.dataset.spmode;
        schedulePersistLast();
        scheduleRender(false);
      });
    });
    document.querySelectorAll('.seg-btn[data-spred]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(5);
        document.querySelectorAll('.seg-btn[data-spred]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.sprocketRed = btn.dataset.spred;
        schedulePersistLast();
        scheduleRender(false);
      });
    });
    if (elSpDxToggle) elSpDxToggle.addEventListener('change', () => { state.spDxBarcode = elSpDxToggle.checked; schedulePersistLast(); scheduleRender(false); });
    document.querySelectorAll('.seg-btn[data-exiftone]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(5);
        document.querySelectorAll('.seg-btn[data-exiftone]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.exifTone = btn.dataset.exiftone;
        schedulePersistLast();
        scheduleRender(false);
      });
    });
    [
      [elSpCodeInput, 'spCode', false], [elSpBrandInput, 'spBrand', true],
      [elSpFrameInput, 'spFrame', false], [elSpTailInput, 'spTail', true],
      [elSpBgmInput, 'spBgm', false],
      [elExifLocInput, 'exifLoc', true], [elExifLensInput, 'exifLens', true], [elExifBgmInput, 'exifBgm', false]
    ].forEach(([inp, key, persist]) => {
      if (!inp) return;
      inp.addEventListener('input', () => {
        ensureFontReady(state.fontStyle, false);
        state[key] = inp.value;
        if (persist) schedulePersistLast();
        scheduleRender(false);
      });
    });
    if (elIgSafe34Toggle) {
      elIgSafe34Toggle.addEventListener('change', () => {
        state.igSafe34 = elIgSafe34Toggle.checked;
        updateIgGuidesOverlay();
      });
    }
    elExportBtn.addEventListener('click', exportHighRes);`,
      'init_ui'
    );

    // 9. syncFrameControlVisibility 顯示新相紙選項與加印文字欄位
    code = safeReplace(
      code,
      /elOptBlueNoteRow\.classList\.toggle\('hidden',\s*f\s*!==\s*'bluenote'\);/,
      `elOptBlueNoteRow.classList.toggle('hidden', f !== 'bluenote');
    if (elOptSprocketRow) elOptSprocketRow.classList.toggle('hidden', f !== 'sprocket');
    if (elOptExifRow) elOptExifRow.classList.toggle('hidden', f !== 'exif');`,
      'sync_frame_opt'
    );
    code = safeReplace(
      code,
      /elFieldsBlueNote\.classList\.toggle\('hidden',\s*f\s*!==\s*'bluenote'\);/,
      `elFieldsBlueNote.classList.toggle('hidden', f !== 'bluenote');
    if (elFieldsSprocket) elFieldsSprocket.classList.toggle('hidden', f !== 'sprocket');
    if (elFieldsExif) elFieldsExif.classList.toggle('hidden', f !== 'exif');`,
      'sync_frame_fields'
    );

    // 10. applyGeometry 支援 3:4 IG / 2格輪播 (8:5) / 3格輪播 (12:5)
    code = safeReplace(
      code,
      /const\s+ratios\s*=\s*\{\s*'3:2'\s*:\s*3\s*\/\s*2,\s*'4:5'\s*:\s*4\s*\/\s*5,\s*'1:1'\s*:\s*1\s*\};/,
      "const ratios = { '3:2': 3 / 2, '4:5': 4 / 5, '3:4': 3 / 4, '1:1': 1, 'pano2': 8 / 5, 'pano3': 12 / 5 };",
      'ratios'
    );

    // 11. composeWithFrame 掛載 sprocket & exif
    code = safeReplace(
      code,
      /case\s+'bluenote'\s*:\s*return\s+applyKansaiStampIfAny\(wrapBlueNoteCover\(gradedMain,\s*film\)\);/,
      `case 'bluenote':
        return applyKansaiStampIfAny(wrapBlueNoteCover(gradedMain, film));
      case 'sprocket':
        return applyKansaiStampIfAny(wrapSprocket135Frame(gradedMain, film));
      case 'exif':
        return applyKansaiStampIfAny(wrapLeicaExifFrame(gradedMain, film));`,
      'compose_frame'
    );

    // 12. renderPreview 更新 IG 安全線與輪播切線（含按住看原圖時隱藏）
    code = safeReplace(
      code,
      /updateFocusOverlayVisual\(\);\s*return;/,
      `updateFocusOverlayVisual();
      updateIgGuidesOverlay();
      return;`,
      'render_compare_guides'
    );
    code = safeReplace(
      code,
      /lastLayoutMeta\s*=\s*composed\.meta;\s*updateFocusOverlayVisual\(\);/,
      `lastLayoutMeta = composed.meta;
    updateFocusOverlayVisual();
    updateIgGuidesOverlay();`,
      'render_guides'
    );

    // 13. exportHighRes 支援 2格／3格輪播自動高畫質切片（2160/3240 寬度）與多圖分享／下載
    code = safeReplace(
      code,
      /const\s+hiMainBase\s*=\s*createResizedCanvas\(state\.slots\[0\]\.source,\s*isCollage\s*\?\s*1500\s*:\s*2400\);/,
      `const hiMaxEdge = isCollage ? 1500 : (effCrop === 'pano3' ? 3240 : effCrop === 'pano2' ? 2160 : 2400);
        const hiMainBase = createResizedCanvas(state.slots[0].source, hiMaxEdge);`,
      'export_max_edge'
    );

    code = safeReplace(
      code,
      /result\.canvas\.toBlob\(\(blob\)\s*=>\s*\{/,
      `if ((effCrop === 'pano2' || effCrop === 'pano3') && !isCollage) {
          const slides = effCrop === 'pano3' ? 3 : 2;
          const filmNow = getActiveFilm();
          exportSeamlessCarousel(result.canvas, slides, filmNow).then(({ items, sw, sh }) => {
            elExportBtn.disabled = false;
            if (!items.length) { showToast('切片匯出失敗'); return; }
            state.frameCount = state.frameCount > 1 ? state.frameCount - 1 : 27;
            localStorage.setItem('kd_frame_counter', String(state.frameCount));
            elFrameCounter.textContent = String(state.frameCount).padStart(2, '0');
            pendingExport = { blob: items[0].blob, fileName: items[0].fileName, multiItems: items };
            let canMultiShare = false;
            try {
              const fArr = items.map((it) => new File([it.blob], it.fileName, { type: 'image/jpeg' }));
              canMultiShare = !!(navigator.share && (!navigator.canShare || navigator.canShare({ files: fArr })));
            } catch (_) {}
            if (canMultiShare) {
              const kb = Math.round(items.reduce((a, b) => a + b.blob.size, 0) / 1024);
              elExportMetaTitle.textContent = \`無縫 \${slides} 格輪播（每格 \${sw}×\${sh} · 共 \${kb} KB）\`;
              elNativeShareBtn.classList.remove('hidden');
              elExportSheet.classList.remove('hidden');
              elExportSheet.setAttribute('aria-hidden', 'false');
            } else {
              items.forEach((it, idx) => setTimeout(() => triggerBlobDownload(it.blob, it.fileName), idx * 320));
              showToast(\`沖印完成，已下載 \${slides} 張無縫輪播切片\`);
            }
          });
          return;
        }
        result.canvas.toBlob((blob) => {`,
      'export_pano'
    );

    code = safeReplace(
      code,
      /elDirectDownloadBtn\.addEventListener\('click',\s*\(\)\s*=>\s*\{\s*if\s*\(!pendingExport\)\s*return;\s*triggerBlobDownload\(pendingExport\.blob,\s*pendingExport\.fileName\);/,
      `elDirectDownloadBtn.addEventListener('click', () => {
      if (!pendingExport) return;
      if (pendingExport.multiItems && pendingExport.multiItems.length) {
        pendingExport.multiItems.forEach((it, idx) => setTimeout(() => triggerBlobDownload(it.blob, it.fileName), idx * 320));
      } else {
        triggerBlobDownload(pendingExport.blob, pendingExport.fileName);
      }`,
      'direct_dl_multi'
    );

    code = safeReplace(
      code,
      /const\s+file\s*=\s*new\s+File\(\[pendingExport\.blob\],\s*pendingExport\.fileName,\s*\{\s*type:\s*'image\/jpeg'\s*\}\);\s*if\s*\(navigator\.share\s*&&\s*\(!navigator\.canShare\s*\|\|\s*navigator\.canShare\(\{\s*files:\s*\[file\]\s*\}\)\)\)\s*\{\s*await\s+navigator\.share\(\{\s*files:\s*\[file\],/,
      `const files = (pendingExport.multiItems && pendingExport.multiItems.length)
          ? pendingExport.multiItems.map((it) => new File([it.blob], it.fileName, { type: 'image/jpeg' }))
          : [new File([pendingExport.blob], pendingExport.fileName, { type: 'image/jpeg' })];
        if (navigator.share && (!navigator.canShare || navigator.canShare({ files }))) {
          await navigator.share({
            files,`,
      'native_share_multi'
    );

    // 14. 注入新相紙與輔助線函式（插在 if ('serviceWorker' in navigator) 之前）
    const swAnchor = "if ('serviceWorker' in navigator)";
    code = safeReplace(code, swAnchor, EXTRA_FRAMES_AND_IG_FUNCS + '\n  ' + swAnchor, 'inject_funcs');

    return code;
  }

  // 啟動載入流程：讀取原版 ./app.js → 套用原生併入修補 → 執行
  fetch('./app.js')
    .then((resp) => {
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      return resp.text();
    })
    .then((rawJs) => {
      const merged = patchAppSource(rawJs);
      const s = document.createElement('script');
      s.textContent = merged;
      document.body.appendChild(s);
    })
    .catch((err) => {
      console.error('[QuickSnap v5.7] 原生整合載入失敗，退回原版 app.js：', err);
      const fb = document.createElement('script');
      fb.src = './app.js';
      document.body.appendChild(fb);
    });
})();
