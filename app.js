(() => {
  'use strict';

  // =========================================================
  // 十七捲底片：7 日常底片 + 5 地區感性 + 5 攝影師藝術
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

    // --- 地區感性 (regional) ---
    {
      id: 'taiwansens',
      category: 'regional',
      code: 'TW SENS',
      label: 'TAIWAN SENSIBILITY',
      name: '台灣感性・潮濕微暖',
      accent: '#2e826d',
      defaultGrain: 21,
      halation: 0.16,
      pastelBloom: 0.18,
      coarseGrain: false,
      vignette: 0.14,
      grade: {
        lift: 12, contrast: 0.96, sat: 0.91,
        rGain: 1.02, gGain: 1.03, bGain: 0.98,
        shR: -8, shG: 9, shB: 8,
        hiR: 11, hiG: 6, hiB: -7,
        mono: false
      },
      tips: [
        '鎖定台灣日常街景元素：騎樓陰影、老舊磁磚、鐵窗花、紅綠燈、斑駁招牌、機車陣與便利商店燈光。',
        '不必躲開凌亂電線或微陰濕氣，稍微拉一點黑柔焦（10–20）更能帶出南國午後溫熱潮濕的懷舊感。',
        '構圖放輕鬆，把人物或街角小店當成生活片段，配「拼貼印樣」三格電影模式特別有國片感。'
      ]
    },
    {
      id: 'kyotowabi',
      category: 'regional',
      code: 'KYOTO',
      label: 'KYOTO MACHIYA / 町家',
      name: '京都感性・町家侘寂',
      accent: '#596b56',
      defaultGrain: 16,
      halation: 0,
      pastelBloom: 0.06,
      coarseGrain: false,
      vignette: 0.16,
      grade: {
        lift: 5, contrast: 1.09, sat: 0.83,
        rGain: 0.99, gGain: 1.01, bGain: 0.97,
        shR: -7, shG: 4, shB: 6,
        hiR: 7, hiG: 4, hiB: -5,
        mono: false
      },
      tips: [
        '專為深色格柵木造町家、雨後青苔、石板參道與低調暖簾調校，刻意壓低浮躁彩度。',
        '陰天或清晨沒人時最出片，拍神社鳥居或木窗時微調 -0.3 EV，深木紋層次不會糊成一團。',
        '搭「細明宋體」與「歌詞明信片」日文書頁直排，很有古都散步隨筆的靜氣。'
      ]
    },
    {
      id: 'hokkaidosnow',
      category: 'regional',
      code: 'NORTH',
      label: 'HOKKAIDO WINTER / 北國',
      name: '北國感性・雪藍清冷',
      accent: '#5b8ea8',
      defaultGrain: 12,
      halation: 0,
      pastelBloom: 0.14,
      coarseGrain: false,
      vignette: 0.06,
      grade: {
        lift: 13, contrast: 1.04, sat: 0.87,
        rGain: 0.96, gGain: 1.01, bGain: 1.09,
        shR: -11, shG: 3, shB: 16,
        hiR: 2, hiG: 4, hiB: 9,
        deYellow: 0.22,
        mono: false
      },
      tips: [
        '拍雪景、海港冬季陰天或清冷清晨時，手機常把白雪拍成髒灰或偏黃，這捲會自動淨化黃濁感。',
        '拍攝現場手動拉亮 +0.3 至 +0.7 EV，留出一點紅色郵筒、車站標牌或路燈當冷色畫面裡的暖點。',
        '很適合搭「橫式登機證」票根，記下飛往冬日北國或關西海線的移動瞬間。'
      ]
    },
    {
      id: 'setouchi',
      category: 'regional',
      code: 'SETOUCHI',
      label: 'SETOUCHI SALT / 瀨戶內',
      name: '瀨戶內海・海風鹽白',
      accent: '#3e8c96',
      defaultGrain: 13,
      halation: 0,
      pastelBloom: 0.12,
      coarseGrain: false,
      vignette: 0.07,
      grade: {
        lift: 12, contrast: 0.98, sat: 0.94,
        rGain: 0.99, gGain: 1.04, bGain: 1.05,
        shR: -9, shG: 8, shB: 12,
        hiR: 6, hiG: 4, hiB: -2,
        deYellow: 0.14,
        mono: false
      },
      tips: [
        '適合渡輪甲板、海邊小鎮（像伊根舟屋或港町）、清水模建築與陽光曬白的馬路。',
        '構圖保留大面積海面與淡藍天空，讓建築線條安靜停在畫面下三分之一。',
        '水平線歪一點點就會破壞海景寧靜感，進「暗房微調」用水平校正把海平面拉直。'
      ]
    },
    {
      id: 'seoulmono',
      category: 'regional',
      code: 'SEOUL',
      label: 'SEOUL CONCRETE / 聖水',
      name: '首爾感性・冷灰水泥',
      accent: '#6d747a',
      defaultGrain: 10,
      halation: 0,
      pastelBloom: 0,
      coarseGrain: false,
      vignette: 0.09,
      grade: {
        lift: 8, contrast: 1.08, sat: 0.78,
        rGain: 0.97, gGain: 0.99, bGain: 1.03,
        shR: -4, shG: -1, shB: 7,
        hiR: 1, hiG: 2, hiB: 4,
        mono: false
      },
      tips: [
        '專攻極簡咖啡廳、清水模牆面、紅磚改造空間、金屬桌椅與極簡穿搭街拍。',
        '降低環境雜色干擾，讓畫面自然收斂成冷灰、白、黑與溫潤木色四個色階。',
        '配「極簡黑體」或「窄版印刷」的「沖印相紙」與「黑膠唱片」炭黑側標非常乾淨。'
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
        '進「暗房微調」切到 1:1 正方形裁切，最能還原她用 6x6 雙眼相機看世界的靜謐節奏。',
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
        '本捲內建 2x2 粗銀鹽團塊顆粒與重黑反差，配 35mm 黑邊或暗房炭黑拼貼很有印樣氣勢。'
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
        '高光會自然暈開微弱琥珀紅光暈，搭「黑膠唱片」或「拼貼印樣」三格電影模式很有畫面感。'
      ]
    }
  ];

  const SCENE_TIPS = {
    overcast: [
      '陰天是天然柔光箱，但天空容易過曝成死白；構圖時把天空壓到 1/4 以內，多拍街道建築與地面材質。',
      '尋找畫面裡的一小塊高彩度點綴（紅郵筒、暖色燈籠、招牌字），陰天配 Classic Neg、台灣感性或 Leiter 會特別出挑。',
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

  // 四款極簡離線字體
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
    // 拼貼用額外照片陣列（最多 3 張副圖，連主圖共 4 張）
    extraImages: [],         // [{ source, preview }]
    autoValues: null,
    autoActive: false,
    filmCategory: 'all',     // 'all' | 'daily' | 'regional' | 'artist'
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
    frame: 'none',           // 'none' | 'paper' | 'film35' | 'album' | 'lyric' | 'collage' | 'ticket'
    frameSubtab: 'font',     // 'font' | 'text' | 'date'
    fontStyle: 'gothic',
    dateStamp: true,
    dateText: formatQuartzDate(new Date()),
    paperMeta: true,
    paperNote: '',
    // 黑膠唱片
    albumObi: 'dark',
    albumTitle: '',
    albumArtist: '',
    // 歌詞明信片
    lyricVertical: false,
    lyricBody: '',
    lyricSong: '',
    lyricArtist: '',
    // 拼貼印樣
    collageLayout: '2up',    // '2up' | '3strip' | '4grid'
    collageBg: 'cream',      // 'cream' | 'dark'
    collageTitle: '',
    // 登機證票根
    ticketDir: 'vert',       // 'vert' | 'horiz'
    ticketFrom: 'TPE',
    ticketTo: 'KIX',
    ticketNo: 'CI 156',
    ticketNote: 'WINDOW SEAT',
    comparing: false,
    frameCount: Number(localStorage.getItem('kd_frame_counter') || 27)
  };

  const $ = (id) => document.getElementById(id);
  const elFileInput = $('fileInput');
  const elCollageFilesInput = $('collageFilesInput');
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

  // Panel 3 DOM
  const elFrameQuickResetBtn = $('frameQuickResetBtn');
  const elFontDisabledHint = $('fontDisabledHint');
  const elFontActiveArea = $('fontActiveArea');
  const elOptPaperRow = $('optPaperRow');
  const elOptAlbumRow = $('optAlbumRow');
  const elOptLyricRow = $('optLyricRow');
  const elOptCollageRow = $('optCollageRow');
  const elOptTicketRow = $('optTicketRow');
  const elOptSimpleHint = $('optSimpleHint');

  const elAddCollageBtn = $('addCollageBtn');
  const elCollageCountLabel = $('collageCountLabel');
  const elClearCollageBtn = $('clearCollageBtn');

  const elTextDisabledHint = $('textDisabledHint');
  const elFieldsPaper = $('fieldsPaper');
  const elFieldsAlbum = $('fieldsAlbum');
  const elFieldsLyric = $('fieldsLyric');
  const elFieldsCollage = $('fieldsCollage');
  const elFieldsTicket = $('fieldsTicket');

  const elDateStampToggle = $('dateStampToggle');
  const elDateStampInput = $('dateStampInput');
  const elPaperMetaToggle = $('paperMetaToggle');
  const elPaperNoteInput = $('paperNoteInput');
  const elAlbumTitleInput = $('albumTitleInput');
  const elAlbumArtistInput = $('albumArtistInput');
  const elClearAlbumBtn = $('clearAlbumBtn');
  const elLyricBodyInput = $('lyricBodyInput');
  const elLyricSongInput = $('lyricSongInput');
  const elLyricArtistInput = $('lyricArtistInput');
  const elCollageTitleInput = $('collageTitleInput');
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
    updateCollageStatus();

    // 濾鏡分類
    document.querySelectorAll('.cat-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.cat-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.filmCategory = btn.dataset.cat;
        buildFilmWheel();
      });
    });

    // 主分頁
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

    // 匯入主相片
    elFileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) loadPhotoFile(file);
      e.target.value = '';
    });

    // 匯入拼貼副照片（可一次多選 1–3 張）
    elCollageFilesInput.addEventListener('change', (e) => {
      const files = e.target.files ? Array.from(e.target.files) : [];
      if (files.length > 0) loadExtraCollageFiles(files);
      e.target.value = '';
    });

    elAddCollageBtn.addEventListener('click', () => elCollageFilesInput.click());
    elClearCollageBtn.addEventListener('click', () => {
      clearExtraImages();
      updateCollageStatus();
      scheduleRender();
      showToast('已清除拼貼副圖');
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

    // 面板 3：釘選相紙切換 + 三子分頁
    document.querySelectorAll('.frame-opt').forEach((btn) => {
      btn.addEventListener('click', () => selectFrame(btn.dataset.frame));
    });

    elFrameQuickResetBtn.addEventListener('click', () => {
      selectFrame('none');
      showToast('已回復純圖無框');
    });

    document.querySelectorAll('.subtab-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchFrameSubtab(btn.dataset.sub));
    });

    // 字體切換
    document.querySelectorAll('.font-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.font-opt').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.fontStyle = btn.dataset.font;
        scheduleRender();
      });
    });

    // 黑膠側標色系
    document.querySelectorAll('.seg-btn[data-obi]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.seg-btn[data-obi]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.albumObi = btn.dataset.obi;
        scheduleRender();
      });
    });

    // 歌詞明信片排向
    document.querySelectorAll('.seg-btn[data-lydir]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.seg-btn[data-lydir]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.lyricVertical = btn.dataset.lydir === 'vert';
        scheduleRender();
      });
    });

    // 拼貼格數與底紙
    document.querySelectorAll('.seg-btn[data-collage]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.seg-btn[data-collage]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.collageLayout = btn.dataset.collage;
        updateCollageStatus();
        scheduleRender();
      });
    });

    document.querySelectorAll('.seg-btn[data-cbg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.seg-btn[data-cbg]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.collageBg = btn.dataset.cbg;
        scheduleRender();
      });
    });

    // 登機證方向（直式／橫式）
    document.querySelectorAll('.seg-btn[data-tdir]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.seg-btn[data-tdir]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.ticketDir = btn.dataset.tdir;
        scheduleRender();
      });
    });

    // 收鍵盤按鈕
    document.querySelectorAll('[data-blur]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (document.activeElement && document.activeElement.blur) {
          document.activeElement.blur();
        }
      });
    });

    // 文字輸入綁定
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

    elAlbumTitleInput.addEventListener('input', () => {
      state.albumTitle = elAlbumTitleInput.value;
      scheduleRender();
    });
    elAlbumArtistInput.addEventListener('input', () => {
      state.albumArtist = elAlbumArtistInput.value;
      scheduleRender();
    });
    elClearAlbumBtn.addEventListener('click', () => {
      state.albumTitle = '';
      state.albumArtist = '';
      elAlbumTitleInput.value = '';
      elAlbumArtistInput.value = '';
      scheduleRender();
    });

    elLyricBodyInput.addEventListener('input', () => {
      state.lyricBody = elLyricBodyInput.value;
      scheduleRender();
    });
    elLyricSongInput.addEventListener('input', () => {
      state.lyricSong = elLyricSongInput.value;
      scheduleRender();
    });
    elLyricArtistInput.addEventListener('input', () => {
      state.lyricArtist = elLyricArtistInput.value;
      scheduleRender();
    });

    elCollageTitleInput.addEventListener('input', () => {
      state.collageTitle = elCollageTitleInput.value;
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

    // 拍攝小抄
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

  function selectFrame(frameId) {
    state.frame = frameId;
    document.querySelectorAll('.frame-opt').forEach((b) => {
      const active = b.dataset.frame === frameId;
      b.classList.toggle('active', active);
      if (active) {
        b.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });
    if (document.activeElement && document.activeElement.tagName === 'INPUT') {
      document.activeElement.blur();
    }
    syncFrameControlVisibility();
    scheduleRender();
  }

  function switchFrameSubtab(subKey) {
    state.frameSubtab = subKey;
    document.querySelectorAll('.subtab-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.sub === subKey);
    });
    document.querySelectorAll('.subpanel').forEach((p) => {
      p.classList.toggle('active', p.id === 'subpanel-' + subKey);
    });
  }

  function syncFrameControlVisibility() {
    const f = state.frame;
    const isNone = f === 'none';

    elFrameQuickResetBtn.classList.toggle('hidden', isNone);

    elFontDisabledHint.classList.toggle('hidden', !isNone);
    elFontActiveArea.classList.toggle('hidden', isNone);
    elOptPaperRow.classList.toggle('hidden', f !== 'paper');
    elOptAlbumRow.classList.toggle('hidden', f !== 'album');
    elOptLyricRow.classList.toggle('hidden', f !== 'lyric');
    elOptCollageRow.classList.toggle('hidden', f !== 'collage');
    elOptTicketRow.classList.toggle('hidden', f !== 'ticket');
    elOptSimpleHint.classList.toggle('hidden', f !== 'film35');

    const noTextFields = (f === 'none' || f === 'film35');
    elTextDisabledHint.classList.toggle('hidden', !noTextFields);
    elFieldsPaper.classList.toggle('hidden', f !== 'paper');
    elFieldsAlbum.classList.toggle('hidden', f !== 'album');
    elFieldsLyric.classList.toggle('hidden', f !== 'lyric');
    elFieldsCollage.classList.toggle('hidden', f !== 'collage');
    elFieldsTicket.classList.toggle('hidden', f !== 'ticket');
  }

  function updateCollageStatus() {
    const need = state.collageLayout === '4grid' ? 4 : state.collageLayout === '3strip' ? 3 : 2;
    const loaded = (state.sourceImage ? 1 : 0) + state.extraImages.length;
    if (state.extraImages.length > 0) {
      elCollageCountLabel.textContent = `已裝 ${Math.min(loaded, need)}/${need} 張（同捲底片調色）`;
      elClearCollageBtn.classList.remove('hidden');
    } else {
      elCollageCountLabel.textContent = `目前 ${loaded}/${need} 張（未補圖將自動切細節格）`;
      elClearCollageBtn.classList.add('hidden');
    }
  }

  function clearExtraImages() {
    state.extraImages.forEach((item) => {
      if (item.source && item.source.close) {
        try { item.source.close(); } catch (_) {}
      }
    });
    state.extraImages = [];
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
      let tagHtml = '<span class="fc-tag">FILM</span>';
      if (film.category === 'artist') tagHtml = '<span class="fc-tag art">ART</span>';
      else if (film.category === 'regional') tagHtml = '<span class="fc-tag loc">LOC</span>';
      btn.innerHTML = `<div class="fc-top"><span class="fc-code">${film.code}</span>${tagHtml}</div><span class="fc-name">${film.name}</span>`;
      btn.addEventListener('click', () => selectFilm(film.id));
      elFilmWheel.appendChild(btn);
    });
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
    if (film.category === 'artist') {
      elTipsKicker.textContent = 'PHOTOGRAPHER STUDY / 攝影師風格小抄';
      elTipsFilmHeading.textContent = '這套藝術風格怎麼拍最對味';
    } else if (film.category === 'regional') {
      elTipsKicker.textContent = 'REGIONAL SENSIBILITY / 地區感性小抄';
      elTipsFilmHeading.textContent = '這捲地區感性怎麼拍最對味';
    } else {
      elTipsKicker.textContent = 'FILM BOX BACK / 底片盒拍攝小抄';
      elTipsFilmHeading.textContent = '目前底片建議拍法';
    }
    elTipsFilmTitle.textContent = `${film.code}｜${film.name}`;
    elFilmTipsList.innerHTML = film.tips.map((t) => `<li>${t}</li>`).join('');
  }

  function renderSceneTips(sceneKey) {
    const list = SCENE_TIPS[sceneKey] || SCENE_TIPS.overcast;
    elSceneTipsList.innerHTML = list.map((t) => `<li>${t}</li>`).join('');
  }

  // =========================================================
  // 圖片解碼與多圖拼貼載入
  // =========================================================
  async function decodeImageFile(file) {
    if (window.createImageBitmap) {
      return await createImageBitmap(file, { imageOrientation: 'from-image' });
    }
    return await new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
      img.onerror = (e) => { URL.revokeObjectURL(url); reject(e); };
      img.src = url;
    });
  }

  async function loadPhotoFile(file) {
    try {
      const detectedDate = await extractExifDate(file);
      state.dateText = detectedDate;
      elDateStampInput.value = detectedDate;

      const imgObj = await decodeImageFile(file);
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

      updateCollageStatus();
      renderPreview();
      showToast('底片已裝妥');
    } catch (err) {
      console.error(err);
      showToast('讀取相片失敗，請換一張再試');
    }
  }

  async function loadExtraCollageFiles(files) {
    try {
      const slice = files.slice(0, 3);
      clearExtraImages();
      for (const f of slice) {
        const imgObj = await decodeImageFile(f);
        const prev = createResizedCanvas(imgObj, 720);
        state.extraImages.push({ source: imgObj, preview: prev });
      }
      // 若尚未裝主圖，直接把第一張升級為主圖
      if (!state.sourceImage && state.extraImages.length > 0) {
        const first = state.extraImages.shift();
        state.sourceImage = first.source;
        state.previewBase = createResizedCanvas(first.source, 1080);
        elEmptyState.classList.add('hidden');
        elCanvasWrap.classList.remove('hidden');
        elExportBtn.disabled = false;
      }
      updateCollageStatus();
      renderPreview();
      showToast(`已補入 ${state.extraImages.length} 張拼貼副圖`);
    } catch (err) {
      console.error(err);
      showToast('讀取拼貼照失敗');
    }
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
  // 一鍵自動校正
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
      sumR += r; sumG += g; sumB += b; sumL += l;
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
  // 影像處理管線（拆分「單張調色」與「相紙外框」以便拼貼複用）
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
    const out = renderComposite(state.previewBase, state.extraImages.map((e) => e.preview), state.comparing, false);
    elCanvas.width = out.width;
    elCanvas.height = out.height;
    const ctx = elCanvas.getContext('2d');
    ctx.drawImage(out, 0, 0);
  }

  // 單張照片的幾何 + 暗房調色 + 膠片 + 顆粒 + 光暈（不含相紙）
  function gradeSingleCanvas(sourceCanvas, cropOverride, applyStamp) {
    const geoCanvas = applyGeometry(sourceCanvas, cropOverride, state.straighten / 10);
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
          r *= expMul; gr *= expMul; b *= expMul;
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
          r += delta; gr += delta; b += delta;
        }

        if (blurData) {
          const amt = clarityAmt * 0.55;
          r += (r - blurData[idx]) * amt;
          gr += (gr - blurData[idx + 1]) * amt;
          b += (b - blurData[idx + 2]) * amt;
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

            fr *= g.rGain; fg *= g.gGain; fb *= g.bGain;

            const lum = clamp((0.299 * fr + 0.587 * fg + 0.114 * fb) / 255, 0, 1);
            const shW = (1 - lum) * (1 - lum);
            const hiW = lum * lum;
            fr += g.shR * shW + g.hiR * hiW;
            fg += g.shG * shW + g.hiG * hiW;
            fb += g.shB * shW + g.hiB * hiW;

            if (g.redShift && fr > fg && fr > fb) {
              const warmth = clamp((fr - Math.max(fg, fb)) / 255, 0, 1);
              fg -= warmth * 20 * g.redShift * 6;
              fb -= warmth * 10 * g.redShift * 6;
            }

            if (g.richReds && fr > fb + 14) {
              const redDom = clamp((fr - fb) / 255, 0, 1);
              fr += redDom * 48 * g.richReds;
              fg += redDom * 10 * g.richReds;
              fb -= redDom * 26 * g.richReds;
            }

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
            r *= vFactor; gr *= vFactor; b *= vFactor;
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
          r += n; gr += n; b += n;
        }

        data[idx] = clamp(r, 0, 255);
        data[idx + 1] = clamp(gr, 0, 255);
        data[idx + 2] = clamp(b, 0, 255);
      }
    }

    ctx.putImageData(imgData, 0, 0);

    const totalMist = clamp((state.mist / 100) * 0.42 + (film.pastelBloom || 0) * intensity * 0.55, 0, 0.62);
    if (totalMist > 0.01) {
      applyOpticalBloom(geoCanvas, totalMist, film.pastelBloom > 0.3 ? 148 : 165, null);
    }

    if (film.halation > 0 && intensity > 0) {
      applyOpticalBloom(geoCanvas, film.halation * intensity * 0.58, 204, [255, 76, 32]);
    }

    if (applyStamp && state.dateStamp && state.dateText.trim()) {
      drawQuartzDateStamp(geoCanvas, state.dateText.trim());
    }

    return geoCanvas;
  }

  function renderComposite(mainCanvas, extraCanvases, rawOnly, isHighRes) {
    if (rawOnly) {
      return applyGeometry(mainCanvas, state.crop, 0);
    }

    const film = getActiveFilm();

    // 拼貼印樣模式：將主圖與副圖統一走同一捲底片調色後排版
    if (state.frame === 'collage') {
      const gradedMain = gradeSingleCanvas(mainCanvas, 'orig', false);
      const gradedExtras = extraCanvases.map((c) => gradeSingleCanvas(c, 'orig', false));
      return wrapCollageSheet(gradedMain, gradedExtras, film, isHighRes);
    }

    const effectiveCrop = state.frame === 'album' ? '1:1' : state.crop;
    const graded = gradeSingleCanvas(mainCanvas, effectiveCrop, true);

    switch (state.frame) {
      case 'paper':
        return wrapPaperFrame(graded, film);
      case 'film35':
        return wrap35mmFrame(graded, film);
      case 'album':
        return wrapVinylObiCover(graded, film);
      case 'lyric':
        return wrapLyricPostcard(graded, film);
      case 'ticket':
        return state.ticketDir === 'horiz'
          ? wrapTicketHorizontal(graded, film)
          : wrapTicketVertical(graded, film);
      default:
        return graded;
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
  // 90s 石英日期章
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
  // 共通紙紋、裁切貼圖與極簡排版工具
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

  // 以 Cover 方式將圖片乾淨填入指定矩形（可選偏移焦點 fx, fy 與倍率 zoom，單張拼貼自動取不同細節）
  function drawCoverRect(ctx, src, dx, dy, dw, dh, fx, fy, zoom) {
    const sw = src.width;
    const sh = src.height;
    const targetRatio = dw / dh;
    const srcRatio = sw / sh;
    let cw = sw, ch = sh;
    if (srcRatio > targetRatio) {
      cw = sh * targetRatio;
    } else {
      ch = sw / targetRatio;
    }
    const z = zoom || 1;
    cw /= z;
    ch /= z;
    const focusX = fx !== undefined ? fx : 0.5;
    const focusY = fy !== undefined ? fy : 0.5;
    const sx = clamp(sw * focusX - cw / 2, 0, Math.max(0, sw - cw));
    const sy = clamp(sh * focusY - ch / 2, 0, Math.max(0, sh - ch));

    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(src, sx, sy, cw, ch, dx, dy, dw, dh);
    ctx.restore();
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

  function isMostlyLatin(str) {
    const clean = str.replace(/\s+/g, '');
    if (!clean) return false;
    const latin = (clean.match(/[A-Za-z0-9\-.\x27&]/g) || []).length;
    return latin / clean.length > 0.65;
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
      if (ch === '—' || ch === '–' || ch === '-' || ch === '「' || ch === '」' || ch === '（' || ch === '）' || ch === '《' || ch === '》') {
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
    const padSide = Math.round(base * 0.05);
    const padTop = padSide;
    const padBottom = state.paperMeta ? Math.round(base * 0.13) : Math.round(base * 0.065);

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
  // 3. 黑膠唱片封套（1:1 滿版封面 ＋ 乾淨平貼日盤 OBI 側標，完全移除假陰影）
  // =========================================================
  function wrapVinylObiCover(photoCanvas, film) {
    const size = photoCanvas.width; // 1:1 square
    const out = document.createElement('canvas');
    out.width = size;
    out.height = size;
    const ctx = out.getContext('2d');

    // 1. 左側日盤 OBI 側標寬度（17.5%），右側完整放照片不再被陰影遮髒
    const obiW = Math.round(size * 0.175);
    const artW = size - obiW;

    // 照片以乾淨 Cover 完整填入側標右側區域（不會被切臉、也不會有陰影蓋圖）
    drawCoverRect(ctx, photoCanvas, obiW, 0, artW, size, 0.5, 0.5, 1);

    const obiThemes = {
      dark:  { bg: '#181a19', ink: '#ece8dc', sub: '#9e9a8f', accent: '#d9532f', line: 'rgba(236,232,220,0.18)', seam: 'rgba(255,255,255,0.12)' },
      cream: { bg: '#efeae0', ink: '#1b1c1b', sub: '#6f6b62', accent: '#0b5d44', line: 'rgba(27,28,27,0.16)', seam: 'rgba(27,28,27,0.14)' },
      fuji:  { bg: '#0b5d44', ink: '#f2eee4', sub: '#bad3c8', accent: '#e87643', line: 'rgba(242,238,228,0.22)', seam: 'rgba(242,238,228,0.18)' }
    };
    const th = obiThemes[state.albumObi] || obiThemes.dark;

    // 紙帶底色與紙紋（零假投影陰影）
    const obiBuf = document.createElement('canvas');
    obiBuf.width = obiW;
    obiBuf.height = size;
    const octx = obiBuf.getContext('2d');
    fillPaperTexture(octx, obiW, size, th.bg, 5);
    ctx.drawImage(obiBuf, 0, 0);

    // 側標與相片交界僅保留 1px 俐落紙邊切線
    ctx.strokeStyle = th.seam;
    ctx.lineWidth = Math.max(1, size * 0.0012);
    ctx.beginPath();
    ctx.moveTo(obiW + 0.5, 0);
    ctx.lineTo(obiW + 0.5, size);
    ctx.stroke();

    const padX = Math.round(obiW * 0.14);
    const fMeta = getActiveFont();
    const catSize = Math.max(9, Math.round(size * 0.0145));
    const smallSize = Math.max(8, Math.round(size * 0.0125));

    ctx.fillStyle = th.accent;
    ctx.fillRect(0, 0, obiW, Math.round(size * 0.014));

    ctx.fillStyle = th.sub;
    ctx.font = makeFontStr(600, catSize, true);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    drawSpacedText(ctx, 'STEREO', obiW / 2, size * 0.048, catSize * 0.14, obiW - padX * 2);

    ctx.font = makeFontStr(500, smallSize, true);
    drawSpacedText(ctx, `SDR-${String(state.frameCount).padStart(2, '0')}`, obiW / 2, size * 0.074, smallSize * 0.10, obiW - padX * 2);

    ctx.strokeStyle = th.line;
    ctx.lineWidth = Math.max(1, size * 0.0014);
    ctx.beginPath();
    ctx.moveTo(padX, size * 0.105);
    ctx.lineTo(obiW - padX, size * 0.105);
    ctx.stroke();

    const title = state.albumTitle.trim() || film.name;
    const artist = state.albumArtist.trim() || film.label;
    const bodyTop = size * 0.145;
    const bodyBot = size * 0.815;
    const bodyH = bodyBot - bodyTop;

    const titleSize = Math.max(14, Math.round(size * 0.031));
    const artistSize = Math.max(10, Math.round(size * 0.018));

    if (isMostlyLatin(title)) {
      ctx.save();
      ctx.translate(obiW * 0.56, bodyTop + bodyH * 0.45);
      ctx.rotate(Math.PI / 2);
      ctx.fillStyle = th.ink;
      ctx.font = makeFontStr(fMeta.weightTitle, titleSize, false);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      drawSpacedText(ctx, title.toUpperCase(), 0, 0, titleSize * fMeta.trackTitle, bodyH * 0.86);
      ctx.restore();
    } else {
      ctx.fillStyle = th.ink;
      ctx.font = makeFontStr(fMeta.weightTitle, titleSize, false);
      drawVerticalTextColumn(ctx, title, obiW * 0.62, bodyTop + titleSize * 0.6, titleSize * 1.24, bodyH * 0.82);
    }

    if (isMostlyLatin(artist)) {
      ctx.save();
      ctx.translate(obiW * 0.28, bodyTop + bodyH * 0.48);
      ctx.rotate(Math.PI / 2);
      ctx.fillStyle = th.sub;
      ctx.font = makeFontStr(fMeta.weightSub, artistSize, false);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      drawSpacedText(ctx, artist.toUpperCase(), 0, 0, artistSize * fMeta.trackSub, bodyH * 0.78);
      ctx.restore();
    } else {
      ctx.fillStyle = th.sub;
      ctx.font = makeFontStr(fMeta.weightSub, artistSize, false);
      drawVerticalTextColumn(ctx, artist, obiW * 0.28, bodyTop + artistSize * 1.4, artistSize * 1.25, bodyH * 0.76);
    }

    ctx.strokeStyle = th.line;
    ctx.beginPath();
    ctx.moveTo(padX, size * 0.845);
    ctx.lineTo(obiW - padX, size * 0.845);
    ctx.stroke();

    const discR = Math.round(size * 0.017);
    const discY = size * 0.895;
    ctx.strokeStyle = th.ink;
    ctx.globalAlpha = 0.68;
    ctx.lineWidth = Math.max(1, size * 0.0016);
    ctx.beginPath();
    ctx.arc(obiW / 2, discY, discR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(obiW / 2, discY, discR * 0.3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;

    ctx.fillStyle = th.sub;
    ctx.font = makeFontStr(500, smallSize, true);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const yearStr = formatPaperDate(state.dateText).slice(0, 4);
    drawSpacedText(ctx, `33⅓ · ${yearStr}`, obiW / 2, size * 0.948, smallSize * 0.08, obiW - padX * 1.5);

    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = Math.max(1, size * 0.0014);
    ctx.strokeRect(0.5, 0.5, size - 1, size - 1);

    return out;
  }

  // =========================================================
  // 4. 歌詞明信片
  // =========================================================
  function wrapLyricPostcard(photoCanvas, film) {
    const pw = photoCanvas.width;
    const ph = photoCanvas.height;
    const base = Math.min(pw, ph);
    const fMeta = getActiveFont();

    const rawLyric = state.lyricBody.trim();
    const lyricLines = rawLyric
      ? rawLyric.split(/\s*\/\s*/).filter(Boolean).slice(0, 2)
      : [];
    const song = state.lyricSong.trim();
    const artist = state.lyricArtist.trim();

    if (state.lyricVertical) {
      const pad = Math.round(base * 0.064);
      const rightCol = Math.round(base * 0.30);
      const out = document.createElement('canvas');
      out.width = pw + pad * 2 + rightCol;
      out.height = ph + pad * 2;
      const ctx = out.getContext('2d');

      fillPaperTexture(ctx, out.width, out.height, '#f6f3ec', 5);
      ctx.drawImage(photoCanvas, pad, pad);
      ctx.strokeStyle = 'rgba(28, 26, 22, 0.09)';
      ctx.lineWidth = Math.max(1, base * 0.0014);
      ctx.strokeRect(pad, pad, pw, ph);

      const lyricSize = Math.max(13, Math.round(base * 0.026));
      const stepY = lyricSize * 1.34;
      ctx.fillStyle = '#22201d';
      ctx.font = makeFontStr(fMeta.weightSub, lyricSize, false);

      const colRightX = out.width - pad - rightCol * 0.24;
      const maxColH = ph * 0.68;

      if (lyricLines.length > 0) {
        lyricLines.forEach((line, i) => {
          const cx = colRightX - i * (lyricSize * 1.85);
          drawVerticalTextColumn(ctx, line, cx, pad + lyricSize * 0.9, stepY, maxColH);
        });
      } else {
        drawVerticalTextColumn(ctx, song || film.name, colRightX, pad + lyricSize * 0.9, stepY, maxColH);
      }

      const metaSize = Math.max(9, Math.round(base * 0.015));
      const rightEdge = out.width - pad;
      const botY = pad + ph;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'alphabetic';

      ctx.fillStyle = '#8b857a';
      ctx.font = makeFontStr(400, metaSize, true);
      drawSpacedText(ctx, formatPaperDate(state.dateText), rightEdge, botY, metaSize * 0.10, rightCol);

      const creditLine = [song ? `「${song}」` : '', artist].filter(Boolean).join(' ') || film.label;
      ctx.fillStyle = '#4e4a43';
      ctx.font = makeFontStr(fMeta.weightSub, metaSize * 1.05, false);
      drawSpacedText(ctx, creditLine, rightEdge, botY - metaSize * 1.85, metaSize * 0.08, rightCol * 1.05);

      return out;
    }

    const padSide = Math.round(base * 0.075);
    const padTop = padSide;
    const padBottom = Math.round(base * 0.30);

    const out = document.createElement('canvas');
    out.width = pw + padSide * 2;
    out.height = ph + padTop + padBottom;
    const ctx = out.getContext('2d');

    fillPaperTexture(ctx, out.width, out.height, '#f6f3ec', 5);
    ctx.drawImage(photoCanvas, padSide, padTop);
    ctx.strokeStyle = 'rgba(28, 26, 22, 0.09)';
    ctx.lineWidth = Math.max(1, base * 0.0014);
    ctx.strokeRect(padSide, padTop, pw, ph);

    const lyricSize = Math.max(13, Math.round(base * 0.025));
    const metaSize = Math.max(10, Math.round(base * 0.016));
    const blockTop = padTop + ph + padBottom * 0.28;

    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';

    if (lyricLines.length > 0) {
      ctx.fillStyle = '#1f1e1b';
      ctx.font = makeFontStr(fMeta.weightSub, lyricSize, false);
      lyricLines.forEach((line, idx) => {
        drawSpacedText(ctx, line, padSide, blockTop + idx * lyricSize * 1.62, lyricSize * (fMeta.trackSub * 0.8), pw * 0.95);
      });
    } else {
      ctx.fillStyle = '#2b2925';
      ctx.font = makeFontStr(fMeta.weightTitle, lyricSize * 1.05, false);
      drawSpacedText(ctx, song || film.name, padSide, blockTop + lyricSize * 0.4, lyricSize * fMeta.trackTitle, pw * 0.9);
    }

    const creditY = padTop + ph + padBottom * 0.80;
    const creditParts = [];
    if (song) creditParts.push(`「${song}」`);
    if (artist) creditParts.push(artist);
    const creditTxt = creditParts.length > 0
      ? creditParts.join('  —  ')
      : `${film.label}  ·  ${formatPaperDate(state.dateText)}`;

    ctx.fillStyle = '#7e796f';
    ctx.font = makeFontStr(fMeta.weightSub, metaSize, false);
    ctx.textAlign = 'right';
    drawSpacedText(ctx, creditTxt, out.width - padSide, creditY, metaSize * fMeta.trackSub, pw * 0.72);

    if (creditParts.length > 0) {
      ctx.fillStyle = '#a29c91';
      ctx.font = makeFontStr(400, metaSize * 0.9, true);
      ctx.textAlign = 'left';
      drawSpacedText(ctx, formatPaperDate(state.dateText), padSide, creditY, metaSize * 0.10, pw * 0.25);
    }

    return out;
  }

  // =========================================================
  // 5. 拼貼印樣（雙格 / 三格電影 / 四格印樣；支援多圖與單圖自動細節切格）
  // =========================================================
  function wrapCollageSheet(mainPhoto, extraPhotos, film, isHighRes) {
    const allPhotos = [mainPhoto, ...extraPhotos];
    const isDark = state.collageBg === 'dark';
    const bgHex = isDark ? '#151716' : '#f3f0e8';
    const inkMain = isDark ? '#dedad0' : '#4a4740';
    const inkSub = isDark ? '#8e8a80' : '#7f7a70';
    const borderStroke = isDark ? 'rgba(255,255,255,0.09)' : 'rgba(28,26,22,0.10)';

    const unit = isHighRes ? 1800 : 960;
    let outW, outH, slots;
    const pad = Math.round(unit * 0.055);
    const gap = Math.round(unit * 0.024);
    const footH = Math.round(unit * 0.095);

    if (state.collageLayout === '2up') {
      // 雙格並排（類似開本攝影書跨頁）
      const cellW = Math.round(unit * 0.48);
      const cellH = Math.round(cellW * 1.25);
      outW = pad * 2 + cellW * 2 + gap;
      outH = pad + cellH + footH;
      slots = [
        { x: pad, y: pad, w: cellW, h: cellH, fx: 0.42, fy: 0.5, z: 1.0 },
        { x: pad + cellW + gap, y: pad, w: cellW, h: cellH, fx: 0.62, fy: 0.46, z: 1.38 }
      ];
    } else if (state.collageLayout === '3strip') {
      // 三格電影感寬銀幕直列（16:9 三聯幀）
      const cellW = Math.round(unit * 0.88);
      const cellH = Math.round(cellW * 0.56);
      outW = pad * 2 + cellW;
      outH = pad + cellH * 3 + gap * 2 + footH;
      slots = [
        { x: pad, y: pad, w: cellW, h: cellH, fx: 0.5, fy: 0.30, z: 1.15 },
        { x: pad, y: pad + cellH + gap, w: cellW, h: cellH, fx: 0.5, fy: 0.50, z: 1.0 },
        { x: pad, y: pad + (cellH + gap) * 2, w: cellW, h: cellH, fx: 0.5, fy: 0.72, z: 1.22 }
      ];
    } else {
      // 四格印樣（2x2 經典底片接觸印樣）
      const cell = Math.round(unit * 0.45);
      outW = pad * 2 + cell * 2 + gap;
      outH = pad + cell * 2 + gap + footH;
      slots = [
        { x: pad, y: pad, w: cell, h: cell, fx: 0.36, fy: 0.38, z: 1.15 },
        { x: pad + cell + gap, y: pad, w: cell, h: cell, fx: 0.65, fy: 0.38, z: 1.30 },
        { x: pad, y: pad + cell + gap, w: cell, h: cell, fx: 0.36, fy: 0.66, z: 1.28 },
        { x: pad + cell + gap, y: pad + cell + gap, w: cell, h: cell, fx: 0.5, fy: 0.5, z: 1.0 }
      ];
    }

    const out = document.createElement('canvas');
    out.width = outW;
    out.height = outH;
    const ctx = out.getContext('2d');
    fillPaperTexture(ctx, outW, outH, bgHex, isDark ? 4 : 5);

    const numSize = Math.max(9, Math.round(unit * 0.0135));
    slots.forEach((slot, idx) => {
      const hasOwnImg = idx < allPhotos.length;
      const src = hasOwnImg ? allPhotos[idx] : mainPhoto;
      if (hasOwnImg) {
        drawCoverRect(ctx, src, slot.x, slot.y, slot.w, slot.h, 0.5, 0.5, 1);
      } else {
        // 單圖時自動呈現遠景／局部細節呼應，不會像死板複製貼上
        drawCoverRect(ctx, src, slot.x, slot.y, slot.w, slot.h, slot.fx, slot.fy, slot.z);
      }

      ctx.strokeStyle = borderStroke;
      ctx.lineWidth = Math.max(1, unit * 0.0014);
      ctx.strokeRect(slot.x, slot.y, slot.w, slot.h);

      // 極小格號刻印（位於各格上方邊緣外一點點或右下角）
      if (state.dateStamp && idx === slots.length - 1 && state.dateText.trim()) {
        // 在最後一格打上石英日期章
        const tmp = document.createElement('canvas');
        tmp.width = slot.w;
        tmp.height = slot.h;
        tmp.getContext('2d').drawImage(out, slot.x, slot.y, slot.w, slot.h, 0, 0, slot.w, slot.h);
        drawQuartzDateStamp(tmp, state.dateText.trim());
        ctx.drawImage(tmp, slot.x, slot.y);
      }

      // 極克制片格號碼（僅 4grid 與 2up 印於上方細微處）
      if (state.collageLayout !== '3strip') {
        ctx.fillStyle = inkSub;
        ctx.font = makeFontStr(500, numSize, true);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'bottom';
        ctx.fillText(`0${idx + 1}`, slot.x, slot.y - Math.max(3, gap * 0.2));
      }
    });

    // 底部印樣刻印資訊
    const fMeta = getActiveFont();
    const footSize = Math.max(11, Math.round(unit * 0.0185));
    const footY = outH - footH * 0.46;
    ctx.textBaseline = 'middle';

    const leftTxt = state.collageTitle.trim() || film.label;
    const rightTxt = `${film.code}  ·  ${formatPaperDate(state.dateText)}`;

    ctx.fillStyle = inkMain;
    ctx.font = makeFontStr(fMeta.weightTitle, footSize, false);
    ctx.textAlign = 'left';
    drawSpacedText(ctx, leftTxt, pad, footY, footSize * fMeta.trackTitle, (outW - pad * 2) * 0.56);

    ctx.fillStyle = inkSub;
    ctx.font = makeFontStr(fMeta.weightSub, footSize * 0.92, true);
    ctx.textAlign = 'right';
    drawSpacedText(ctx, rightTxt, outW - pad, footY, footSize * 0.09, (outW - pad * 2) * 0.42);

    return out;
  }

  // =========================================================
  // 6A. 登機證票根：直式
  // =========================================================
  function wrapTicketVertical(photoCanvas, film) {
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

    const photoY = headerH + photoGap;
    ctx.drawImage(photoCanvas, padX, photoY);
    ctx.strokeStyle = 'rgba(25, 24, 21, 0.14)';
    ctx.lineWidth = Math.max(1, base * 0.0014);
    ctx.strokeRect(padX, photoY, pw, ph);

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

    ctx.fillStyle = '#171918';
    ctx.beginPath();
    ctx.arc(0, perfY, notchR, -Math.PI / 2, Math.PI / 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(out.width, perfY, notchR, Math.PI / 2, Math.PI * 1.5);
    ctx.fill();

    const fromTxt = (state.ticketFrom.trim() || 'TPE').toUpperCase();
    const toTxt = (state.ticketTo.trim() || 'KIX').toUpperCase();
    const noTxt = (state.ticketNo.trim() || 'CI 156').toUpperCase();
    const noteTxt = (state.ticketNote.trim() || film.code).toUpperCase();
    const dateStr = formatPaperDate(state.dateText);

    const routeY = perfY + stubH * 0.34;
    const bigSize = Math.max(18, Math.round(base * 0.048));
    const lblSize = Math.max(8, Math.round(base * 0.013));
    const valSize = Math.max(10, Math.round(base * 0.0175));

    ctx.fillStyle = '#1d1e1c';
    ctx.font = makeFontStr(fMeta.weightTitle, bigSize, false);
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    drawSpacedText(ctx, `${fromTxt}  →  ${toTxt}`, padX, routeY, bigSize * fMeta.trackTitle, pw * 0.68);

    const bcW = Math.round(pw * 0.25);
    const bcH = Math.round(stubH * 0.44);
    const bcX = out.width - padX - bcW;
    const bcY = perfY + stubH * 0.16;
    drawMinimalBarcode(ctx, `${fromTxt}${toTxt}${noTxt}${dateStr}`, bcX, bcY, bcW, bcH);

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

  // =========================================================
  // 6B. 登機證票根：橫式（真實航空登機證比例，左圖主票＋垂直撕線＋右票根）
  // =========================================================
  function wrapTicketHorizontal(photoCanvas, film) {
    const pw = photoCanvas.width;
    const ph = photoCanvas.height;
    const base = Math.max(640, Math.min(Math.max(pw, ph), 1600));
    const fMeta = getActiveFont();

    // 橫式登機證經典 2.15 : 1 比例
    const outW = Math.round(base * 1.48);
    const outH = Math.round(outW / 2.08);
    const headH = Math.round(outH * 0.13);
    const pad = Math.round(outH * 0.07);
    const splitX = Math.round(outW * 0.685);

    const out = document.createElement('canvas');
    out.width = outW;
    out.height = outH;
    const ctx = out.getContext('2d');

    fillPaperTexture(ctx, outW, outH, '#f0ece1', 6);

    // 頂部貫穿式富士墨綠票頭
    ctx.fillStyle = '#0b5d44';
    ctx.fillRect(0, 0, outW, headH);

    const headSize = Math.max(10, Math.round(outH * 0.036));
    ctx.font = makeFontStr(600, headSize, true);
    ctx.fillStyle = '#eae6dc';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    drawSpacedText(ctx, 'BOARDING PASS  /  35MM', pad, headH * 0.52, headSize * 0.14, splitX - pad * 2);

    ctx.textAlign = 'left';
    drawSpacedText(ctx, `STUB  NO.${String(state.frameCount).padStart(3, '0')}`, splitX + pad * 0.85, headH * 0.52, headSize * 0.10, outW - splitX - pad * 1.5);

    // 左側主票區：內嵌完整相片與底緣細字
    const photoX = pad;
    const photoY = headH + pad * 0.85;
    const photoW = splitX - pad * 1.9;
    const photoH = outH - headH - pad * 2.45;
    drawCoverRect(ctx, photoCanvas, photoX, photoY, photoW, photoH, 0.5, 0.5, 1);

    ctx.strokeStyle = 'rgba(25, 24, 21, 0.14)';
    ctx.lineWidth = Math.max(1, outH * 0.0022);
    ctx.strokeRect(photoX, photoY, photoW, photoH);

    // 相片下方細小捲標與日期
    const capSize = Math.max(9, Math.round(outH * 0.025));
    const capY = photoY + photoH + pad * 0.8;
    ctx.font = makeFontStr(500, capSize, true);
    ctx.fillStyle = '#7b766c';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    drawSpacedText(ctx, film.label, photoX, capY, capSize * 0.12, photoW * 0.6);
    ctx.textAlign = 'right';
    drawSpacedText(ctx, formatPaperDate(state.dateText), photoX + photoW, capY, capSize * 0.10, photoW * 0.38);

    // 垂直虛線撕口與上下半圓切口
    const notchR = Math.round(outH * 0.042);
    ctx.save();
    ctx.strokeStyle = 'rgba(35, 33, 29, 0.26)';
    ctx.lineWidth = Math.max(1, outH * 0.0028);
    ctx.setLineDash([Math.max(4, outH * 0.018), Math.max(4, outH * 0.015)]);
    ctx.beginPath();
    ctx.moveTo(splitX, notchR * 1.2);
    ctx.lineTo(splitX, outH - notchR * 1.2);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#171918';
    ctx.beginPath();
    ctx.arc(splitX, 0, notchR, 0, Math.PI);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(splitX, outH, notchR, Math.PI, Math.PI * 2);
    ctx.fill();

    // 右側登機證副聯資訊區
    const fromTxt = (state.ticketFrom.trim() || 'TPE').toUpperCase();
    const toTxt = (state.ticketTo.trim() || 'KIX').toUpperCase();
    const noTxt = (state.ticketNo.trim() || 'CI 156').toUpperCase();
    const noteTxt = (state.ticketNote.trim() || film.code).toUpperCase();
    const dateStr = formatPaperDate(state.dateText);

    const stubX = splitX + pad * 0.85;
    const stubW = outW - stubX - pad * 0.85;

    const codeSize = Math.max(18, Math.round(outH * 0.088));
    const lblSize = Math.max(8, Math.round(outH * 0.024));
    const valSize = Math.max(11, Math.round(outH * 0.036));

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';

    // FROM -> TO
    ctx.fillStyle = '#1d1e1c';
    ctx.font = makeFontStr(fMeta.weightTitle, codeSize, false);
    drawSpacedText(ctx, `${fromTxt} → ${toTxt}`, stubX, headH + outH * 0.145, codeSize * fMeta.trackTitle * 0.7, stubW);

    // 細分隔線
    const sepY = headH + outH * 0.245;
    ctx.strokeStyle = 'rgba(35, 33, 29, 0.14)';
    ctx.lineWidth = Math.max(1, outH * 0.002);
    ctx.beginPath();
    ctx.moveTo(stubX, sepY);
    ctx.lineTo(stubX + stubW, sepY);
    ctx.stroke();

    // 兩列資訊欄位
    const r1Y = sepY + outH * 0.075;
    const r2Y = sepY + outH * 0.225;

    // Row 1: TRANSIT & DATE
    ctx.fillStyle = '#858075';
    ctx.font = makeFontStr(500, lblSize, true);
    drawSpacedText(ctx, 'TRANSIT', stubX, r1Y, lblSize * 0.12);
    drawSpacedText(ctx, 'DATE', stubX + stubW * 0.52, r1Y, lblSize * 0.12);

    ctx.fillStyle = '#252522';
    ctx.font = makeFontStr(fMeta.weightSub, valSize, false);
    drawSpacedText(ctx, noTxt, stubX, r1Y + valSize * 1.15, valSize * 0.06, stubW * 0.48);
    drawSpacedText(ctx, dateStr, stubX + stubW * 0.52, r1Y + valSize * 1.15, valSize * 0.04, stubW * 0.48);

    // Row 2: NOTE / FILM
    ctx.fillStyle = '#858075';
    ctx.font = makeFontStr(500, lblSize, true);
    drawSpacedText(ctx, 'SEAT / NOTE', stubX, r2Y, lblSize * 0.12);

    ctx.fillStyle = '#252522';
    ctx.font = makeFontStr(fMeta.weightSub, valSize, false);
    drawSpacedText(ctx, noteTxt, stubX, r2Y + valSize * 1.15, valSize * 0.08, stubW);

    // 副聯底部極簡條碼
    const bcH = Math.round(outH * 0.16);
    const bcY = outH - pad * 0.9 - bcH;
    drawMinimalBarcode(ctx, `${fromTxt}${toTxt}${noTxt}${dateStr}`, stubX, bcY, stubW, bcH);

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
        const isCollage = state.frame === 'collage';
        const hiMain = createResizedCanvas(state.sourceImage, isCollage ? 1500 : 2400);
        const hiExtras = isCollage
          ? state.extraImages.map((item) => createResizedCanvas(item.source, 1400))
          : [];
        const resultCanvas = renderComposite(hiMain, hiExtras, false, true);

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
