(() => {
  'use strict';

  // =========================================================
  // 十二捲底片：7 捲日常流行底片 + 5 捲攝影師藝術風格
  // =========================================================
  const FILMS = [
    // --- 日常底片 (daily) ---
    {
      id: 'quicksnap400',
      category: 'daily',
      code: 'QS 400',
      label: 'FUJICOLOR 400',
      name: '写ルンです日常',
      accent: '#0b5d44',
      defaultGrain: 22,
      halation: 0,
      pastelBloom: 0,
      coarseGrain: false,
      vignette: 0.16,
      grade: {
        lift: 10, contrast: 1.06, sat: 0.96,
        rGain: 1.01, gGain: 1.02, bGain: 0.99,
        shR: -4, shG: 7, shB: 5,
        hiR: 4, hiG: 2, hiB: -5,
        mono: false
      },
      tips: [
        '順光或微陰天最穩，主體距離至少 1 公尺以上，像真的即可拍一樣放輕鬆構圖。',
        '拍白牆、天空或淺色招牌時，手機測光往下微調 -0.3 EV，青綠色陰影會更自然。',
        '保留一點前景雜物（路標、電線、杯緣），日常隨手拍的生活氣息最對味。'
      ]
    },
    {
      id: 'classicneg',
      category: 'daily',
      code: 'CL NEG',
      label: 'CLASSIC NEG 400',
      name: '經典負片街拍',
      accent: '#b84a2c',
      defaultGrain: 24,
      halation: 0,
      pastelBloom: 0,
      coarseGrain: false,
      vignette: 0.18,
      grade: {
        lift: 6, contrast: 1.18, sat: 0.90,
        rGain: 1.05, gGain: 0.99, bGain: 0.96,
        shR: -9, shG: 3, shB: 10,
        hiR: 12, hiG: 3, hiB: -9,
        redShift: 0.08,
        mono: false
      },
      tips: [
        '拍前點螢幕把手機曝光往下拉 -0.3 至 -0.7 EV，經典負片的硬朗反差與暗部青調才會出來。',
        '紅、橘、木頭、磚牆與陰天柏油路是最容易出片的配色組合。',
        '盡量抓有明確受光面與陰影面的角度，避開正中午完全平坦的死白光。'
      ]
    },
    {
      id: 'grpositive',
      category: 'daily',
      code: 'GR POS',
      label: 'POSITIVE FILM',
      name: '正片街拍反差',
      accent: '#3e4441',
      defaultGrain: 15,
      halation: 0,
      pastelBloom: 0,
      coarseGrain: false,
      vignette: 0.22,
      grade: {
        lift: -5, contrast: 1.24, sat: 1.10,
        rGain: 1.01, gGain: 1.00, bGain: 1.03,
        shR: -5, shG: -2, shB: 4,
        hiR: 2, hiG: 1, hiB: 0,
        mono: false
      },
      tips: [
        '專挑強烈斜射光、建築幾何陰影、深夜巷弄或質感明確的咖啡杯與餐點。',
        '對準畫面上最亮的那塊區域測光，讓暗部放心沉下去，不必急著把暗部全部救亮。',
        '站近一點用 28mm（手機原生 1x）帶出臨場感，構圖越俐落越有張力。'
      ]
    },
    {
      id: 'airyday',
      category: 'daily',
      code: 'AIRY 160',
      label: 'AIRY DAY 160',
      name: '日系空氣清透',
      accent: '#4a8ea3',
      defaultGrain: 10,
      halation: 0,
      pastelBloom: 0,
      coarseGrain: false,
      vignette: 0.05,
      grade: {
        lift: 14, contrast: 0.91, sat: 0.88,
        rGain: 0.99, gGain: 1.02, bGain: 1.06,
        shR: -6, shG: 5, shB: 13,
        hiR: 3, hiG: 4, hiB: 6,
        deYellow: 0.16,
        mono: false
      },
      tips: [
        '適合晴天順光、海邊、雪地、白牆或大面積天空，拍攝時曝光可比平常亮 +0.3 EV。',
        '構圖刻意多留 1/3 以上的留白（天空、海面或乾淨牆面），畫面才會有呼吸感。',
        '搭配些微黑柔焦（15–25）能把手機過硬的邊緣銳化收掉，光感更柔和。'
      ]
    },
    {
      id: 'night800t',
      category: 'daily',
      code: '800T',
      label: 'TUNGSTEN 800T',
      name: '霓虹電影夜景',
      accent: '#2c6878',
      defaultGrain: 28,
      halation: 0.65,
      pastelBloom: 0,
      coarseGrain: false,
      vignette: 0.20,
      grade: {
        lift: 5, contrast: 1.12, sat: 1.04,
        rGain: 0.93, gGain: 1.02, bGain: 1.11,
        shR: -12, shG: 5, shB: 16,
        hiR: 12, hiG: 4, hiB: -6,
        mono: false
      },
      tips: [
        '鎖定發光招牌、自動販賣機、車尾燈或雨後積水路面，橘紅光暈會自動在高光處暈開。',
        '手機拍夜景前先點亮部壓低曝光，別讓招牌白成一片死塊，色彩才會留住。',
        '手肘靠緊身體或借靠欄杆穩定半秒，避開手機夜景模式拉得太亮的假白效果。'
      ]
    },
    {
      id: 'gold200',
      category: 'daily',
      code: 'GOLD 200',
      label: 'GOLD 200',
      name: '午後暖陽日常',
      accent: '#c48a2b',
      defaultGrain: 18,
      halation: 0,
      pastelBloom: 0,
      coarseGrain: false,
      vignette: 0.12,
      grade: {
        lift: 7, contrast: 1.07, sat: 1.05,
        rGain: 1.07, gGain: 1.02, bGain: 0.91,
        shR: 4, shG: 1, shB: -5,
        hiR: 14, hiG: 8, hiB: -10,
        mono: false
      },
      tips: [
        '下午三點到日落前的側逆光最迷人，木造建築、神社鳥居、人像膚色都很討喜。',
        '如果現場燈光已經很黃，進「暗房微調」把色溫往冷拉一點（-10～-20）會更耐看。',
        '搭配沖印相紙與石英日期章，最像翻出相簿裡的旅行舊照。'
      ]
    },
    {
      id: 'acrosmono',
      category: 'daily',
      code: 'ACROS',
      label: 'ACROS 100 II',
      name: '細銀鹽黑白',
      accent: '#767a78',
      defaultGrain: 20,
      halation: 0,
      pastelBloom: 0,
      coarseGrain: false,
      vignette: 0.18,
      grade: {
        lift: 2, contrast: 1.22, sat: 0,
        rGain: 1, gGain: 1, bGain: 1,
        shR: 0, shG: 0, shB: 0,
        hiR: 0, hiG: 0, hiB: 0,
        mono: true,
        sCurve: 0.35
      },
      tips: [
        '當現場燈色很雜（日光燈混霓虹燈）或雨天灰濛濛不好調色時，直接切這捲最安全。',
        '把注意力從顏色轉移到「明暗形狀、線條引導、人物剪影與雨滴反光」。',
        '略微拉高「去霧對比（+15～+30）」能讓建築石材與陰影質地更立體。'
      ]
    },

    // --- 攝影師藝術風格 (artist) ---
    {
      id: 'hamada',
      category: 'artist',
      code: 'HAMADA',
      label: 'PORTRA AIRY / H.H.',
      name: '濱田英明・溫柔青光',
      accent: '#6fa3b5',
      defaultGrain: 12,
      halation: 0,
      pastelBloom: 0.14,
      coarseGrain: false,
      vignette: 0.05,
      grade: {
        lift: 14, contrast: 0.93, sat: 0.91,
        rGain: 1.02, gGain: 1.03, bGain: 1.04,
        shR: -8, shG: 5, shB: 13,
        hiR: 8, hiG: 5, hiB: -2,
        deYellow: 0.15,
        mono: false
      },
      tips: [
        '參考濱田英明中片幅 Portra 氣息：退一步用 2x 焦段拍，讓人或物件安靜待在環境裡，不要靠太近壓迫畫面。',
        '抓柔和順側光並稍微提亮 +0.3 EV，奶油般的膚色與清透青調陰影會自然浮出來。',
        '特別適合配「歌詞明信片」與「細明宋體」，安靜耐看像日系寫真集內頁。'
      ]
    },
    {
      id: 'kawauchi',
      category: 'artist',
      code: 'KAWAUCHI',
      label: '6X6 PASTEL / R.K.',
      name: '川內倫子・微光詩意',
      accent: '#b89fb5',
      defaultGrain: 11,
      halation: 0,
      pastelBloom: 0.48,
      coarseGrain: false,
      vignette: 0.03,
      grade: {
        lift: 20, contrast: 0.85, sat: 0.84,
        rGain: 1.04, gGain: 1.04, bGain: 1.06,
        shR: 4, shG: 8, shB: 15,
        hiR: 13, hiG: 10, hiB: 13,
        deYellow: 0.12,
        mono: false
      },
      tips: [
        '參考川內倫子的逆光高調微光：專拍水面反光、窗紗、花瓣、泡泡、煙霧或陽光透進餐具的瞬間。',
        '進「暗房微調」切到 `1:1` 正方形裁切，最能還原她用 6x6 雙眼相機看世界的靜謐節奏。',
        '別怕亮部稍微溢光，淡淡的粉霧感正是這捲濾鏡的靈魂。'
      ]
    },
    {
      id: 'moriyama',
      category: 'artist',
      code: 'MORIYAMA',
      label: 'PROVOKED BW / D.M.',
      name: '森山大道・粗粒街頭',
      accent: '#2b2d2c',
      defaultGrain: 56,
      halation: 0,
      pastelBloom: 0,
      coarseGrain: true,
      vignette: 0.34,
      grade: {
        lift: -16, contrast: 1.62, sat: 0,
        rGain: 1, gGain: 1, bGain: 1,
        shR: 0, shG: 0, shB: 0,
        hiR: 0, hiG: 0, hiB: 0,
        mono: true,
        sCurve: 0.68
      },
      tips: [
        '參考森山大道「粗粒、搖晃、失焦」美學：別追求工整水平，邊走邊低腰盲拍或稍微傾斜更有街頭心跳感。',
        '專挑鐵網、柏油路斑馬線、潮濕暗巷、電線桿海報與擦肩而過的人影。',
        '本捲內建 2x2 粗銀鹽團塊顆粒與重黑反差，配 `35mm 黑邊` 特別像暗房直接放大出來的銀鹽印樣。'
      ]
    },
    {
      id: 'leiter',
      category: 'artist',
      code: 'LEITER',
      label: 'KODACHROME / S.L.',
      name: '索爾萊特・雨色油畫',
      accent: '#a8422d',
      defaultGrain: 22,
      halation: 0,
      pastelBloom: 0.10,
      coarseGrain: false,
      vignette: 0.26,
      grade: {
        lift: -4, contrast: 1.18, sat: 1.07,
        rGain: 1.05, gGain: 0.99, bGain: 0.97,
        shR: -10, shG: 2, shB: 11,
        hiR: 15, hiG: 7, hiB: -12,
        richReds: 0.24,
        mono: false
      },
      tips: [
        '參考索爾·萊特的構圖與色塊：刻意找霧氣玻璃、雨滴車窗、柱子或撐傘路人當前景，遮掉畫面 1/3 到一半。',
        '手機切 2x 或 3x 長焦壓縮景深，把紅計程車、黃招牌與冷藍雨天擠成一幅抽象油畫。',
        '這捲會單獨讓深紅、赭黃沉穩發色，同時讓陰影維持冷灰藍，陰雨天拍起來比晴天還迷人。'
      ]
    },
    {
      id: 'wkw94',
      category: 'artist',
      code: 'WKW 94',
      label: 'EMERALD NIGHT / C.D.',
      name: '杜可風・港片青綠',
      accent: '#1d7a5f',
      defaultGrain: 30,
      halation: 0.56,
      pastelBloom: 0,
      coarseGrain: false,
      vignette: 0.24,
      grade: {
        lift: 4, contrast: 1.16, sat: 1.02,
        rGain: 0.94, gGain: 1.06, bGain: 0.97,
        shR: -16, shG: 15, shB: 8,
        hiR: 18, hiG: 8, hiB: -14,
        mono: false
      },
      tips: [
        '參考王家衛與杜可風 90 年代銀幕色調：鎖定老舊日光燈走廊、深夜冰室、霓虹雨夜與狹窄巷弄。',
        '試著把主體塞進門框、鏡子反射或半開的百葉窗裡，帶出偷窺與疏離的電影感。',
        '高光會自然暈開微弱琥珀紅光暈，搭「唱片封面」或「歌詞明信片」很有原聲帶海報味。'
      ]
    }
  ];

  // 四種現場速查卡
  const SCENE_TIPS = {
    overcast: [
      '陰天是天然柔光箱，但天空容易過曝成死白；構圖時把天空壓到 1/4 以內，多拍街道建築與地面材質。',
      '尋找畫面裡的一小塊高彩度點綴（紅郵筒、暖色燈籠、招牌字），陰天配 Classic Neg 或 Leiter 會特別出挑。',
      '手機開格線，先抓建築垂直線，進暗房就不用大幅旋轉裁切。'
    ],
    night: [
      '點在最亮的招牌上測光並往下微拉曝光，寧可背景暗一點，也別讓燈箱爆成純白。',
      '剛下完雨的柏油路或櫥窗玻璃是最好的天然反光板，低角度貼近一點拍很有電影味。',
      '關掉手機閃光燈，改借店面暖光或自動販賣機當臉部補光。'
    ],
    table: [
      '靠窗位置最吃香，讓自然光從側面斜打在餐具與杯緣，別背對窗戶把自己影子蓋進盤子。',
      '切到手機 2x（約 50mm）退一步拍，杯盤邊緣不會變形，雜亂的桌角也會自然收掉。',
      '室內若偏綠或過黃，進暗房用「自動校正」或微調色溫色調就能拉回乾淨食物色。'
    ],
    portrait: [
      '人配大景時別把人正正好塞在正中央，放在左右三分線上，留空間給街道、山海或建築延伸。',
      '拍全身把手機稍微放低至腰部高度微仰一點，比例自然且壓迫感小。',
      '逆光拍人臉偏暗時先拍下來保住背景天空，進暗房拉「陰影提亮」比硬開 HDR 自然得多。'
    ]
  };

  // 四款極簡離線字體堆疊（零外掛載入、去 AI 味）
  const FONTS = {
    gothic: {
      family: '"Hiragino Sans", "Noto Sans TC", "PingFang TC", "Helvetica Neue", Arial, sans-serif',
      weightTitle: 500,
      weightSub: 400,
      trackTitle: 0.08,
      trackSub: 0.12
    },
    mincho: {
      family: '"Hiragino Mincho ProN", "Yu Mincho", "Noto Serif TC", "Songti TC", Georgia, serif',
      weightTitle: 500,
      weightSub: 400,
      trackTitle: 0.11,
      trackSub: 0.14
    },
    mono: {
      family: '"SFMono-Regular", ui-monospace, Menlo, Consolas, "Noto Sans TC", monospace',
      weightTitle: 600,
      weightSub: 400,
      trackTitle: 0.06,
      trackSub: 0.10
    },
    condensed: {
      family: '"DIN Condensed", "Arial Narrow", "Roboto Condensed", "Noto Sans TC", sans-serif',
      weightTitle: 600,
      weightSub: 500,
      trackTitle: 0.04,
      trackSub: 0.09
    }
  };

  // =========================================================
  // 狀態集中管理
  // =========================================================
  const state = {
    sourceImage: null,
    previewBase: null,
    autoValues: null,
    autoActive: false,
    filmCategory: 'all',     // 'all' | 'daily' | 'artist'
    filmId: 'quicksnap400',
    intensity: 88,
    exposure: 0,
    highlights: 0,
    shadows: 0,
    temp: 0,
    tint: 0,
    clarity: 0,
    grain: 22,
    mist: 0,
    straighten: 0,
    crop: 'orig',
    frame: 'none',           // 'none' | 'paper' | 'film35' | 'album' | 'lyric' | 'ticket'
    fontStyle: 'gothic',     // 'gothic' | 'mincho' | 'mono' | 'condensed'
    dateStamp: true,
    dateText: formatQuartzDate(new Date()),
    paperMeta: true,
    paperNote: '',
    songTitle: '',
    songArtist: '',
    songLyric: '',
    lyricVertical: false,
    ticketFrom: 'TPE',
    ticketTo: 'KIX',
    ticketNo: 'FLIGHT 156',
    ticketNote: 'WINDOW SEAT',
    comparing: false,
    frameCount: Number(localStorage.getItem('kd_frame_counter') || 27)
  };

  // DOM 參考
  const $ = (id) => document.getElementById(id);
  const elFileInput = $('fileInput');
  const elEmptyState = $('emptyState');
  const elCanvasWrap = $('canvasWrap');
  const elCanvas = $('previewCanvas');
  const elCompareBadge = $('compareBadge');
  const elExportBtn = $('exportBtn');
  const elFrameCounter = $('frameCounter');
  const elActiveFilmCode = $('activeFilmCode');
  const elActiveFilmSub = $('activeFilmSub');
  const elFilmWheel = $('filmWheel');
  const elAutoBtn = $('autoBtn');
  const elIntensitySlider = $('intensitySlider');
  const elIntensityVal = $('intensityVal');
  const elTipsToggleBtn = $('tipsToggleBtn');
  const elTipsSheet = $('tipsSheet');
  const elTipsBackdrop = $('tipsBackdrop');
  const elTipsCloseBtn = $('tipsCloseBtn');
  const elTipsKicker = $('tipsKicker');
  const elTipsFilmTitle = $('tipsFilmTitle');
  const elTipsFilmHeading = $('tipsFilmHeading');
  const elFilmTipsList = $('filmTipsList');
  const elSceneTipsList = $('sceneTipsList');
  const elFontPickerBlock = $('fontPickerBlock');
  const elDateStampToggle = $('dateStampToggle');
  const elDateStampInput = $('dateStampInput');
  const elPaperCaptionBlock = $('paperCaptionBlock');
  const elPaperMetaToggle = $('paperMetaToggle');
  const elPaperNoteInput = $('paperNoteInput');
  const elMusicFieldsBlock = $('musicFieldsBlock');
  const elSongTitleInput = $('songTitleInput');
  const elSongArtistInput = $('songArtistInput');
  const elSongLyricInput = $('songLyricInput');
  const elLyricVerticalRow = $('lyricVerticalRow');
  const elLyricVerticalToggle = $('lyricVerticalToggle');
  const elTicketFieldsBlock = $('ticketFieldsBlock');
  const elTicketFromInput = $('ticketFromInput');
  const elTicketToInput = $('ticketToInput');
  const elTicketNoInput = $('ticketNoInput');
  const elTicketNoteInput = $('ticketNoteInput');
  const elToast = $('toast');

  const sliderMap = [
    ['slExposure', 'valExposure', 'exposure', (v) => `${v > 0 ? '+' : ''}${v}`],
    ['slHighlights', 'valHighlights', 'highlights', (v) => `${v > 0 ? '+' : ''}${v}`],
    ['slShadows', 'valShadows', 'shadows', (v) => `${v > 0 ? '+' : ''}${v}`],
    ['slTemp', 'valTemp', 'temp', (v) => `${v > 0 ? '+' : ''}${v}`],
    ['slTint', 'valTint', 'tint', (v) => `${v > 0 ? '+' : ''}${v}`],
    ['slClarity', 'valClarity', 'clarity', (v) => `${v > 0 ? '+' : ''}${v}`],
    ['slGrain', 'valGrain', 'grain', (v) => `${v}`],
    ['slMist', 'valMist', 'mist', (v) => `${v}`],
    ['slStraighten', 'valStraighten', 'straighten', (v) => `${(v / 10).toFixed(1)}°`]
  ];

  // =========================================================
  // 工具函式
  // =========================================================
  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function formatQuartzDate(d) {
    const yy = String(d.getFullYear()).slice(-2);
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `'${yy} ${mm} ${dd}`;
  }

  function formatPaperDate(quartzStr) {
    const nums = quartzStr.match(/\d{2}/g);
    if (nums && nums.length >= 3) {
      return `20${nums[0]}.${nums[1]}.${nums[2]}`;
    }
    const now = new Date();
    return `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}`;
  }

  function getActiveFilm() {
    return FILMS.find((f) => f.id === state.filmId) || FILMS[0];
  }

  function getActiveFont() {
    return FONTS[state.fontStyle] || FONTS.gothic;
  }

  let toastTimer = null;
  function showToast(msg) {
    elToast.textContent = msg;
    elToast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => elToast.classList.add('hidden'), 2200);
  }

  async function extractExifDate(file) {
    try {
      const slice = file.slice(0, 65536);
      const buf = await slice.arrayBuffer();
      const bytes = new Uint8Array(buf);
      let text = '';
      for (let i = 0; i < bytes.length; i++) {
        const c = bytes[i];
        text += (c >= 32 && c <= 126) ? String.fromCharCode(c) : ' ';
      }
      const match = text.match(/(20\d{2}|19\d{2}):(0[1-9]|1[0-2]):(0[1-9]|[12]\d|3[01])\s+\d{2}:\d{2}:\d{2}/);
      if (match) {
        return `'${match[1].slice(-2)} ${match[2]} ${match[3]}`;
      }
    } catch (_) {}
    if (file && file.lastModified) {
      return formatQuartzDate(new Date(file.lastModified));
    }
    return formatQuartzDate(new Date());
  }

  // =========================================================
  // 介面初始化與綁定
  // =========================================================
  function initUI() {
    elFrameCounter.textContent = String(state.frameCount).padStart(2, '0');
    elDateStampInput.value = state.dateText;

    buildFilmWheel();
    updateFilmHeaderAndTips();
    renderSceneTips('overcast');
    syncFrameControlVisibility();

    // 濾鏡分類切換
    document.querySelectorAll('.cat-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.cat-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.filmCategory = btn.dataset.cat;
        buildFilmWheel();
      });
    });

    // 模式分頁
    document.querySelectorAll('.mode-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.mode-tab').forEach((t) => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        document.querySelectorAll('.deck-panel').forEach((p) => p.classList.remove('active'));
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        $('panel-' + tab.dataset.panel).classList.add('active');
      });
    });

    // 檔案匯入
    elFileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) loadPhotoFile(file);
      e.target.value = '';
    });

    elEmptyState.addEventListener('click', () => elFileInput.click());
    elEmptyState.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        elFileInput.click();
      }
    });

    // 濾鏡濃度
    elIntensitySlider.addEventListener('input', () => {
      state.intensity = Number(elIntensitySlider.value);
      elIntensityVal.textContent = `${state.intensity}%`;
      scheduleRender();
    });

    // 一鍵自動校正
    elAutoBtn.addEventListener('click', () => {
      if (!state.previewBase) {
        showToast('請先裝入照片');
        return;
      }
      if (!state.autoActive) {
        if (!state.autoValues) state.autoValues = analyzeAutoEnhance(state.previewBase);
        applyAdjustValues(state.autoValues);
        state.autoActive = true;
        elAutoBtn.classList.add('active');
        showToast('已套用一鍵自動校正');
      } else {
        applyAdjustValues({ exposure: 0, highlights: 0, shadows: 0, temp: 0, tint: 0, clarity: 0 });
        state.autoActive = false;
        elAutoBtn.classList.remove('active');
        showToast('已還原自動校正');
      }
      scheduleRender();
    });

    // 暗房滑桿
    sliderMap.forEach(([slId, valId, key, fmt]) => {
      const sl = $(slId);
      const valEl = $(valId);
      sl.addEventListener('input', () => {
        state[key] = Number(sl.value);
        valEl.textContent = fmt(state[key]);
        scheduleRender();
      });
    });

    // 裁切比例
    document.querySelectorAll('.chip-btn[data-crop]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.chip-btn[data-crop]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.crop = btn.dataset.crop;
        scheduleRender();
      });
    });

    // 重設參數
    $('resetAdjustBtn').addEventListener('click', () => {
      const film = getActiveFilm();
      applyAdjustValues({
        exposure: 0, highlights: 0, shadows: 0,
        temp: 0, tint: 0, clarity: 0,
        grain: film.defaultGrain, mist: 0, straighten: 0
      });
      state.crop = 'orig';
      state.autoActive = false;
      elAutoBtn.classList.remove('active');
      document.querySelectorAll('.chip-btn[data-crop]').forEach((b) => {
        b.classList.toggle('active', b.dataset.crop === 'orig');
      });
      scheduleRender();
      showToast('暗房參數已歸零');
    });

    // 相紙版型
    document.querySelectorAll('.frame-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.frame-opt').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.frame = btn.dataset.frame;
        syncFrameControlVisibility();
        scheduleRender();
      });
    });

    // 極簡字體切換
    document.querySelectorAll('.font-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.font-opt').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.fontStyle = btn.dataset.font;
        scheduleRender();
      });
    });

    // 日期章與相紙文字欄位
    elDateStampToggle.addEventListener('change', () => {
      state.dateStamp = elDateStampToggle.checked;
      scheduleRender();
    });
    elDateStampInput.addEventListener('input', () => {
      state.dateText = elDateStampInput.value;
      scheduleRender();
    });
    elPaperMetaToggle.addEventListener('change', () => {
      state.paperMeta = elPaperMetaToggle.checked;
      scheduleRender();
    });
    elPaperNoteInput.addEventListener('input', () => {
      state.paperNote = elPaperNoteInput.value;
      scheduleRender();
    });
    elSongTitleInput.addEventListener('input', () => {
      state.songTitle = elSongTitleInput.value;
      scheduleRender();
    });
    elSongArtistInput.addEventListener('input', () => {
      state.songArtist = elSongArtistInput.value;
      scheduleRender();
    });
    elSongLyricInput.addEventListener('input', () => {
      state.songLyric = elSongLyricInput.value;
      scheduleRender();
    });
    elLyricVerticalToggle.addEventListener('change', () => {
      state.lyricVertical = elLyricVerticalToggle.checked;
      scheduleRender();
    });
    elTicketFromInput.addEventListener('input', () => {
      state.ticketFrom = elTicketFromInput.value;
      scheduleRender();
    });
    elTicketToInput.addEventListener('input', () => {
      state.ticketTo = elTicketToInput.value;
      scheduleRender();
    });
    elTicketNoInput.addEventListener('input', () => {
      state.ticketNo = elTicketNoInput.value;
      scheduleRender();
    });
    elTicketNoteInput.addEventListener('input', () => {
      state.ticketNote = elTicketNoteInput.value;
      scheduleRender();
    });

    // 長按對照原圖
    const startCompare = (e) => {
      if (!state.previewBase) return;
      e.preventDefault();
      state.comparing = true;
      elCompareBadge.classList.remove('hidden');
      renderPreview();
    };
    const endCompare = () => {
      if (!state.comparing) return;
      state.comparing = false;
      elCompareBadge.classList.add('hidden');
      renderPreview();
    };
    elCanvasWrap.addEventListener('pointerdown', startCompare);
    window.addEventListener('pointerup', endCompare);
    window.addEventListener('pointercancel', endCompare);

    // 拍攝小抄抽屜
    const openTips = () => {
      elTipsSheet.classList.remove('hidden');
      elTipsSheet.setAttribute('aria-hidden', 'false');
      elTipsToggleBtn.classList.add('lit');
      elTipsToggleBtn.setAttribute('aria-expanded', 'true');
    };
    const closeTips = () => {
      elTipsSheet.classList.add('hidden');
      elTipsSheet.setAttribute('aria-hidden', 'true');
      elTipsToggleBtn.classList.remove('lit');
      elTipsToggleBtn.setAttribute('aria-expanded', 'false');
    };
    elTipsToggleBtn.addEventListener('click', () => {
      if (elTipsSheet.classList.contains('hidden')) openTips();
      else closeTips();
    });
    elTipsBackdrop.addEventListener('click', closeTips);
    elTipsCloseBtn.addEventListener('click', closeTips);

    document.querySelectorAll('.scene-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.scene-tab').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderSceneTips(btn.dataset.scene);
      });
    });

    elExportBtn.addEventListener('click', exportHighRes);
  }

  function buildFilmWheel() {
    elFilmWheel.innerHTML = '';
    const filtered = state.filmCategory === 'all'
      ? FILMS
      : FILMS.filter((f) => f.category === state.filmCategory);

    filtered.forEach((film) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'film-chip' + (film.id === state.filmId ? ' active' : '');
      btn.dataset.filmId = film.id;
      btn.style.setProperty('--chip-accent', film.accent);
      const tagHtml = film.category === 'artist'
        ? '<span class="fc-tag art">ART</span>'
        : '<span class="fc-tag">FILM</span>';
      btn.innerHTML = `<div class="fc-top"><span class="fc-code">${film.code}</span>${tagHtml}</div><span class="fc-name">${film.name}</span>`;
      btn.addEventListener('click', () => selectFilm(film.id));
      elFilmWheel.appendChild(btn);
    });
  }

  function syncFrameControlVisibility() {
    const f = state.frame;
    elFontPickerBlock.classList.toggle('hidden', f === 'none');
    elPaperCaptionBlock.classList.toggle('hidden', f !== 'paper');
    elMusicFieldsBlock.classList.toggle('hidden', f !== 'album' && f !== 'lyric');
    elLyricVerticalRow.classList.toggle('hidden', f !== 'lyric');
    elTicketFieldsBlock.classList.toggle('hidden', f !== 'ticket');
  }

  function applyAdjustValues(vals) {
    sliderMap.forEach(([slId, valId, key, fmt]) => {
      if (key in vals) {
        state[key] = vals[key];
        $(slId).value = String(vals[key]);
        $(valId).textContent = fmt(vals[key]);
      }
    });
  }

  function selectFilm(filmId) {
    state.filmId = filmId;
    const film = getActiveFilm();
    document.querySelectorAll('.film-chip').forEach((chip) => {
      const isMatch = chip.dataset.filmId === filmId;
      chip.classList.toggle('active', isMatch);
      if (isMatch) {
        chip.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });
    applyAdjustValues({ grain: film.defaultGrain });
    updateFilmHeaderAndTips();
    scheduleRender();
  }

  function updateFilmHeaderAndTips() {
    const film = getActiveFilm();
    elActiveFilmCode.textContent = film.code;
    elActiveFilmSub.textContent = film.name;
    elTipsKicker.textContent = film.category === 'artist'
      ? 'PHOTOGRAPHER STUDY / 攝影師風格小抄'
      : 'FILM BOX BACK / 底片盒拍攝小抄';
    elTipsFilmTitle.textContent = `${film.code}｜${film.name}`;
    elTipsFilmHeading.textContent = film.category === 'artist'
      ? '這套藝術風格怎麼拍最對味'
      : '目前底片建議拍法';
    elFilmTipsList.innerHTML = film.tips.map((t) => `<li>${t}</li>`).join('');
  }

  function renderSceneTips(sceneKey) {
    const list = SCENE_TIPS[sceneKey] || SCENE_TIPS.overcast;
    elSceneTipsList.innerHTML = list.map((t) => `<li>${t}</li>`).join('');
  }

  // =========================================================
  // 圖片載入與工作區降採樣
  // =========================================================
  async function loadPhotoFile(file) {
    try {
      const detectedDate = await extractExifDate(file);
      state.dateText = detectedDate;
      elDateStampInput.value = detectedDate;

      let imgObj;
      if (window.createImageBitmap) {
        imgObj = await createImageBitmap(file, { imageOrientation: 'from-image' });
      } else {
        imgObj = await loadHtmlImage(file);
      }

      if (state.sourceImage && state.sourceImage.close) {
        try { state.sourceImage.close(); } catch (_) {}
      }
      state.sourceImage = imgObj;
      state.previewBase = createResizedCanvas(imgObj, 1080);
      state.autoValues = null;
      state.autoActive = false;
      elAutoBtn.classList.remove('active');

      elEmptyState.classList.add('hidden');
      elCanvasWrap.classList.remove('hidden');
      elExportBtn.disabled = false;

      renderPreview();
      showToast('底片已裝妥，可切日常底片或攝影師藝術調');
    } catch (err) {
      console.error(err);
      showToast('讀取相片失敗，請換一張再試');
    }
  }

  function loadHtmlImage(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = (e) => {
        URL.revokeObjectURL(url);
        reject(e);
      };
      img.src = url;
    });
  }

  function createResizedCanvas(src, maxEdge) {
    const sw = src.width;
    const sh = src.height;
    const scale = Math.min(1, maxEdge / Math.max(sw, sh));
    const dw = Math.max(1, Math.round(sw * scale));
    const dh = Math.max(1, Math.round(sh * scale));
    const c = document.createElement('canvas');
    c.width = dw;
    c.height = dh;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(src, 0, 0, dw, dh);
    return c;
  }

  // =========================================================
  // 一鍵自動校正分析
  // =========================================================
  function analyzeAutoEnhance(baseCanvas) {
    const sample = createResizedCanvas(baseCanvas, 180);
    const ctx = sample.getContext('2d', { willReadFrequently: true });
    const data = ctx.getImageData(0, 0, sample.width, sample.height).data;
    const total = sample.width * sample.height;
    const hist = new Uint32Array(256);
    let sumR = 0, sumG = 0, sumB = 0, sumL = 0;

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const l = Math.round(0.299 * r + 0.587 * g + 0.114 * b);
      hist[l]++;
      sumR += r;
      sumG += g;
      sumB += b;
      sumL += l;
    }

    const pLow = findPercentile(hist, total, 0.02);
    const pHigh = findPercentile(hist, total, 0.98);
    const avgL = sumL / total;
    const avgR = sumR / total;
    const avgG = sumG / total;
    const avgB = sumB / total;

    const exposure = Math.round(clamp((126 - avgL) * 0.42, -22, 26));
    const highlights = pHigh > 240 ? Math.round(clamp(-(pHigh - 232) * 1.4, -35, 0)) : 0;
    const shadows = pLow < 16 ? Math.round(clamp((22 - pLow) * 1.2, 0, 28)) : 0;
    const spread = pHigh - pLow;
    const clarity = spread < 185 ? Math.round(clamp((195 - spread) * 0.25, 0, 24)) : 6;

    const gray = (avgR + avgG + avgB) / 3 || 1;
    const rbDiff = (avgB - avgR) / gray;
    const gDiff = (gray - avgG) / gray;
    const temp = Math.round(clamp(rbDiff * 38, -18, 18));
    const tint = Math.round(clamp(gDiff * 34, -14, 14));

    return { exposure, highlights, shadows, temp, tint, clarity };
  }

  function findPercentile(hist, total, pct) {
    const target = total * pct;
    let acc = 0;
    for (let i = 0; i < 256; i++) {
      acc += hist[i];
      if (acc >= target) return i;
    }
    return 255;
  }

  // =========================================================
  // 核心影像處理管線
  // =========================================================
  let rafId = null;
  function scheduleRender() {
    if (!state.previewBase) return;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      rafId = null;
      renderPreview();
    });
  }

  function renderPreview() {
    if (!state.previewBase) return;
    const out = processPipeline(state.previewBase, state.comparing);
    elCanvas.width = out.width;
    elCanvas.height = out.height;
    const ctx = elCanvas.getContext('2d');
    ctx.drawImage(out, 0, 0);
  }

  function processPipeline(sourceCanvas, rawOnly) {
    const geoCanvas = applyGeometry(sourceCanvas, state.crop, rawOnly ? 0 : state.straighten / 10);
    if (rawOnly) return geoCanvas;

    const w = geoCanvas.width;
    const h = geoCanvas.height;
    const ctx = geoCanvas.getContext('2d', { willReadFrequently: true });
    const imgData = ctx.getImageData(0, 0, w, h);
    const data = imgData.data;

    const film = getActiveFilm();
    const intensity = state.intensity / 100;
    const needClarity = Math.abs(state.clarity) > 0;
    let blurData = null;
    if (needClarity) {
      const blurred = makeFastBlur(geoCanvas, 10);
      blurData = blurred.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data;
    }

    const expMul = Math.pow(2, state.exposure / 65);
    const hiAdj = state.highlights / 100;
    const shAdj = state.shadows / 100;
    const tempAdj = state.temp / 100;
    const tintAdj = state.tint / 100;
    const clarityAmt = state.clarity / 100;
    const grainAmt = (state.grain / 100) * (film.coarseGrain ? 48 : 34);
    const vigAmt = film.vignette * intensity;

    const g = film.grade;
    const invW = 1 / w;
    const invH = 1 / h;

    let seed = 1337;
    // 森山大道粗銀鹽顆粒：2x2 團塊快取列
    const coarseCols = (w >> 1) + 2;
    let coarseRow = film.coarseGrain ? new Float32Array(coarseCols) : null;

    for (let y = 0; y < h; y++) {
      const ny = (y * invH - 0.5) * 2;
      const ny2 = ny * ny;

      if (coarseRow && (y & 1) === 0) {
        for (let cx = 0; cx < coarseCols; cx++) {
          seed = (seed * 1664525 + 1013904223) | 0;
          coarseRow[cx] = ((seed >>> 16) & 0xff) / 127.5 - 1;
        }
      }

      for (let x = 0; x < w; x++) {
        const idx = (y * w + x) * 4;
        let r = data[idx];
        let gr = data[idx + 1];
        let b = data[idx + 2];

        if (state.exposure !== 0) {
          r *= expMul;
          gr *= expMul;
          b *= expMul;
        }

        if (tempAdj !== 0 || tintAdj !== 0) {
          r += tempAdj * 24 + tintAdj * 10;
          gr -= tintAdj * 14;
          b -= tempAdj * 24 - tintAdj * 10;
        }

        if (hiAdj !== 0 || shAdj !== 0) {
          const lum = (0.299 * r + 0.587 * gr + 0.114 * b) / 255;
          let delta = 0;
          if (hiAdj !== 0 && lum > 0.52) {
            const wt = (lum - 0.52) / 0.48;
            delta += hiAdj * wt * wt * 68;
          }
          if (shAdj !== 0 && lum < 0.52) {
            const wt = (0.52 - lum) / 0.52;
            delta += shAdj * wt * wt * 62;
          }
          r += delta;
          gr += delta;
          b += delta;
        }

        if (blurData) {
          const br = blurData[idx];
          const bg = blurData[idx + 1];
          const bb = blurData[idx + 2];
          const amt = clarityAmt * 0.55;
          r += (r - br) * amt;
          gr += (gr - bg) * amt;
          b += (b - bb) * amt;
        }

        r = clamp(r, 0, 255);
        gr = clamp(gr, 0, 255);
        b = clamp(b, 0, 255);

        let fr = r, fg = gr, fb = b;
        if (intensity > 0) {
          if (g.mono) {
            let yVal = 0.36 * fr + 0.52 * fg + 0.12 * fb;
            yVal = ((yVal - 128) * g.contrast + 128) + g.lift;
            const t = clamp(yVal / 255, 0, 1);
            const s = t * t * (3 - 2 * t);
            const sc = g.sCurve || 0.35;
            const outY = (t * (1 - sc) + s * sc) * 255;
            fr = fg = fb = outY;
          } else {
            fr = (fr - 128) * g.contrast + 128 + g.lift;
            fg = (fg - 128) * g.contrast + 128 + g.lift;
            fb = (fb - 128) * g.contrast + 128 + g.lift;

            fr *= g.rGain;
            fg *= g.gGain;
            fb *= g.bGain;

            const lum = clamp((0.299 * fr + 0.587 * fg + 0.114 * fb) / 255, 0, 1);
            const shW = (1 - lum) * (1 - lum);
            const hiW = lum * lum;
            fr += g.shR * shW + g.hiR * hiW;
            fg += g.shG * shW + g.hiG * hiW;
            fb += g.shB * shW + g.hiB * hiW;

            // Classic Neg 紅橘沉著偏移
            if (g.redShift && fr > fg && fr > fb) {
              const warmth = clamp((fr - Math.max(fg, fb)) / 255, 0, 1);
              fg -= warmth * 20 * g.redShift * 6;
              fb -= warmth * 10 * g.redShift * 6;
            }

            // Saul Leiter 凝結油畫紅赭強調（只提深紅與暖赭，不染髒冷暗部）
            if (g.richReds && fr > fb + 14) {
              const redDom = clamp((fr - fb) / 255, 0, 1);
              fr += redDom * 48 * g.richReds;
              fg += redDom * 10 * g.richReds;
              fb -= redDom * 26 * g.richReds;
            }

            // 濱田英明／川內倫子／Airy 去黃濁感
            if (g.deYellow && fr > fb && fg > fb) {
              const yell = clamp((Math.min(fr, fg) - fb) / 255, 0, 1);
              fb += yell * 26 * g.deYellow * 4;
            }

            if (g.sat !== 1) {
              const l2 = 0.299 * fr + 0.587 * fg + 0.114 * fb;
              fr = l2 + (fr - l2) * g.sat;
              fg = l2 + (fg - l2) * g.sat;
              fb = l2 + (fb - l2) * g.sat;
            }
          }

          r = r + (fr - r) * intensity;
          gr = gr + (fg - gr) * intensity;
          b = b + (fb - b) * intensity;
        }

        if (vigAmt > 0) {
          const nx = (x * invW - 0.5) * 2;
          const dist2 = nx * nx + ny2;
          if (dist2 > 0.42) {
            const vFactor = 1 - clamp((dist2 - 0.42) * 0.48 * vigAmt, 0, 0.44);
            r *= vFactor;
            gr *= vFactor;
            b *= vFactor;
          }
        }

        if (grainAmt > 0.1) {
          let rnd;
          if (coarseRow) {
            rnd = coarseRow[x >> 1];
          } else {
            seed = (seed * 1664525 + 1013904223) | 0;
            rnd = ((seed >>> 16) & 0xff) / 127.5 - 1;
          }
          const lNow = (0.299 * r + 0.587 * gr + 0.114 * b) / 255;
          const midWeight = 1 - Math.abs(lNow - 0.5) * (film.coarseGrain ? 0.65 : 1.1);
          const n = rnd * grainAmt * clamp(midWeight, 0.35, 1);
          r += n;
          gr += n;
          b += n;
        }

        data[idx] = clamp(r, 0, 255);
        data[idx + 1] = clamp(gr, 0, 255);
        data[idx + 2] = clamp(b, 0, 255);
      }
    }

    ctx.putImageData(imgData, 0, 0);

    // 柔焦（使用者黑柔焦 + 川內倫子／濱田英明內建柔光）
    const totalMist = clamp((state.mist / 100) * 0.42 + (film.pastelBloom || 0) * intensity * 0.55, 0, 0.62);
    if (totalMist > 0.01) {
      applyOpticalBloom(geoCanvas, totalMist, film.pastelBloom > 0.3 ? 148 : 165, null);
    }

    // 800T / 杜可風 橘紅高光光暈
    if (film.halation > 0 && intensity > 0) {
      applyOpticalBloom(geoCanvas, film.halation * intensity * 0.58, 204, [255, 76, 32]);
    }

    // 90s 石英日期章
    if (state.dateStamp && state.dateText.trim()) {
      drawQuartzDateStamp(geoCanvas, state.dateText.trim());
    }

    // 相紙與排版輸出
    switch (state.frame) {
      case 'paper':
        return wrapPaperFrame(geoCanvas, film);
      case 'film35':
        return wrap35mmFrame(geoCanvas, film);
      case 'album':
        return wrapAlbumFrame(geoCanvas, film);
      case 'lyric':
        return wrapLyricFrame(geoCanvas, film);
      case 'ticket':
        return wrapTicketFrame(geoCanvas, film);
      default:
        return geoCanvas;
    }
  }

  function applyGeometry(src, cropMode, deg) {
    const sw = src.width;
    const sh = src.height;
    let cw = sw, ch = sh;

    if (cropMode !== 'orig') {
      const ratios = { '3:2': 3 / 2, '4:5': 4 / 5, '1:1': 1 };
      let targetRatio = ratios[cropMode] || (sw / sh);
      if (cropMode === '3:2' && sh > sw) targetRatio = 2 / 3;
      const curRatio = sw / sh;
      if (curRatio > targetRatio) {
        cw = Math.round(sh * targetRatio);
        ch = sh;
      } else {
        cw = sw;
        ch = Math.round(sw / targetRatio);
      }
    }

    const out = document.createElement('canvas');
    out.width = cw;
    out.height = ch;
    const ctx = out.getContext('2d', { willReadFrequently: true });
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const rad = (deg * Math.PI) / 180;
    const absRad = Math.abs(rad);
    const aspectMax = Math.max(cw / ch, ch / cw);
    const fillScale = Math.cos(absRad) + Math.sin(absRad) * aspectMax;

    ctx.save();
    ctx.translate(cw / 2, ch / 2);
    ctx.rotate(rad);
    ctx.scale(fillScale, fillScale);
    ctx.drawImage(src, -sw / 2, -sh / 2);
    ctx.restore();
    return out;
  }

  function makeFastBlur(srcCanvas, divisor) {
    const w = srcCanvas.width;
    const h = srcCanvas.height;
    const tw = Math.max(8, Math.round(w / divisor));
    const th = Math.max(8, Math.round(h / divisor));

    const small = document.createElement('canvas');
    small.width = tw;
    small.height = th;
    const sctx = small.getContext('2d');
    sctx.imageSmoothingEnabled = true;
    sctx.imageSmoothingQuality = 'high';
    sctx.drawImage(srcCanvas, 0, 0, tw, th);

    const out = document.createElement('canvas');
    out.width = w;
    out.height = h;
    const octx = out.getContext('2d', { willReadFrequently: true });
    octx.imageSmoothingEnabled = true;
    octx.imageSmoothingQuality = 'high';
    octx.drawImage(small, 0, 0, w, h);
    return out;
  }

  function applyOpticalBloom(targetCanvas, strength, threshold, tintRgb) {
    const w = targetCanvas.width;
    const h = targetCanvas.height;
    const bw = Math.max(16, Math.round(w / 8));
    const bh = Math.max(16, Math.round(h / 8));

    const buf = document.createElement('canvas');
    buf.width = bw;
    buf.height = bh;
    const bctx = buf.getContext('2d', { willReadFrequently: true });
    bctx.drawImage(targetCanvas, 0, 0, bw, bh);

    const id = bctx.getImageData(0, 0, bw, bh);
    const d = id.data;
    const span = 255 - threshold;

    for (let i = 0; i < d.length; i += 4) {
      const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      if (lum <= threshold) {
        d[i] = d[i + 1] = d[i + 2] = 0;
      } else {
        const k = (lum - threshold) / span;
        const boost = k * k;
        if (tintRgb) {
          d[i] = Math.round(tintRgb[0] * boost);
          d[i + 1] = Math.round(tintRgb[1] * boost);
          d[i + 2] = Math.round(tintRgb[2] * boost);
        } else {
          d[i] = Math.round(d[i] * boost);
          d[i + 1] = Math.round(d[i + 1] * boost);
          d[i + 2] = Math.round(d[i + 2] * boost);
        }
      }
    }
    bctx.putImageData(id, 0, 0);

    const soft = document.createElement('canvas');
    soft.width = Math.max(10, Math.round(bw / 2));
    soft.height = Math.max(10, Math.round(bh / 2));
    const sfctx = soft.getContext('2d');
    sfctx.imageSmoothingEnabled = true;
    sfctx.drawImage(buf, 0, 0, soft.width, soft.height);

    const ctx = targetCanvas.getContext('2d');
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha = clamp(strength, 0, 0.75);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(soft, 0, 0, w, h);
    ctx.restore();
  }

  // =========================================================
  // 90s 石英日期章（純 Canvas 向量七段數字）
  // =========================================================
  const SEG_MAP = {
    '0': [1, 1, 1, 1, 1, 1, 0],
    '1': [0, 1, 1, 0, 0, 0, 0],
    '2': [1, 1, 0, 1, 1, 0, 1],
    '3': [1, 1, 1, 1, 0, 0, 1],
    '4': [0, 1, 1, 0, 0, 1, 1],
    '5': [1, 0, 1, 1, 0, 1, 1],
    '6': [1, 0, 1, 1, 1, 1, 1],
    '7': [1, 1, 1, 0, 0, 0, 0],
    '8': [1, 1, 1, 1, 1, 1, 1],
    '9': [1, 1, 1, 1, 0, 1, 1]
  };

  function drawQuartzDateStamp(canvas, text) {
    const ctx = canvas.getContext('2d');
    const shortSide = Math.min(canvas.width, canvas.height);
    const charH = Math.max(14, shortSide * 0.032);
    const charW = charH * 0.56;
    const gap = charH * 0.24;
    const chars = text.toUpperCase().split('');

    let totalW = 0;
    chars.forEach((ch) => {
      if (ch === ' ') totalW += charW * 0.65;
      else if (ch === "'" || ch === '.' || ch === '-' || ch === '/') totalW += charW * 0.42;
      else totalW += charW + gap;
    });

    const marginR = canvas.width * 0.052;
    const marginB = canvas.height * 0.048;
    const startX = canvas.width - marginR - totalW;
    const startY = canvas.height - marginB - charH;

    const passes = [
      { color: 'rgba(255, 58, 12, 0.48)', width: Math.max(2.2, charH * 0.19), blur: charH * 0.28 },
      { color: 'rgba(255, 168, 72, 0.92)', width: Math.max(1.2, charH * 0.095), blur: charH * 0.05 }
    ];

    passes.forEach((pass) => {
      ctx.save();
      ctx.strokeStyle = pass.color;
      ctx.fillStyle = pass.color;
      ctx.lineWidth = pass.width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.shadowColor = 'rgba(255, 65, 18, 0.65)';
      ctx.shadowBlur = pass.blur;

      let cx = startX;
      const slant = charH * 0.08;

      chars.forEach((ch) => {
        if (ch === ' ') { cx += charW * 0.65; return; }
        if (ch === "'") {
          ctx.beginPath();
          ctx.moveTo(cx + charW * 0.2 + slant, startY);
          ctx.lineTo(cx + charW * 0.14 + slant * 0.7, startY + charH * 0.26);
          ctx.stroke();
          cx += charW * 0.42;
          return;
        }
        if (ch === '.') {
          ctx.beginPath();
          ctx.arc(cx + charW * 0.18, startY + charH * 0.94, pass.width * 0.55, 0, Math.PI * 2);
          ctx.fill();
          cx += charW * 0.42;
          return;
        }
        if (ch === '-' || ch === '/') {
          ctx.beginPath();
          if (ch === '-') {
            ctx.moveTo(cx + charW * 0.08, startY + charH * 0.5);
            ctx.lineTo(cx + charW * 0.34, startY + charH * 0.5);
          } else {
            ctx.moveTo(cx + charW * 0.36, startY + charH * 0.1);
            ctx.lineTo(cx + charW * 0.06, startY + charH * 0.9);
          }
          ctx.stroke();
          cx += charW * 0.44;
          return;
        }

        const segs = SEG_MAP[ch];
        if (segs) {
          const pad = charH * 0.06;
          const x0 = cx, x1 = cx + charW;
          const y0 = startY, ym = startY + charH * 0.5, y1 = startY + charH;
          const sx = (y) => ((y1 - y) / charH) * slant;
          const drawSeg = (ax, ay, bx, by) => {
            ctx.beginPath();
            ctx.moveTo(ax + sx(ay), ay);
            ctx.lineTo(bx + sx(by), by);
            ctx.stroke();
          };
          if (segs[0]) drawSeg(x0 + pad, y0, x1 - pad, y0);
          if (segs[1]) drawSeg(x1, y0 + pad, x1, ym - pad);
          if (segs[2]) drawSeg(x1, ym + pad, x1, y1 - pad);
          if (segs[3]) drawSeg(x0 + pad, y1, x1 - pad, y1);
          if (segs[4]) drawSeg(x0, ym + pad, x0, y1 - pad);
          if (segs[5]) drawSeg(x0, y0 + pad, x0, ym - pad);
          if (segs[6]) drawSeg(x0 + pad, ym, x1 - pad, ym);
        }
        cx += charW + gap;
      });
      ctx.restore();
    });
  }

  // =========================================================
  // 共通紙紋與極簡排版工具
  // =========================================================
  function fillPaperTexture(ctx, w, h, hexColor, strength) {
    ctx.fillStyle = hexColor;
    ctx.fillRect(0, 0, w, h);
    const pData = ctx.getImageData(0, 0, w, h);
    const d = pData.data;
    let s = 4242;
    for (let i = 0; i < d.length; i += 4) {
      s = (s * 1664525 + 1013904223) | 0;
      const n = (((s >>> 24) & 0xff) / 255 - 0.5) * strength;
      d[i] = clamp(d[i] + n, 0, 255);
      d[i + 1] = clamp(d[i + 1] + n, 0, 255);
      d[i + 2] = clamp(d[i + 2] + n, 0, 255);
    }
    ctx.putImageData(pData, 0, 0);
  }

  function makeFontStr(weight, sizePx, forceMono) {
    const fam = forceMono
      ? '"SFMono-Regular", ui-monospace, Menlo, Consolas, monospace'
      : getActiveFont().family;
    return `${weight} ${Math.max(9, Math.round(sizePx))}px ${fam}`;
  }

  function drawSpacedText(ctx, str, x, y, spacing, maxWidth) {
    if (!str) return;
    const chars = Array.from(str);
    const widths = chars.map((c) => ctx.measureText(c).width);
    let sp = spacing || 0;
    let total = widths.reduce((a, b) => a + b, 0) + sp * Math.max(0, chars.length - 1);

    // 若寬度超過版面上限，溫和收緊字距並截斷，避免爆框
    if (maxWidth && total > maxWidth) {
      sp = 0;
      total = widths.reduce((a, b) => a + b, 0);
      while (chars.length > 1 && total > maxWidth) {
        chars.pop();
        widths.pop();
        total = widths.reduce((a, b) => a + b, 0);
      }
    }

    let cursor = x;
    if (ctx.textAlign === 'right') cursor = x - total;
    else if (ctx.textAlign === 'center') cursor = x - total / 2;

    const prevAlign = ctx.textAlign;
    ctx.textAlign = 'left';
    chars.forEach((c, i) => {
      ctx.fillText(c, cursor, y);
      cursor += widths[i] + sp;
    });
    ctx.textAlign = prevAlign;
  }

  function drawVerticalTextColumn(ctx, text, cx, topY, stepY, maxHeight) {
    const chars = Array.from(text);
    const prevAlign = ctx.textAlign;
    const prevBase = ctx.textBaseline;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    let cy = topY;
    for (let i = 0; i < chars.length; i++) {
      if (cy - topY > maxHeight) break;
      const ch = chars[i];
      if (ch === '—' || ch === '–' || ch === '-' || ch === '「' || ch === '」' || ch === '（' || ch === '）') {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(Math.PI / 2);
        ctx.fillText(ch, 0, 0);
        ctx.restore();
      } else {
        ctx.fillText(ch, cx, cy);
      }
      cy += stepY;
    }
    ctx.textAlign = prevAlign;
    ctx.textBaseline = prevBase;
  }

  // =========================================================
  // 1. 沖印相紙留白框
  // =========================================================
  function wrapPaperFrame(photoCanvas, film) {
    const pw = photoCanvas.width;
    const ph = photoCanvas.height;
    const base = Math.min(pw, ph);
    const padSide = Math.round(base * 0.052);
    const padTop = padSide;
    const padBottom = state.paperMeta ? Math.round(base * 0.135) : Math.round(base * 0.068);

    const out = document.createElement('canvas');
    out.width = pw + padSide * 2;
    out.height = ph + padTop + padBottom;
    const ctx = out.getContext('2d');

    fillPaperTexture(ctx, out.width, out.height, '#f3f0e8', 5);
    ctx.drawImage(photoCanvas, padSide, padTop);
    ctx.strokeStyle = 'rgba(28, 26, 22, 0.10)';
    ctx.lineWidth = Math.max(1, base * 0.0014);
    ctx.strokeRect(padSide, padTop, pw, ph);

    if (state.paperMeta) {
      const fMeta = getActiveFont();
      const fontSize = Math.max(10, Math.round(base * 0.0175));
      ctx.font = makeFontStr(fMeta.weightSub, fontSize, false);
      ctx.fillStyle = '#6f6a60';
      ctx.textBaseline = 'middle';

      const dateStr = formatPaperDate(state.dateText);
      const customNote = state.paperNote.trim();
      const leftText = film.label;
      const rightText = customNote ? `${customNote}   ${dateStr}` : dateStr;
      const textY = padTop + ph + padBottom * 0.54;

      ctx.textAlign = 'left';
      drawSpacedText(ctx, leftText, padSide, textY, fontSize * fMeta.trackSub, pw * 0.48);
      ctx.textAlign = 'right';
      drawSpacedText(ctx, rightText, out.width - padSide, textY, fontSize * (fMeta.trackSub * 0.8), pw * 0.48);
    }

    return out;
  }

  // =========================================================
  // 2. 35mm 暗房黑邊框
  // =========================================================
  function wrap35mmFrame(photoCanvas, film) {
    const pw = photoCanvas.width;
    const ph = photoCanvas.height;
    const base = Math.min(pw, ph);
    const padX = Math.round(base * 0.036);
    const padY = Math.round(base * 0.072);

    const out = document.createElement('canvas');
    out.width = pw + padX * 2;
    out.height = ph + padY * 2;
    const ctx = out.getContext('2d');

    ctx.fillStyle = '#131413';
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(photoCanvas, padX, padY);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = Math.max(1, base * 0.0014);
    ctx.strokeRect(padX, padY, pw, ph);

    const fMeta = getActiveFont();
    const fontSize = Math.max(9, Math.round(base * 0.0155));
    ctx.font = makeFontStr(fMeta.weightTitle, fontSize, false);
    ctx.fillStyle = 'rgba(218, 162, 92, 0.64)';
    ctx.textBaseline = 'middle';

    const frameNo = String(state.frameCount).padStart(2, '0');
    ctx.textAlign = 'left';
    drawSpacedText(ctx, film.label, padX, padY * 0.52, fontSize * fMeta.trackSub, pw * 0.65);
    ctx.textAlign = 'right';
    drawSpacedText(ctx, `${frameNo}A`, out.width - padX, padY * 0.52, fontSize * 0.12);

    ctx.textAlign = 'left';
    drawSpacedText(ctx, `▸ ${frameNo}`, padX, out.height - padY * 0.5, fontSize * 0.14);
    ctx.textAlign = 'right';
    drawSpacedText(ctx, formatPaperDate(state.dateText), out.width - padX, out.height - padY * 0.5, fontSize * 0.10);

    return out;
  }

  // =========================================================
  // 3. 唱片封面風（日系獨立實體 CD / 黑膠封套美學）
  // =========================================================
  function wrapAlbumFrame(photoCanvas, film) {
    const pw = photoCanvas.width;
    const ph = photoCanvas.height;
    const base = Math.min(pw, ph);

    // 封套留白比例：上方微留型錄編號，下方留獨立唱片封底資訊列
    const padSide = Math.round(base * 0.064);
    const padTop = Math.round(base * 0.088);
    const padBottom = Math.round(base * 0.215);

    const out = document.createElement('canvas');
    out.width = pw + padSide * 2;
    out.height = ph + padTop + padBottom;
    const ctx = out.getContext('2d');

    // 霧面棉質唱片封套底紙
    fillPaperTexture(ctx, out.width, out.height, '#f1eee6', 6);

    // 頂部極細型錄編號（不搶主畫面）
    const catSize = Math.max(9, Math.round(base * 0.014));
    ctx.font = makeFontStr(500, catSize, true);
    ctx.fillStyle = '#8b867b';
    ctx.textBaseline = 'middle';
    const catNo = `SDR-${String(state.frameCount).padStart(2, '0')}`;
    ctx.textAlign = 'left';
    drawSpacedText(ctx, `${catNo}  /  STEREO`, padSide, padTop * 0.54, catSize * 0.14);
    ctx.textAlign = 'right';
    drawSpacedText(ctx, formatPaperDate(state.dateText), out.width - padSide, padTop * 0.54, catSize * 0.10);

    // 貼上封面主圖 + 極細壓痕線
    ctx.drawImage(photoCanvas, padSide, padTop);
    ctx.strokeStyle = 'rgba(20, 19, 17, 0.12)';
    ctx.lineWidth = Math.max(1, base * 0.0014);
    ctx.strokeRect(padSide, padTop, pw, ph);

    // 下方極簡唱片資訊排印
    const fMeta = getActiveFont();
    const title = state.songTitle.trim() || film.name;
    const artist = state.songArtist.trim() || film.label;
    const lyric = state.songLyric.trim().replace(/\s*\/\s*/g, '  ');

    const titleSize = Math.max(14, Math.round(base * 0.032));
    const artistSize = Math.max(10, Math.round(base * 0.0175));
    const lyricSize = Math.max(10, Math.round(base * 0.0165));

    const yBase = padTop + ph + padBottom * 0.34;
    ctx.textBaseline = 'middle';

    // 左側：歌名與演出者
    ctx.fillStyle = '#1e1d1a';
    ctx.font = makeFontStr(fMeta.weightTitle, titleSize, false);
    ctx.textAlign = 'left';
    drawSpacedText(ctx, title, padSide, yBase, titleSize * fMeta.trackTitle, pw * 0.78);

    ctx.fillStyle = '#6f6a60';
    ctx.font = makeFontStr(fMeta.weightSub, artistSize, false);
    drawSpacedText(ctx, artist.toUpperCase(), padSide, yBase + titleSize * 1.15, artistSize * fMeta.trackSub, pw * 0.65);

    // 右側極簡黑膠／曲目圓環符號（純幾何極細線，克制無卡通感）
    const discR = Math.round(base * 0.022);
    const discX = out.width - padSide - discR;
    const discY = yBase + titleSize * 0.38;
    ctx.strokeStyle = 'rgba(30, 29, 26, 0.36)';
    ctx.lineWidth = Math.max(1, base * 0.0016);
    ctx.beginPath();
    ctx.arc(discX, discY, discR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(discX, discY, discR * 0.28, 0, Math.PI * 2);
    ctx.stroke();

    // 若有填歌詞，於最底端留一條極細分隔線與靜謐單行摘錄
    if (lyric) {
      const ruleY = padTop + ph + padBottom * 0.72;
      ctx.strokeStyle = 'rgba(30, 29, 26, 0.12)';
      ctx.lineWidth = Math.max(1, base * 0.0012);
      ctx.beginPath();
      ctx.moveTo(padSide, ruleY);
      ctx.lineTo(out.width - padSide, ruleY);
      ctx.stroke();

      ctx.fillStyle = '#534f47';
      ctx.font = makeFontStr(fMeta.weightSub, lyricSize, false);
      ctx.textAlign = 'left';
      drawSpacedText(ctx, lyric, padSide, padTop + ph + padBottom * 0.86, lyricSize * (fMeta.trackSub * 0.75), pw);
    }

    return out;
  }

  // =========================================================
  // 4. 歌詞明信片（支援橫排畫冊與日系書頁直排）
  // =========================================================
  function wrapLyricFrame(photoCanvas, film) {
    const pw = photoCanvas.width;
    const ph = photoCanvas.height;
    const base = Math.min(pw, ph);
    const fMeta = getActiveFont();

    const title = state.songTitle.trim() || film.name;
    const artist = state.songArtist.trim() || film.label;
    const rawLyric = state.songLyric.trim();
    const lyricLines = rawLyric
      ? rawLyric.split(/\s*\/\s*/).filter(Boolean).slice(0, 2)
      : [];

    if (state.lyricVertical) {
      // 日系寫真書直排頁：左側放相片，右側留白直書歌詞與歌名
      const pad = Math.round(base * 0.056);
      const rightCol = Math.round(base * 0.26);
      const out = document.createElement('canvas');
      out.width = pw + pad * 2 + rightCol;
      out.height = ph + pad * 2;
      const ctx = out.getContext('2d');

      fillPaperTexture(ctx, out.width, out.height, '#f4f1ea', 5);
      ctx.drawImage(photoCanvas, pad, pad);
      ctx.strokeStyle = 'rgba(28, 26, 22, 0.10)';
      ctx.lineWidth = Math.max(1, base * 0.0014);
      ctx.strokeRect(pad, pad, pw, ph);

      // 右欄直排歌詞（從右往左排兩行）
      const lyricSize = Math.max(12, Math.round(base * 0.025));
      const stepY = lyricSize * 1.32;
      ctx.fillStyle = '#252320';
      ctx.font = makeFontStr(fMeta.weightSub, lyricSize, false);

      const colRightX = out.width - pad - rightCol * 0.24;
      const maxColH = ph * 0.68;

      if (lyricLines.length > 0) {
        lyricLines.forEach((line, i) => {
          const cx = colRightX - i * (lyricSize * 1.72);
          drawVerticalTextColumn(ctx, line, cx, pad + lyricSize * 0.9, stepY, maxColH);
        });
      } else {
        drawVerticalTextColumn(ctx, title, colRightX, pad + lyricSize * 0.9, stepY, maxColH);
      }

      // 右下角安靜落款：歌名／歌手／日期
      const metaSize = Math.max(9, Math.round(base * 0.0145));
      ctx.font = makeFontStr(fMeta.weightSub, metaSize, false);
      ctx.fillStyle = '#7c776d';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'alphabetic';
      const rightEdge = out.width - pad;
      const botY = pad + ph;
      drawSpacedText(ctx, formatPaperDate(state.dateText), rightEdge, botY, metaSize * 0.10, rightCol);
      drawSpacedText(ctx, artist, rightEdge, botY - metaSize * 1.65, metaSize * 0.10, rightCol);
      if (lyricLines.length > 0) {
        ctx.fillStyle = '#3c3934';
        ctx.font = makeFontStr(fMeta.weightTitle, metaSize * 1.08, false);
        drawSpacedText(ctx, title, rightEdge, botY - metaSize * 3.35, metaSize * 0.10, rightCol);
      }

      return out;
    }

    // 橫排歌詞明信片：寬裕留白、置中或雙欄安靜排版
    const padSide = Math.round(base * 0.068);
    const padTop = padSide;
    const padBottom = Math.round(base * (lyricLines.length > 1 ? 0.28 : 0.24));

    const out = document.createElement('canvas');
    out.width = pw + padSide * 2;
    out.height = ph + padTop + padBottom;
    const ctx = out.getContext('2d');

    fillPaperTexture(ctx, out.width, out.height, '#f4f1ea', 5);
    ctx.drawImage(photoCanvas, padSide, padTop);
    ctx.strokeStyle = 'rgba(28, 26, 22, 0.10)';
    ctx.lineWidth = Math.max(1, base * 0.0014);
    ctx.strokeRect(padSide, padTop, pw, ph);

    const centerX = out.width / 2;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const lyricSize = Math.max(12, Math.round(base * 0.024));
    const titleSize = Math.max(10, Math.round(base * 0.017));

    if (lyricLines.length > 0) {
      ctx.fillStyle = '#22211e';
      ctx.font = makeFontStr(fMeta.weightSub, lyricSize, false);
      const startY = padTop + ph + padBottom * (lyricLines.length > 1 ? 0.30 : 0.36);
      lyricLines.forEach((line, idx) => {
        drawSpacedText(ctx, line, centerX, startY + idx * lyricSize * 1.55, lyricSize * (fMeta.trackSub * 0.85), pw * 0.94);
      });

      // 極細短分隔線
      const dashY = padTop + ph + padBottom * (lyricLines.length > 1 ? 0.68 : 0.62);
      ctx.strokeStyle = 'rgba(34, 33, 30, 0.22)';
      ctx.lineWidth = Math.max(1, base * 0.0012);
      ctx.beginPath();
      ctx.moveTo(centerX - base * 0.032, dashY);
      ctx.lineTo(centerX + base * 0.032, dashY);
      ctx.stroke();

      ctx.fillStyle = '#777268';
      ctx.font = makeFontStr(fMeta.weightSub, titleSize, false);
      const credit = `${title}  —  ${artist}`;
      drawSpacedText(ctx, credit, centerX, padTop + ph + padBottom * 0.82, titleSize * fMeta.trackSub, pw * 0.92);
    } else {
      ctx.fillStyle = '#22211e';
      ctx.font = makeFontStr(fMeta.weightTitle, lyricSize * 1.05, false);
      drawSpacedText(ctx, title, centerX, padTop + ph + padBottom * 0.42, lyricSize * fMeta.trackTitle, pw * 0.9);

      ctx.fillStyle = '#7c776d';
      ctx.font = makeFontStr(fMeta.weightSub, titleSize, false);
      drawSpacedText(ctx, `${artist}  ·  ${formatPaperDate(state.dateText)}`, centerX, padTop + ph + padBottom * 0.68, titleSize * fMeta.trackSub, pw * 0.9);
    }

    return out;
  }

  // =========================================================
  // 5. 登機證／車票票根風（無花俏圖示，撕口虛線＋條碼）
  // =========================================================
  function wrapTicketFrame(photoCanvas, film) {
    const pw = photoCanvas.width;
    const ph = photoCanvas.height;
    const base = Math.min(pw, ph);
    const fMeta = getActiveFont();

    const padX = Math.round(base * 0.055);
    const headerH = Math.round(base * 0.072);
    const photoGap = Math.round(base * 0.042);
    const stubH = Math.round(base * 0.27);

    const out = document.createElement('canvas');
    out.width = pw + padX * 2;
    out.height = headerH + photoGap + ph + photoGap + stubH;
    const ctx = out.getContext('2d');

    fillPaperTexture(ctx, out.width, out.height, '#f0ece1', 6);

    // 頂部富士墨綠極簡票頭
    ctx.fillStyle = '#0b5d44';
    ctx.fillRect(0, 0, out.width, headerH);

    const headSize = Math.max(10, Math.round(base * 0.017));
    ctx.font = makeFontStr(600, headSize, true);
    ctx.fillStyle = '#eae6dc';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    drawSpacedText(ctx, 'BOARDING PASS  /  35MM', padX, headerH * 0.52, headSize * 0.14);
    ctx.textAlign = 'right';
    drawSpacedText(ctx, `NO.${String(state.frameCount).padStart(3, '0')}`, out.width - padX, headerH * 0.52, headSize * 0.12);

    // 票面照片
    const photoY = headerH + photoGap;
    ctx.drawImage(photoCanvas, padX, photoY);
    ctx.strokeStyle = 'rgba(25, 24, 21, 0.14)';
    ctx.lineWidth = Math.max(1, base * 0.0014);
    ctx.strokeRect(padX, photoY, pw, ph);

    // 撕線與左右半圓缺口
    const perfY = photoY + ph + photoGap;
    const notchR = Math.round(base * 0.022);
    ctx.save();
    ctx.strokeStyle = 'rgba(35, 33, 29, 0.24)';
    ctx.lineWidth = Math.max(1, base * 0.0016);
    ctx.setLineDash([Math.max(4, base * 0.009), Math.max(4, base * 0.008)]);
    ctx.beginPath();
    ctx.moveTo(notchR * 1.4, perfY);
    ctx.lineTo(out.width - notchR * 1.4, perfY);
    ctx.stroke();
    ctx.restore();

    // 左右半圓缺口（以深底色做出真實紙張切口視覺）
    ctx.fillStyle = '#171918';
    ctx.beginPath();
    ctx.arc(0, perfY, notchR, -Math.PI / 2, Math.PI / 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(out.width, perfY, notchR, Math.PI / 2, Math.PI * 1.5);
    ctx.fill();

    // 票根資訊區
    const fromTxt = (state.ticketFrom.trim() || 'TPE').toUpperCase();
    const toTxt = (state.ticketTo.trim() || 'KIX').toUpperCase();
    const noTxt = (state.ticketNo.trim() || 'FLIGHT 156').toUpperCase();
    const noteTxt = (state.ticketNote.trim() || film.code).toUpperCase();
    const dateStr = formatPaperDate(state.dateText);

    const routeY = perfY + stubH * 0.34;
    const bigSize = Math.max(18, Math.round(base * 0.048));
    const lblSize = Math.max(8, Math.round(base * 0.013));
    const valSize = Math.max(10, Math.round(base * 0.0175));

    // FROM -> TO 主字體
    ctx.fillStyle = '#1d1e1c';
    ctx.font = makeFontStr(fMeta.weightTitle, bigSize, false);
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    drawSpacedText(ctx, `${fromTxt}  →  ${toTxt}`, padX, routeY, bigSize * fMeta.trackTitle, pw * 0.68);

    // 右側極簡條碼（純幾何直線，以輸入字串決定寬窄分佈）
    const bcW = Math.round(pw * 0.25);
    const bcH = Math.round(stubH * 0.44);
    const bcX = out.width - padX - bcW;
    const bcY = perfY + stubH * 0.16;
    drawMinimalBarcode(ctx, `${fromTxt}${toTxt}${noTxt}${dateStr}`, bcX, bcY, bcW, bcH);

    // 下排欄位（DATE / NO. / NOTE）
    const metaTop = perfY + stubH * 0.68;
    const cols = [
      { label: 'DATE', value: dateStr, x: padX },
      { label: 'TRANSIT', value: noTxt, x: padX + pw * 0.28 },
      { label: 'FILM / NOTE', value: noteTxt, x: padX + pw * 0.56 }
    ];

    cols.forEach((col) => {
      ctx.textAlign = 'left';
      ctx.fillStyle = '#858075';
      ctx.font = makeFontStr(500, lblSize, true);
      drawSpacedText(ctx, col.label, col.x, metaTop, lblSize * 0.14);

      ctx.fillStyle = '#252522';
      ctx.font = makeFontStr(fMeta.weightSub, valSize, false);
      drawSpacedText(ctx, col.value, col.x, metaTop + valSize * 1.25, valSize * 0.08, pw * 0.26);
    });

    return out;
  }

  function drawMinimalBarcode(ctx, seedStr, x, y, w, h) {
    let hash = 2166136261;
    for (let i = 0; i < seedStr.length; i++) {
      hash ^= seedStr.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    ctx.fillStyle = '#222320';
    let cursor = x;
    const unit = Math.max(1.2, w / 56);
    let idx = 0;
    while (cursor < x + w - unit) {
      hash = (hash * 1664525 + 1013904223) | 0;
      const barUnits = ((hash >>> 24) % 3) + 1;
      const gapUnits = ((hash >>> 16) % 2) + 1;
      const bw = Math.min(barUnits * unit, x + w - cursor);
      if (idx % 2 === 0 || barUnits === 2) {
        ctx.fillRect(cursor, y, bw, h);
      }
      cursor += (barUnits + gapUnits) * unit;
      idx++;
    }
  }

  // =========================================================
  // 高解析度沖印輸出
  // =========================================================
  function exportHighRes() {
    if (!state.sourceImage) return;
    elExportBtn.disabled = true;
    showToast('暗房沖印中…');

    setTimeout(() => {
      try {
        const hiBase = createResizedCanvas(state.sourceImage, 2400);
        const resultCanvas = processPipeline(hiBase, false);

        resultCanvas.toBlob((blob) => {
          elExportBtn.disabled = false;
          if (!blob) {
            showToast('匯出失敗，請再試一次');
            return;
          }
          const film = getActiveFilm();
          const stampClean = formatPaperDate(state.dateText).replace(/\./g, '');
          const fileName = `Darkroom_${film.id}_${state.frame}_${stampClean}.jpg`;

          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = fileName;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 4000);

          state.frameCount = state.frameCount > 1 ? state.frameCount - 1 : 27;
          localStorage.setItem('kd_frame_counter', String(state.frameCount));
          elFrameCounter.textContent = String(state.frameCount).padStart(2, '0');
          showToast('沖印完成，已下載至相簿／下載資料夾');
        }, 'image/jpeg', 0.92);
      } catch (err) {
        console.error(err);
        elExportBtn.disabled = false;
        showToast('沖印發生錯誤');
      }
    }, 30);
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  initUI();
})();
