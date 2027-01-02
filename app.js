(() => {
  'use strict';

  // =========================================================
  // 四十九捲底片：6 日常（含零濾鏡原色直出） + 4 韓系奶霜 + 8 富士模擬 + 4 食物專用 + 4 漏光過曝 + 3 孔版疊印 + 5 夜景強化 + 5 地區感性 + 10 攝影師藝術
  // =========================================================
  const FILMS = [
    // --- 日常底片 (daily) ---
    {
      id: 'natural',
      category: 'daily',
      code: 'NATURAL',
      label: 'NATURAL / 原色直出',
      name: '零濾鏡・原色直出',
      accent: '#6f8f7f',
      isNatural: true,
      defaultGrain: 0,
      halation: 0,
      pastelBloom: 0,
      coarseGrain: false,
      vignette: 0,
      grade: {
        lift: 0, contrast: 1, sat: 1,
        rGain: 1, gGain: 1, bGain: 1,
        shR: 0, shG: 0, shB: 0,
        hiR: 0, hiG: 0, hiB: 0,
        mono: false
      },
      tips: [
        '零濾鏡純淨直出模式：不疊加底片偏色、暗角或顆粒，最適合搭配「自動」智慧場景校正直接出片。',
        '開啟「自動」後，會依七大旅拍場景（風景、陰天、夕陽、夜景、美食、逆光人像、雪景）自動平衡光影、色適應與護膚自然飽和度。',
        '點左上角場景銘牌可即時切換「氛圍優先（保留暖光）」或「白優先（淨化色偏）」。'
      ]
    },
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
        '搭配「對焦」的單點景深輕柔虛化背景，空氣感會更乾淨。'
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
        '如果現場燈光已經很黃，進「暗房」把色溫往冷拉一點（-10～-20）會更耐看。',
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

    // --- 韓系奶霜底片 (korean) ---
    {
      id: 'kr_milk',
      category: 'korean',
      code: 'KR MILK',
      label: 'SEOUL MILK / 韓系奶霜',
      name: '首爾奶霜・通透微暖',
      accent: '#d4a373',
      defaultGrain: 10,
      halation: 0,
      pastelBloom: 0,
      softMist: 0.14,
      coarseGrain: false,
      vignette: 0.04,
      grade: {
        lift: 14, contrast: 0.92, sat: 0.94,
        rGain: 1.03, gGain: 1.01, bGain: 0.98,
        shR: 4, shG: 3, shB: 2,
        hiR: 6, hiG: 4, hiB: -2,
        skinProtect: 0.22,
        mono: false
      },
      tips: [
        '低反差暗部奶霜灰階搭配自然膚色明度保護，特別適合咖啡廳、甜點與室內弱光人像。',
        '內建 1/8 降採樣 Soft Mist 奶油柔霧，不靠磨皮也能讓膚質與桌面光線呈現自然通透感。',
        '如果環境本身很亮，將濾鏡濃度收在 75–85% 層次最乾淨。'
      ]
    },
    {
      id: 'kr_mint',
      category: 'korean',
      code: 'KR MINT',
      label: 'DIGI MINT / 陰雨薄荷',
      name: '陰雨薄荷・清冷空氣',
      accent: '#6fa89b',
      defaultGrain: 13,
      halation: 0,
      pastelBloom: 0,
      softMist: 0.09,
      coarseGrain: false,
      vignette: 0.05,
      grade: {
        lift: 10, contrast: 0.96, sat: 0.90,
        rGain: 0.97, gGain: 1.03, bGain: 1.03,
        shR: -7, shG: 7, shB: 8,
        hiR: 1, hiG: 4, hiB: 5,
        skinProtect: 0.15,
        deYellow: 0.14,
        mono: false
      },
      tips: [
        '專為舞鶴、伊根等冬日陰雨海港與清冷街景調校，中灰與暗部透出輕盈薄荷青綠。',
        '能溫和淨化陰天白牆與水面反光的灰黃濁氣，同時保住人物氣色不發青。',
        '陰天拍攝時曝光可微拉 +0.3 EV，清冷數位膠片感會更明顯。'
      ]
    },
    {
      id: 'kr_hush',
      category: 'korean',
      code: 'KR HUSH',
      label: 'HUSH BLUSH / 低飽靜謐',
      name: '低飽靜謐・莫蘭迪灰',
      accent: '#9c8b90',
      defaultGrain: 16,
      halation: 0,
      pastelBloom: 0,
      softMist: 0.07,
      coarseGrain: false,
      vignette: 0.08,
      grade: {
        lift: 12, contrast: 0.95, sat: 0.78,
        rGain: 1.01, gGain: 0.99, bGain: 1.01,
        shR: 3, shG: -2, shB: 5,
        hiR: 4, hiG: 2, hiB: 3,
        skinProtect: 0.12,
        mono: false
      },
      tips: [
        '收斂環境雜色、帶入極微莫蘭迪粉灰調，拍木造寺院、老街巷弄與日常紀實很耐看。',
        '適合搭配「海報留白」或「沖印相紙」，畫面沉靜不搶戲。',
        '若想再多一點空氣感，可在暗房微調曝光 +6 至 +12。'
      ]
    },
    {
      id: 'kr_se_blur',
      category: 'korean',
      code: 'KR SE',
      label: 'SE BLUR / 舊機奶油霧',
      name: '舊機奶油霧・朦朧柔焦',
      accent: '#c79f79',
      defaultGrain: 20,
      halation: 0.10,
      pastelBloom: 0,
      softMist: 0.24,
      coarseGrain: false,
      vignette: 0.10,
      grade: {
        lift: 16, contrast: 0.88, sat: 0.95,
        rGain: 1.02, gGain: 1.01, bGain: 0.98,
        shR: 5, shG: 4, shB: 3,
        hiR: 7, hiG: 5, hiB: 0,
        skinProtect: 0.18,
        mono: false
      },
      tips: [
        '模擬舊手機鏡頭特有的奶油朦朧柔焦與輕微高光擴散，拍夜景燈籠、窗光與海面反光特別有氛圍。',
        '採 1/8 雙段降採樣柔霧並在算完後即時釋放暫存畫布，舊款手機出片也流暢不閃退。',
        '想收斂柔焦強度時，直接拉低「濾鏡濃度」即可同步等比縮放奶油霧氣。'
      ]
    },

    // --- 富士軟片模擬與效果底片 (fuji) ---
    {
      id: 'classicneg',
      category: 'fuji',
      code: 'CLASSIC Neg.',
      label: 'CLASSIC Neg.',
      name: '富士經典負片・硬朗青紅',
      accent: '#b84a2c',
      defaultGrain: 24,
      halation: 0,
      pastelBloom: 0,
      lightLeak: 0,
      coarseGrain: false,
      vignette: 0.18,
      grade: {
        lift: 5, contrast: 1.24, sat: 0.89,
        rGain: 1.05, gGain: 0.99, bGain: 0.96,
        shR: -12, shG: 6, shB: 11,
        hiR: 15, hiG: 4, hiB: -10,
        redShift: 0.12,
        greenCool: 0.16,
        sCurveColor: 0.22,
        mono: false
      },
      tips: [
        '以 SUPERIA 彩色負片為藍本：暗部透青綠、亮部帶暖紅琥珀，紅磚與陰天街景最出片。',
        '拍前點螢幕微降 -0.3 至 -0.7 EV，硬朗反差與色階位移會更貼近富士機身直出。',
        '避開完全平光的大太陽，抓斜射光與陰影交界最有層次。'
      ]
    },
    {
      id: 'fortiasp',
      category: 'fuji',
      code: 'FORTIA SP',
      label: 'FUJICHROME fortia SP',
      name: '富士櫻花正片・極致鮮艷',
      accent: '#c94378',
      defaultGrain: 9,
      halation: 0,
      pastelBloom: 0.08,
      lightLeak: 0,
      coarseGrain: false,
      vignette: 0.13,
      grade: {
        lift: -4, contrast: 1.21, sat: 1.34,
        rGain: 1.05, gGain: 1.01, bGain: 1.05,
        shR: -5, shG: -1, shB: 10,
        hiR: 9, hiG: 2, hiB: 6,
        magentaBloom: 0.24,
        mono: false
      },
      tips: [
        '富士傳奇限定版正片（ISO 50）：洋紅、櫻花粉與晴空藍極度飽滿通透，專為花季與晚霞而生。',
        '拍櫻花、夕陽、彩繪看板或海天一色特別耀眼；若覺得彩度太高，將濾鏡濃度收在 70% 左右最耐看。',
        '順光或側逆光對花瓣亮部測光，能保留正片特有的通透立體感。'
      ]
    },
    {
      id: 'classicchrome',
      category: 'fuji',
      code: 'CL CHROME',
      label: 'CLASSIC CHROME / 紀實',
      name: '經典正片・冷靜紀實',
      accent: '#4f6d7a',
      defaultGrain: 16,
      halation: 0,
      pastelBloom: 0,
      lightLeak: 0,
      coarseGrain: false,
      vignette: 0.16,
      grade: {
        lift: 3, contrast: 1.16, sat: 0.78,
        rGain: 0.99, gGain: 1.00, bGain: 0.96,
        shR: -6, shG: 2, shB: 8,
        hiR: 4, hiG: 3, hiB: -4,
        deBlueRed: 0.18,
        mono: false
      },
      tips: [
        '富士最受街拍歡迎的經典正片：刻意收斂紅與藍的浮躁彩度，呈現上世紀紀實雜誌的冷靜印刷感。',
        '陰天、城市街道、金屬與水泥建築特別耐看，測光稍微偏暗 -0.3 EV 陰影更紮實。',
        '配「極簡黑體」的沖印相紙或 35mm 黑邊，幾乎不需要額外調色就很俐落。'
      ]
    },
    {
      id: 'nostalgicneg',
      category: 'fuji',
      code: 'NOSTALGIC',
      label: 'NOSTALGIC NEG / 懷舊',
      name: '懷舊負片・琥珀暖調',
      accent: '#c26d3a',
      defaultGrain: 20,
      halation: 0.10,
      pastelBloom: 0.08,
      lightLeak: 0,
      coarseGrain: false,
      vignette: 0.14,
      grade: {
        lift: 9, contrast: 1.05, sat: 0.96,
        rGain: 1.06, gGain: 1.01, bGain: 0.90,
        shR: -2, shG: 6, shB: 6,
        hiR: 17, hiG: 9, hiB: -12,
        mono: false
      },
      tips: [
        '致敬 70 年代美式新彩色攝影：高光帶著溫潤琥珀暖橘，暗部則藏著一點點青灰空氣感。',
        '拍老屋、夕陽斜照的客廳、復古招牌或木質咖啡桌特別迷人。',
        '跟「手寫明信片」的復古棕墨水搭在一起，就像從舊行李箱翻出來的旅行明信片。'
      ]
    },
    {
      id: 'realaace',
      category: 'fuji',
      code: 'REALA ACE',
      label: 'REALA ACE / 真實立體',
      name: '真實負片・自然立體',
      accent: '#287a5e',
      defaultGrain: 13,
      halation: 0,
      pastelBloom: 0,
      lightLeak: 0,
      coarseGrain: false,
      vignette: 0.10,
      grade: {
        lift: 4, contrast: 1.12, sat: 0.97,
        rGain: 1.01, gGain: 1.01, bGain: 1.00,
        shR: -3, shG: 2, shB: 3,
        hiR: 3, hiG: 2, hiB: -2,
        mono: false
      },
      tips: [
        '富士新一代旗艦模擬：忠實還原現場白平衡與膚色，同時維持硬朗立體的高反差與柔順高光。',
        '不知道現場該選哪一捲、又怕套完濾鏡顏色失真時，切 REALA ACE 最萬用耐看。',
        '無論晴天風景、人物或旅途隨手記錄都很穩，長期保存也不會看膩。'
      ]
    },
    {
      id: 'bleachbypass',
      category: 'fuji',
      code: 'BLEACH',
      label: 'ETERNA BLEACH / 跳漂白',
      name: '電影跳漂白・冷冽硬調',
      accent: '#545c5e',
      defaultGrain: 26,
      halation: 0,
      pastelBloom: 0,
      lightLeak: 0,
      coarseGrain: false,
      vignette: 0.28,
      grade: {
        lift: -10, contrast: 1.36, sat: 0.42,
        rGain: 0.98, gGain: 1.00, bGain: 1.02,
        shR: -6, shG: 0, shB: 7,
        hiR: 5, hiG: 4, hiB: 0,
        mono: false
      },
      tips: [
        '重現電影暗房「留銀跳漂白」工藝：極低飽和度搭配鋼鐵般的重黑高反差，故事感極強。',
        '專拍陰雨鐵道、港灣倉庫、冷清地鐵站、金屬建築或濃重雲層。',
        '搭配「拼貼印樣」三格電影模式與暗房炭黑底紙，直接像電影劇照分鏡。'
      ]
    },
    {
      id: 'velvia50',
      category: 'fuji',
      code: 'VELVIA 50',
      label: 'FUJICHROME VELVIA 50',
      name: '濃郁正片・風景彩度',
      accent: '#1a8048',
      defaultGrain: 11,
      halation: 0,
      pastelBloom: 0,
      lightLeak: 0,
      coarseGrain: false,
      vignette: 0.14,
      grade: {
        lift: -4, contrast: 1.18, sat: 1.28,
        rGain: 1.04, gGain: 1.04, bGain: 1.03,
        shR: -4, shG: 2, shB: 6,
        hiR: 6, hiG: 2, hiB: 4,
        mono: false
      },
      tips: [
        '傳奇風景反轉片：飽和度濃郁、綠葉與晚霞洋紅特別飽滿，最適合日出日落、山海與楓葉。',
        '人像膚色套這捲容易偏紅，建議專攻自然大景、花季與藍天建築；若覺得太濃可把濾鏡濃度降到 65%。',
        '對準天空亮處測光，深藍天空與濃綠山色會非常通透。'
      ]
    },
    {
      id: 'expiredleak',
      category: 'fuji',
      code: 'EXPIRED',
      label: 'EXPIRED 400 / 過期漏光',
      name: '過期底片・暖紅漏光',
      accent: '#c94c2c',
      defaultGrain: 30,
      halation: 0.22,
      pastelBloom: 0.12,
      lightLeak: 0.56,
      coarseGrain: false,
      vignette: 0.22,
      grade: {
        lift: 15, contrast: 0.94, sat: 0.88,
        rGain: 1.04, gGain: 1.02, bGain: 0.93,
        shR: 6, shG: 10, shB: -4,
        hiR: 15, hiG: 6, hiB: -10,
        mono: false
      },
      tips: [
        '呼應底片玩家與 X half 玩味濾鏡：模擬放了十年的過期膠捲，暗部微褪青黃並在片緣疊上自然光學漏光。',
        '邊緣漏光會跟著濾鏡濃度同步縮放，想收斂一點把濃度拉到 60–75% 就很耐看。',
        '適合日常抓拍、海邊散步或隨性的生活片段，不必追求構圖完美反而最有記憶感。'
      ]
    },


    // --- 食物專用軟片 (food) ---
    {
      id: 'food_kissa',
      category: 'food',
      code: 'KISSA',
      label: 'KISSATEN 400 / 喫茶',
      name: '喫茶店・焦糖暖香',
      accent: '#9e6234',
      defaultGrain: 15,
      halation: 0.08,
      pastelBloom: 0.10,
      lightLeak: 0,
      coarseGrain: false,
      vignette: 0.15,
      grade: {
        lift: 5, contrast: 1.12, sat: 1.04,
        rGain: 1.06, gGain: 1.01, bGain: 0.91,
        shR: 3, shG: 0, shB: -4,
        hiR: 13, hiG: 7, hiB: -9,
        foodWarm: 0.18,
        mono: false
      },
      tips: [
        '專為深色木桌、手沖咖啡、焦糖布丁、厚片吐司與昭和喫茶店調校，微壓綠色燈偏。',
        '坐窗邊用 2x 焦段微俯拍，搭配「對焦 → 單點景深」鎖在杯緣或布丁表面最討喜。',
        '若室內燈光已經很橘，進「暗房」把色溫微降 -8 至 -15 會更清爽。'
      ]
    },
    {
      id: 'food_fresh',
      category: 'food',
      code: 'SHOKUDO',
      label: 'DAILY TABLE / 食卓',
      name: '食卓日和・清爽食慾',
      accent: '#d17b3f',
      defaultGrain: 10,
      halation: 0,
      pastelBloom: 0.06,
      lightLeak: 0,
      coarseGrain: false,
      vignette: 0.06,
      grade: {
        lift: 8, contrast: 1.07, sat: 1.12,
        rGain: 1.04, gGain: 1.03, bGain: 0.96,
        shR: -1, shG: 3, shB: 3,
        hiR: 8, hiG: 5, hiB: -4,
        foodWarm: 0.22,
        mono: false
      },
      tips: [
        '自然光定食、早午餐、生魚片、沙拉與抹茶甜點的萬用捲，同時保住暖紅食慾感與翠綠菜色。',
        '避開頂燈死打，讓側光勾出醬汁與米飯的反光，畫面乾淨又開胃。',
        '適合搭配「沖印相紙」或「拼貼印樣」雙格紀錄一桌菜色。'
      ]
    },
    {
      id: 'food_dessert',
      category: 'food',
      code: 'PATISSERIE',
      label: 'CREAM SOFT / 洋菓子',
      name: '洋菓子・奶油柔甜',
      accent: '#c98e96',
      defaultGrain: 9,
      halation: 0,
      pastelBloom: 0.24,
      lightLeak: 0,
      coarseGrain: false,
      vignette: 0.04,
      grade: {
        lift: 15, contrast: 0.94, sat: 0.96,
        rGain: 1.03, gGain: 1.02, bGain: 1.01,
        shR: 2, shG: 5, shB: 9,
        hiR: 10, hiG: 7, hiB: 4,
        deYellow: 0.14,
        mono: false
      },
      tips: [
        '適合奶油蛋糕、霜淇淋、百匯聖代、淺焙拿鐵與白瓷餐具，高光帶著淡淡奶霜柔霧。',
        '拍前可將手機曝光拉亮 +0.3 EV，白色盤面與桌巾會透出乾淨空氣感。',
        '搭配「手寫明信片」或「細明宋體」寫上店名很有咖啡巡禮雜誌感。'
      ]
    },
    {
      id: 'food_yatai',
      category: 'food',
      code: 'YATAI',
      label: 'LATE RAMEN / 屋台',
      name: '深夜屋台・油亮煙火',
      accent: '#b84625',
      defaultGrain: 17,
      halation: 0.16,
      pastelBloom: 0,
      lightLeak: 0,
      coarseGrain: false,
      vignette: 0.18,
      nightDefaults: { nightLift: 14, highlightRoll: 24, chromaDenoise: 18, sodiumFix: 24 },
      grade: {
        lift: -2, contrast: 1.19, sat: 1.14,
        rGain: 1.05, gGain: 1.00, bGain: 0.93,
        shR: -4, shG: 1, shB: 4,
        hiR: 13, hiG: 6, hiB: -8,
        foodWarm: 0.26,
        mono: false
      },
      tips: [
        '專拍拉麵湯面油光、串燒焦香、鐵板燒與夜市小吃，暗部紮實且讓暖光澤跳出來。',
        '靠近湯碗以 45 度角拍攝並抓熱氣升起的瞬間，反差與立體感最強。',
        '若店內黃燈太重，切進「暗房 → 夜景救援」微調「去黃綠燈」即可收乾淨。'
      ]
    },

    // --- 漏光與過度曝光特效 (fx) ---
    {
      id: 'fx_sunburn',
      category: 'fx',
      code: 'SUNBURN',
      label: 'FIRST FRAME / 暖橘漏光',
      name: '暖橘燒邊・片頭漏光',
      accent: '#d95729',
      defaultGrain: 26,
      halation: 0.28,
      pastelBloom: 0.14,
      lightLeak: 0.84,
      lightLeakStyle: 'sunburn-edge',
      coarseGrain: false,
      vignette: 0.20,
      grade: {
        lift: 11, contrast: 1.04, sat: 0.95,
        rGain: 1.06, gGain: 1.01, bGain: 0.92,
        shR: 4, shG: 5, shB: -4,
        hiR: 15, hiG: 7, hiB: -10,
        mono: false
      },
      tips: [
        '模擬底片卷第一張「燒片頭」效果，右側與邊角疊入濃郁琥珀橘紅光帶。',
        '把主體放在畫面偏左或中央，讓右側漏光自然包住背景，最有底片意外驚喜感。',
        '漏光強度會跟著「濾鏡濃度」滑桿即時縮放。'
      ]
    },
    {
      id: 'fx_prism',
      category: 'fx',
      code: 'PRISM LEAK',
      label: 'DUAL LEAK / 雙色漏光',
      name: '紅藍雙漏・迷幻片尾',
      accent: '#91469c',
      defaultGrain: 25,
      halation: 0.30,
      pastelBloom: 0.12,
      lightLeak: 0.80,
      lightLeakStyle: 'prism-dual',
      coarseGrain: false,
      vignette: 0.22,
      grade: {
        lift: 8, contrast: 1.11, sat: 1.02,
        rGain: 1.01, gGain: 0.98, bGain: 1.07,
        shR: -6, shG: 2, shB: 14,
        hiR: 12, hiG: 3, hiB: 6,
        mono: false
      },
      tips: [
        '左右兩側分別疊上洋紅暖光與深藍紫冷光，像老式塑膠相機在黃昏與夜色交界漏進的光線。',
        '拍演唱會散場、霓虹街道、夕陽海邊或移動中的車窗風景特別有迷幻氛圍。',
        '搭配「黑膠唱片」朱紅或藍染側標，直接像獨立樂團單曲封面。'
      ]
    },
    {
      id: 'fx_overexp',
      category: 'fx',
      code: 'OVEREXP +2',
      label: 'OVEREXPOSED +2EV',
      name: '過曝高調・白晝溢光',
      accent: '#d6c3a5',
      defaultGrain: 14,
      halation: 0,
      pastelBloom: 0.44,
      lightLeak: 0,
      overexpose: 0.72,
      coarseGrain: false,
      vignette: 0.03,
      grade: {
        lift: 22, contrast: 0.84, sat: 0.82,
        rGain: 1.03, gGain: 1.03, bGain: 1.02,
        shR: 3, shG: 7, shB: 11,
        hiR: 12, hiG: 10, hiB: 6,
        deYellow: 0.10,
        mono: false
      },
      tips: [
        '模擬底片刻意過曝 +2 檔的柔和肩部曲線：高光奶白溢光、暗部浮成輕盈粉霧，像記憶裡發白的盛夏午後。',
        '原本偏暗或反差太死硬的逆光、窗邊與海景照，套這捲會立刻變溫柔通透。',
        '想再收一點亮度，只要把濾鏡濃度降到 60–75% 或微調曝光即可。'
      ]
    },
    {
      id: 'fx_haloburn',
      category: 'fx',
      code: 'HALO BURN',
      label: 'SOLAR FLARE / 炙白',
      name: '炙白過曝・金光眩暈',
      accent: '#e0a458',
      defaultGrain: 18,
      halation: 0.24,
      pastelBloom: 0.54,
      lightLeak: 0.56,
      lightLeakStyle: 'flare-top',
      overexpose: 0.84,
      coarseGrain: false,
      vignette: 0.04,
      grade: {
        lift: 20, contrast: 0.86, sat: 0.86,
        rGain: 1.06, gGain: 1.03, bGain: 0.96,
        shR: 6, shG: 6, shB: 2,
        hiR: 16, hiG: 11, hiB: -4,
        mono: false
      },
      tips: [
        '模擬直對太陽按下快門的強光眩暈：頂部灑落金色過曝耀光，畫面邊緣如被陽光融化。',
        '拍晴天逆光人像、樹影間隙、海面反光與夏末街道特別有青春電影的熾熱感。',
        '搭配「拼貼印樣」三格電影模式，很有日劇片頭的夏日殘影。'
      ]
    },


    // --- Risograph 雙色孔版疊印 (riso) ---
    {
      id: 'riso_pinkteal',
      category: 'riso',
      code: 'RISO PT',
      label: 'RISO FLUORO PINK × TEAL',
      name: '孔版疊印・螢光粉青',
      accent: '#e84884',
      defaultGrain: 28,
      halation: 0,
      pastelBloom: 0,
      lightLeak: 0,
      coarseGrain: false,
      vignette: 0.12,
      riso: {
        paper: [244, 239, 228],
        inkA: [232, 68, 128],   // Fluorescent Pink (highlights/warm)
        inkB: [18, 108, 118],   // Teal (shadows/cool)
        shiftX: 3, shiftY: 2,
        gammaA: 1.05, gammaB: 1.15
      },
      grade: {
        lift: 2, contrast: 1.16, sat: 0.95,
        rGain: 1, gGain: 1, bGain: 1,
        shR: 0, shG: 0, shB: 0,
        hiR: 0, hiG: 0, hiB: 0,
        mono: false
      },
      tips: [
        '模擬 Risograph 螢光粉×孔雀青雙色孔版疊印，保留些微手工套印錯位與網點紙感。',
        '高反差街景、建築輪廓、剪影與人像特別有獨立印刷刊物（Zine）味道。',
        '調整「濾鏡濃度」可在真實照片與純雙色孔版海報之間自由混合。'
      ]
    },
    {
      id: 'riso_orangeblue',
      category: 'riso',
      code: 'RISO OB',
      label: 'RISO ORANGE × FEDERAL',
      name: '孔版疊印・暖橘群青',
      accent: '#d95829',
      defaultGrain: 28,
      halation: 0,
      pastelBloom: 0,
      lightLeak: 0,
      coarseGrain: false,
      vignette: 0.14,
      riso: {
        paper: [245, 240, 229],
        inkA: [236, 98, 42],    // Fluorescent Orange
        inkB: [28, 62, 126],    // Federal Blue
        shiftX: -3, shiftY: 2,
        gammaA: 1.02, gammaB: 1.18
      },
      grade: {
        lift: 0, contrast: 1.18, sat: 0.95,
        rGain: 1, gGain: 1, bGain: 1,
        shR: 0, shG: 0, shB: 0,
        hiR: 0, hiG: 0, hiB: 0,
        mono: false
      },
      tips: [
        '最經典的暖橘×聯邦藍雙色套印：海港夕陽、招牌街角與單車旅拍一秒變成日系獨立海報。',
        '搭配「海報留白」或「Blue Note」封套，非常有昭和與獨立音樂祭場刊氣息。',
        '如果覺得套色太重，把濾鏡濃度收到 75% 左右會保留一點原圖層次。'
      ]
    },
    {
      id: 'riso_goldplum',
      category: 'riso',
      code: 'RISO GP',
      label: 'RISO SUNFLOWER × PLUM',
      name: '孔版疊印・向日葵梅紫',
      accent: '#a84b5c',
      defaultGrain: 26,
      halation: 0,
      pastelBloom: 0,
      lightLeak: 0,
      coarseGrain: false,
      vignette: 0.14,
      riso: {
        paper: [246, 241, 230],
        inkA: [232, 174, 46],   // Sunflower Yellow
        inkB: [88, 36, 68],     // Burgundy / Plum
        shiftX: 2, shiftY: -2,
        gammaA: 0.96, gammaB: 1.16
      },
      grade: {
        lift: 2, contrast: 1.14, sat: 0.95,
        rGain: 1, gGain: 1, bGain: 1,
        shR: 0, shG: 0, shB: 0,
        hiR: 0, hiG: 0, hiB: 0,
        mono: false
      },
      tips: [
        '暖金向日葵配深酒梅紫的復古雙色印刷，拍咖啡館、古都寺院與冬日落葉特別溫厚。',
        '深色區域呈現沉穩紫棕而非死黑，配暖白相紙或關西紀念章很協調。',
        '拍前抓明確明暗塊面，雙色分版層次最俐落。'
      ]
    },

    // --- 夜景強化 (night) ---
    {
      id: 'night800t',
      category: 'night',
      code: '800T',
      label: 'TUNGSTEN 800T',
      name: '霓虹電影夜景',
      accent: '#2c6878',
      defaultGrain: 26,
      halation: 0.62,
      pastelBloom: 0,
      coarseGrain: false,
      vignette: 0.20,
      nightDefaults: { nightLift: 12, highlightRoll: 24, chromaDenoise: 20, sodiumFix: 15 },
      grade: {
        lift: 4, contrast: 1.12, sat: 1.04,
        rGain: 0.93, gGain: 1.02, bGain: 1.11,
        shR: -12, shG: 5, shB: 16,
        hiR: 12, hiG: 4, hiB: -6,
        mono: false
      },
      tips: [
        '鎖定發光招牌、自動販賣機、車尾燈或雨後積水路面，橘紅光暈會自動在高光處暈開。',
        '若路燈太刺眼，進「暗房 → 夜景救援」再把高光柔抑往上推，招牌字跡會回來。',
        '手肘靠緊身體穩定半秒，避開手機夜景模式硬拉亮的假白效果。'
      ]
    },
    {
      id: 'midnightrescue',
      category: 'night',
      code: 'MIDNIGHT',
      label: 'MIDNIGHT 1600 / 暗巷',
      name: '深夜暗巷救援',
      accent: '#29486b',
      defaultGrain: 18,
      halation: 0.14,
      pastelBloom: 0,
      coarseGrain: false,
      vignette: 0.14,
      nightDefaults: { nightLift: 46, highlightRoll: 20, chromaDenoise: 52, sodiumFix: 18 },
      grade: {
        lift: 2, contrast: 1.06, sat: 0.95,
        rGain: 0.97, gGain: 1.00, bGain: 1.06,
        shR: -7, shG: 2, shB: 11,
        hiR: 6, hiG: 3, hiB: -4,
        mono: false
      },
      tips: [
        '專救「環境太暗、暗部糊成一團又有紅綠雜點」的手機夜拍，內建夜景提暗與暗部降彩噪。',
        '刻意鎖住最底層純黑不發灰，同時把昏暗屋簷、巷弄木門與石階的層次平順救回來。',
        '如果環境還是偏暗，可在「暗房 → 夜景救援」再補一點夜景提暗或曝光 +10。'
      ]
    },
    {
      id: 'neonrush',
      category: 'night',
      code: 'NEON FIX',
      label: 'NEON ROLL-OFF / 抑光',
      name: '高光招牌抑光',
      accent: '#b03a5b',
      defaultGrain: 20,
      halation: 0.36,
      pastelBloom: 0.08,
      coarseGrain: false,
      vignette: 0.18,
      nightDefaults: { nightLift: 16, highlightRoll: 62, chromaDenoise: 25, sodiumFix: 22 },
      grade: {
        lift: 3, contrast: 1.11, sat: 1.06,
        rGain: 1.01, gGain: 0.99, bGain: 1.05,
        shR: -8, shG: 1, shB: 10,
        hiR: 8, hiG: -2, hiB: 4,
        mono: false
      },
      tips: [
        '專治「背景黑、但招牌或車燈亮到過曝死白」的高反差夜市、道頓堀或車站燈箱。',
        '內建強效高光柔抑曲線，能把快炸白的燈光往回壓並保住霓虹紅藍飽和度。',
        '搭配「對焦 → 單點景深」鎖在發光招牌上，背景散景燈點會非常有電影鏡頭感。'
      ]
    },
    {
      id: 'rainyled',
      category: 'night',
      code: 'RAIN LED',
      label: 'WET ASPHALT / 雨夜',
      name: '雨夜濕路反光',
      accent: '#23696e',
      defaultGrain: 22,
      halation: 0.28,
      pastelBloom: 0.10,
      coarseGrain: false,
      vignette: 0.22,
      nightDefaults: { nightLift: 22, highlightRoll: 38, chromaDenoise: 32, sodiumFix: 48 },
      grade: {
        lift: 1, contrast: 1.16, sat: 0.98,
        rGain: 0.94, gGain: 1.03, bGain: 1.09,
        shR: -13, shG: 8, shB: 14,
        hiR: 13, hiG: 6, hiB: -8,
        mono: false
      },
      tips: [
        '專去台灣與日本街頭常見的髒黃鈉燈／綠 LED 偏色，讓雨後柏油路轉成乾淨冷青反光。',
        '把鏡頭壓低貼近地面拍積水倒影或撐傘背影，反差與冷暖對比會立刻拉出來。',
        '若路面積水反光過刺眼，進「夜景救援」把高光柔抑推高即可收斂。'
      ]
    },
    {
      id: 'izakaya',
      category: 'night',
      code: 'IZAKAYA',
      label: 'WARM LANTERN / 居酒屋',
      name: '暖燈居酒屋夜色',
      accent: '#b5632a',
      defaultGrain: 19,
      halation: 0.20,
      pastelBloom: 0.12,
      coarseGrain: false,
      vignette: 0.16,
      nightDefaults: { nightLift: 24, highlightRoll: 34, chromaDenoise: 34, sodiumFix: 42 },
      grade: {
        lift: 6, contrast: 1.08, sat: 0.96,
        rGain: 1.03, gGain: 1.00, bGain: 0.95,
        shR: 2, shG: 2, shB: -3,
        hiR: 10, hiG: 4, hiB: -7,
        mono: false
      },
      tips: [
        '解決夜晚餐廳、拉麵店或燈籠街被手機拍成「整片死橘黃」的問題，還原溫潤膚色與食物色澤。',
        '暖色燈泡高光不會過曝糊掉，暗部木頭吧台仍保有細膩紋理與乾淨黑階。',
        '拍桌上餐點時點一下「對焦 → 單點景深」鎖在主菜上，立馬有微單定焦鏡的氛圍。'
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
        '水平線歪一點點就會破壞海景寧靜感，進「暗房 → 裁切水平」把海平面拉直。'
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
    {
      id: 'honcho400',
      category: 'regional',
      code: 'HONCHO 400',
      label: 'HONCHO COOL CYAN / 本町冷青',
      name: '本町冷青・日系街拍負片',
      accent: '#5b8287',
      defaultGrain: 22,
      halation: 0,
      pastelBloom: 0,
      softMist: 0,
      coarseGrain: false,
      organicGrain: true,
      vignette: 0.10,
      grade: {
        lift: 11, contrast: 1.02, sat: 0.68,
        rGain: 0.96, gGain: 1.01, bGain: 0.98,
        shR: -12, shG: 4, shB: 7,
        hiR: 5, hiG: 4, hiB: -7,
        colorMatrix: [
          0.94, 0.05, 0.01,
          -0.02, 0.90, 0.12,
          -0.02, 0.16, 0.86
        ],
        hueShift: {
          blueToCyan: 0.85,
          greenToOlive: 0.32,
          redToTerracotta: 0.68
        },
        highlightCeiling: {
          knee: 162,
          cap: 240,
          paperWarm: 0.55
        },
        mono: false
      },
      tips: [
        '對標富士吉田本町二丁目商店街的冷青街拍負片：低飽和灰青天空配微抬深青炭暗部，雲層與白招牌柔和封頂成淡米白。',
        '構圖大膽納入頭頂電線、路燈剪影與商店街紅橘遮雨棚，紅橘點綴會在冷青街景裡自然浮現。',
        '零柔焦與光暈且內建有機銀鹽細顆粒，陰晴天或逆光街景直接直出最耐看，搭「3:4 IG」或「135 穿孔底片」極具日系攝影集氣息。'
      ]
    },
    {
      id: 'tomare200',
      category: 'regional',
      code: 'TOMARE 200',
      label: 'TOMARE WARM PAPER / 止まれ暖紙',
      name: '止まれ暖紙・昭和巷弄負片',
      accent: '#b85038',
      defaultGrain: 24,
      halation: 0,
      pastelBloom: 0,
      softMist: 0,
      coarseGrain: false,
      organicGrain: true,
      vignette: 0.12,
      grade: {
        lift: 9, contrast: 1.04, sat: 0.76,
        rGain: 1.04, gGain: 1.02, bGain: 0.86,
        shR: -11, shG: 2, shB: 7,
        hiR: 10, hiG: 9, hiB: -18,
        colorMatrix: [
          0.98, 0.04, -0.02,
          0.03, 0.95, 0.02,
          -0.04, 0.12, 0.92
        ],
        hueShift: {
          blueToCyan: 0.78,
          cyanDesat: 0.72,
          greenToOlive: 0.85,
          redToTerracotta: 0.92
        },
        highlightCeiling: {
          knee: 148,
          cap: 240,
          paperWarm: 1.48
        },
        mono: false
      },
      tips: [
        '對標昭和巷弄「止まれ」暖紙負片：濃郁暖卡其米黃相紙高光封頂、橄欖深松綠樹影與青炭暗部，絕不偏粉橘也不死白。',
        '刻意拉高磚紅與朱橘分離度，拍止まれ交通牌、紅裙行人、神社鳥居或老店紅暖簾時主體格外立體。',
        '午後斜陽或微陰巷弄最出片，曝光維持正常或微減 -0.3 EV，可保留柏油路白字與米紙高光的溫潤層次。'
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
        '特別適合配「對焦 → 人像光學」微微柔化背景，搭「歌詞明信片」與「細明宋體」像寫真集內頁。'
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
        '進「暗房 → 裁切水平」切到 1:1 正方形裁切，最能還原她用 6x6 雙眼相機看世界的靜謐節奏。',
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
    },
    {
      id: 'fanho',
      category: 'artist',
      code: 'FAN HO',
      label: 'SHADOW & LIGHT / 何藩',
      name: '何藩・香港光影銀鹽',
      accent: '#3b352e',
      defaultGrain: 24,
      halation: 0,
      pastelBloom: 0.08,
      lightLeak: 0,
      coarseGrain: false,
      vignette: 0.36,
      grade: {
        lift: -10, contrast: 1.44, sat: 0,
        rGain: 1, gGain: 1, bGain: 1,
        shR: 0, shG: 0, shB: 0,
        hiR: 0, hiG: 0, hiB: 0,
        mono: true,
        sCurve: 0.56,
        monoTint: [10, 5, -6]
      },
      tips: [
        '致敬香港光影大師何藩：鎖定清晨或午後低角度斜射光束、長階梯、巷口剪影與強烈明暗幾何切割。',
        '對著亮部測光把周邊環境放心壓暗，這捲帶極微弱的暖紙銀鹽調性，能讓單一光柱更有戲劇舞台感。',
        '拍人物時等對方走進唯一那塊陽光裡再按快門，簡潔的構圖最出大作氣勢。'
      ]
    },
    {
      id: 'eggleston',
      category: 'artist',
      code: 'EGGLESTON',
      label: 'DYE TRANSFER / W.E.',
      name: '艾格斯頓・染印濃彩',
      accent: '#b83227',
      defaultGrain: 18,
      halation: 0,
      pastelBloom: 0,
      lightLeak: 0,
      coarseGrain: false,
      vignette: 0.14,
      grade: {
        lift: 2, contrast: 1.15, sat: 1.24,
        rGain: 1.06, gGain: 1.00, bGain: 0.96,
        shR: -4, shG: 0, shB: 6,
        hiR: 11, hiG: 5, hiB: -8,
        richReds: 0.32,
        mono: false
      },
      tips: [
        '致敬彩色攝影之父威廉·艾格斯頓的染印法（Dye-Transfer）：讓紅、黃、藍原色擁有沉甸甸的繪畫存在感。',
        '專拍平常沒人注意的日常小景：加油站招牌、紅色天花板、復古車尾、塑膠椅或餐桌上的汽水杯。',
        '試著把手機放低一點仰角拍，平凡物件會立刻產生荒誕又迷人的電影張力。'
      ]
    },
    {
      id: 'maier',
      category: 'artist',
      code: 'MAIER',
      label: 'ROLLEI 6X6 / V.M.',
      name: '薇薇安邁爾・中片幅街拍',
      accent: '#786e5d',
      defaultGrain: 17,
      halation: 0,
      pastelBloom: 0,
      lightLeak: 0,
      coarseGrain: false,
      vignette: 0.18,
      grade: {
        lift: 5, contrast: 1.12, sat: 0.90,
        rGain: 1.02, gGain: 1.01, bGain: 0.95,
        shR: -3, shG: 3, shB: 4,
        hiR: 9, hiG: 6, hiB: -7,
        mono: false
      },
      tips: [
        '致敬薇薇安·邁爾的 6x6 雙眼相機街拍：把手機放在腰部高度平視取景，拍城市路人、櫥窗倒影與鏡中自拍。',
        '色彩克制微暖，沒有浮誇偏色，保留 50-60 年代紀實彩色中片幅的紮實中調。',
        '進「暗房 → 裁切水平」切到 1:1 正方形比例，最能抓回雙眼腰平取景器的端正節奏。'
      ]
    },
    {
      id: 'ueda',
      category: 'artist',
      code: 'UEDA',
      label: 'SAND DUNE BW / 植田調',
      name: '植田正治・砂丘銀鹽',
      accent: '#8a8e8c',
      defaultGrain: 15,
      halation: 0,
      pastelBloom: 0.14,
      lightLeak: 0,
      coarseGrain: false,
      vignette: 0.08,
      grade: {
        lift: 15, contrast: 1.03, sat: 0,
        rGain: 1, gGain: 1, bGain: 1,
        shR: 0, shG: 0, shB: 0,
        hiR: 0, hiG: 0, hiB: 0,
        mono: true,
        sCurve: 0.20,
        monoTint: [-2, 0, 4]
      },
      tips: [
        '致敬鳥取大師植田正治的「植田調」：清透高雅的銀灰色階、暗部不死黑，像鋪開在沙丘上的極簡版畫。',
        '刻意留出超大面積乾淨天空、沙地或海面，把人或傘安排在遠處當畫面裡的幾何音符。',
        '和森山大道的狂野粗黑剛好相反，這捲講究的是安靜、留白與超現實的幽默感。'
      ]
    },
    {
      id: 'herzog',
      category: 'artist',
      code: 'HERZOG',
      label: 'VANCOUVER SLIDE / F.H.',
      name: '赫爾佐格・柯達克羅姆',
      accent: '#9c4e2e',
      defaultGrain: 20,
      halation: 0,
      pastelBloom: 0,
      lightLeak: 0,
      coarseGrain: false,
      vignette: 0.19,
      grade: {
        lift: -2, contrast: 1.19, sat: 1.06,
        rGain: 1.05, gGain: 1.00, bGain: 0.94,
        shR: -8, shG: 1, shB: 10,
        hiR: 13, hiG: 7, hiB: -11,
        richReds: 0.22,
        mono: false
      },
      tips: [
        '致敬溫哥華街拍先驅弗雷德·赫爾佐格：模擬早期 Kodachrome 幻燈片，鐵鏽紅、琥珀黃與冷藍陰影層次極厚。',
        '最適合有老式手繪招牌、理髮店紅藍燈、紅磚牆、斜陽街道與過街人群的復古街角。',
        '陰影與高光都紮實飽滿，搭「沖印相紙」與「窄版印刷」字體很有時代檔案感。'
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
      '環境太暗時：先穩定握持拍下原檔，回暗房切「夜景 → MIDNIGHT」或按「夜景一鍵救片」，能提亮暗部又清掉手機紅綠彩噪。',
      '招牌燈光太亮時：拍照先點最亮招牌壓低曝光，回暗房切「NEON FIX」或拉高「高光柔抑」，燈箱字跡與色彩就能完整留下。',
      '雨後路面與櫥窗玻璃是天然反光板，關掉手機閃光燈，借店面暖光或自動販賣機補光最自然。'
    ],
    table: [
      '靠窗位置最吃香，讓自然光從側面斜打在餐具與杯緣，別背對窗戶把自己影子蓋進盤子。',
      '切到手機 2x（約 50mm）退一步拍，杯盤邊緣不會變形，進暗房「對焦」點一下主餐盤就能拉出定焦淺景深。',
      '室內暖黃燈太重時切「IZAKAYA」或拉一點「去黃綠燈」就能還原乾淨食物色。'
    ],
    portrait: [
      '人配大景時別把人正正好塞在正中央，放在左右三分線上，留空間給街道、山海或建築延伸。',
      '拍全身把手機稍微放低至腰部高度微仰一點，比例自然且壓迫感小。',
      '人像想突出主體又怕手機內建人像模式切邊假假的，用原生模式拍完進「對焦 → 人像光學」點人物臉部自然柔化背景。'
    ]
  };

  // 十款繁體中文精選字型（6 款簡約印刷／等寬 ＋ 4 款類手寫體；按需載入並由 SW 永久快取離線）
  const FONTS = {
    gothic: {
      label: '極簡黑體',
      family: '"Noto Sans TC", "PingFang TC", "Hiragino Sans", "Microsoft JhengHei", sans-serif',
      primary: 'Noto Sans TC',
      urls: ['https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;600&display=swap'],
      weightTitle: 500,
      weightSub: 400,
      trackTitle: 0.08,
      trackSub: 0.12
    },
    classical: {
      label: '古典黑體',
      family: '"Chocolate Classical Sans", "Noto Sans TC", "PingFang TC", sans-serif',
      primary: 'Chocolate Classical Sans',
      urls: ['https://fonts.googleapis.com/css2?family=Chocolate+Classical+Sans&display=swap'],
      weightTitle: 400,
      weightSub: 400,
      trackTitle: 0.09,
      trackSub: 0.13
    },
    mincho: {
      label: '細明宋體',
      family: '"Noto Serif TC", "Hiragino Mincho ProN", "Songti TC", Georgia, serif',
      primary: 'Noto Serif TC',
      urls: ['https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@400;500;600&display=swap'],
      weightTitle: 500,
      weightSub: 400,
      trackTitle: 0.11,
      trackSub: 0.14
    },
    cactus: {
      label: '傳承宋體',
      family: '"Cactus Classical Serif", "Noto Serif TC", "Songti TC", serif',
      primary: 'Cactus Classical Serif',
      urls: ['https://fonts.googleapis.com/css2?family=Cactus+Classical+Serif&display=swap'],
      weightTitle: 400,
      weightSub: 400,
      trackTitle: 0.11,
      trackSub: 0.14
    },
    huninn: {
      label: '台灣粉圓',
      family: '"Huninn", "PingFang TC", "Noto Sans TC", sans-serif',
      primary: 'Huninn',
      urls: ['https://fonts.googleapis.com/css2?family=Huninn&display=swap'],
      weightTitle: 400,
      weightSub: 400,
      trackTitle: 0.07,
      trackSub: 0.10
    },
    mono: {
      label: '機械等寬',
      family: '"IBM Plex Mono", "Roboto Mono", "SFMono-Regular", Menlo, Consolas, "Noto Sans TC", monospace',
      primary: 'IBM Plex Mono',
      urls: ['https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap'],
      weightTitle: 600,
      weightSub: 500,
      trackTitle: 0.05,
      trackSub: 0.08
    },
    wenkai: {
      label: '霞鶩文楷',
      family: '"LXGW WenKai TC", "DFKai-SB", "BiauKai", "Noto Serif TC", serif',
      primary: 'LXGW WenKai TC',
      urls: ['https://fonts.googleapis.com/css2?family=LXGW+WenKai+TC&display=swap'],
      weightTitle: 400,
      weightSub: 400,
      trackTitle: 0.09,
      trackSub: 0.11
    },
    iansui: {
      label: '芫荽硬筆',
      family: '"Iansui", "Klee One", "DFKai-SB", "BiauKai", serif',
      primary: 'Iansui',
      urls: ['https://fonts.googleapis.com/css2?family=Iansui&display=swap'],
      weightTitle: 400,
      weightSub: 400,
      trackTitle: 0.08,
      trackSub: 0.11
    },
    kurenaido: {
      label: '細字鋼筆',
      family: '"Zen Kurenaido", "Iansui", "DFKai-SB", cursive',
      primary: 'Zen Kurenaido',
      urls: [
        'https://fonts.googleapis.com/css2?family=Zen+Kurenaido&display=swap',
        'https://fonts.googleapis.com/css2?family=Iansui&display=swap'
      ],
      weightTitle: 400,
      weightSub: 400,
      trackTitle: 0.09,
      trackSub: 0.11
    },
    marker: {
      label: '隨性麥克筆',
      family: '"LXGW Marker Gothic", "Huninn", "Noto Sans TC", sans-serif',
      primary: 'LXGW Marker Gothic',
      urls: ['https://fonts.googleapis.com/css2?family=LXGW+Marker+Gothic&display=swap'],
      weightTitle: 400,
      weightSub: 400,
      trackTitle: 0.07,
      trackSub: 0.10
    }
  };

  const FONT_ALIASES = { condensed: 'classical', hand: 'iansui' };
  const HAND_DIMS = {
    horiz: { w: 640, h: 280 },
    vert:  { w: 360, h: 520 }
  };

  const FRAME_LABELS = {
    none: '純圖',
    paper: '沖印相紙',
    film35: '35mm黑邊',
    album: '黑膠唱片',
    lyric: '歌詞明信片',
    postcard: '手寫明信片',
    collage: '拼貼印樣',
    ticket: '登機證',
    cinema: '電影票根',
    poster: '海報留白',
    bluenote: 'Blue Note',
    sprocket: '135穿孔底片',
    exif: '萊卡EXIF'
  };

  const LS_LAST = 'kd_last_settings_v33';
  const LS_PRESETS = 'kd_custom_presets_v33';
  const LS_HAPTICS = 'kd_haptics_v33';

  // =========================================================
  // 狀態集中管理
  // =========================================================
  const state = {
    // 四格統一相片槽（slots[0] 為主圖，slots[1..3] 為拼貼副圖）
    slots: [null, null, null, null], // { source, preview, scrub, fx, fy }
    photoVersion: 1,
    activePanel: 'film',             // 'film' | 'adjust' | 'focus' | 'frame'
    activeCollageSlot: 0,
    autoValues: null,
    autoActive: false,
    autoWbMode: 'ambience',          // 'ambience' (氛圍優先) | 'white' (白優先)
    autoSceneOverride: 'auto',       // 'auto' | sceneKey
    nightRescueActive: false,
    filmCategory: 'all',
    filmId: 'quicksnap400',
    intensity: 88,
    // 基礎暗房
    exposure: 0,
    highlights: 0,
    shadows: 0,
    temp: 0,
    tint: 0,
    vibrance: 0,
    saturation: 0,
    clarity: 0,
    vignette: 0,
    grain: 22,
    mist: 0,
    // 夜景救援
    nightLift: 0,
    highlightRoll: 0,
    chromaDenoise: 0,
    sodiumFix: 0,
    // 幾何與主圖裁切焦點
    straighten: 0,
    crop: 'orig',
    mainFx: 0.5,
    mainFy: 0.5,
    // 光學對焦系統
    focusMode: 'off',                // 'off' | 'radial' | 'tilt' | 'portrait'
    focusX: 0.5,
    focusY: 0.5,
    focusAperture: 48,               // 0..100 -> f/8..f/1.2
    focusSize: 36,                   // 15..80 %
    focusCrisp: 18,                  // 0..60
    focusAngle: 0,                   // -45..45 deg
    // 相紙與排版
    frame: 'none',
    frameSubtab: 'font',
    fontStyle: 'gothic',
    dateStamp: true,
    dateText: formatQuartzDate(new Date()),
    paperMeta: true,
    paperNote: '',
    albumObi: 'dark',
    albumTitle: '',
    albumArtist: '',
    lyricVertical: false,
    lyricBody: '',
    lyricSong: '',
    lyricArtist: '',
    // 手寫明信片與橫／直雙模式等比向量筆跡
    pcDir: 'horiz',          // 'horiz' | 'vert'
    pcInk: 'navy',           // 'navy' | 'graphite' | 'sepia'
    pcMsg: '',
    pcSign: '',
    pcPlace: '',
    handPadOrient: 'horiz',  // 'horiz' | 'vert'
    handPenWidth: 'fine',    // 'fine' | 'med' | 'bold'
    handStrokesHoriz: [],    // normalized 0..1 of 640x280
    handStrokesVert: [],     // normalized 0..1 of 360x520
    collageLayout: '2up',
    collageBg: 'cream',
    collageTitle: '',
    ticketDir: 'vert',
    ticketFrom: 'TPE',
    ticketTo: 'KIX',
    ticketNo: 'CI 156',
    ticketNote: 'WINDOW SEAT',
    // 電影票根
    cinemaTheme: 'cream',    // 'cream' | 'dark'
    cinemaDir: 'vert',       // 'vert' | 'horiz'
    cinemaTitle: '',
    cinemaHall: 'HALL 01',
    cinemaSeat: 'G-12',
    cinemaTime: '21:30',
    // 海報風留白相紙
    posterSize: 'md',        // 'sm' | 'md' | 'lg'
    posterDir: 'horiz',      // 'horiz' | 'vert'
    posterTone: 'auto',      // 'auto' | 'light' | 'dark'
    posterAlign: 'center',   // 'left' | 'center' | 'right'
    posterDragMode: 'text',  // 'text' | 'photo'
    posterGuides: true,      // 拖曳時顯示中線／三分線輔助線並啟用磁吸
    posterDragging: false,
    posterSnapState: { x: '', y: '' },
    posterX: null,           // normalized 0..1 (null = auto negative-space)
    posterY: null,
    posterTitle: '',
    posterSub: '',
    posterNote: '',
    posterAutoCache: null,   // { key, x, y, lum, sw, sh, lumGrid }
    // Blue Note 雙色幾何封套
    bnTheme: 'cobalt',       // 'cobalt' | 'ochre' | 'emerald'
    bnTitle: '',
    bnArtist: '',
    bnCat: 'BLP 4018',
    // 135 穿孔底片與萊卡 EXIF 框、IG 3:4 首頁安全線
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
    igSafe34: false,
    // 關西五站向量紀念章
    kansaiStamp: 'none',     // 'none' | 'maizuru' | 'ine' | 'amanohashidate' | 'kifune' | 'kyoto'
    // 互動與系統設定
    comparing: false,
    isDraft: false,
    haptics: localStorage.getItem(LS_HAPTICS) !== '0',
    frameCount: Number(localStorage.getItem('kd_frame_counter') || 27)
  };

  // 調色快取（改字、換字體、調焦點平移時 0ms 複用！）
  const gradedCache = {
    key: '',
    main: null,
    slots: [null, null, null, null]
  };

  // 紀錄最新一次畫布排版區域（供點圖設對焦點、拖曳移位、拼貼點選格位）
  let lastLayoutMeta = {
    canvasW: 1,
    canvasH: 1,
    photoRect: { x: 0, y: 0, w: 1, h: 1 },
    collageRects: [],
    posterTextRect: null
  };

  let pendingExport = null;

  // DOM 參考
  const $ = (id) => document.getElementById(id);
  const elFileInput = $('fileInput');
  const elCollageFilesInput = $('collageFilesInput');
  const elSingleSlotInput = $('singleSlotInput');
  const elEmptyState = $('emptyState');
  const elCanvasWrap = $('canvasWrap');
  const elCanvasStageInner = $('canvasStageInner');
  const elCanvas = $('previewCanvas');
  const elFocusReticle = $('focusReticle');
  const elTiltGuide = $('tiltGuide');
  const elPosterGuides = $('posterGuides');
  const elPgLineVCenter = $('pgLineVCenter');
  const elPgLineHCenter = $('pgLineHCenter');
  const elPgLineVT1 = $('pgLineVT1');
  const elPgLineVT2 = $('pgLineVT2');
  const elPgLineHT1 = $('pgLineHT1');
  const elPgLineHT2 = $('pgLineHT2');
  const elPgTextBox = $('pgTextBox');
  const elPgSnapPill = $('pgSnapPill');
  const elCompareBadge = $('compareBadge');
  const elAutoHudGroup = $('autoHudGroup');
  const elAutoSceneBadge = $('autoSceneBadge');
  const elAutoWbBadge = $('autoWbBadge');
  const elAutoInspectSheet = $('autoInspectSheet');
  const elAutoInspectBackdrop = $('autoInspectBackdrop');
  const elAutoInspectCloseBtn = $('autoInspectCloseBtn');
  const elAutoInspectTitle = $('autoInspectTitle');
  const elAutoTelemetryGrid = $('autoTelemetryGrid');
  const elAutoProbBars = $('autoProbBars');
  const elRecenterCropBtn = $('recenterCropBtn');
  const elHoldCompareBtn = $('holdCompareBtn');
  const elStageHint = $('stageHint');
  const elExportBtn = $('exportBtn');
  const elFrameCounter = $('frameCounter');
  const elActiveFilmCode = $('activeFilmCode');
  const elActiveFilmSub = $('activeFilmSub');
  const elFilmWheel = $('filmWheel');
  const elAutoBtn = $('autoBtn');
  const elNightRescueBtn = $('nightRescueBtn');
  const elIntensitySlider = $('intensitySlider');
  const elIntensityVal = $('intensityVal');

  // Sheets
  const elTipsToggleBtn = $('tipsToggleBtn');
  const elTipsSheet = $('tipsSheet');
  const elTipsBackdrop = $('tipsBackdrop');
  const elTipsCloseBtn = $('tipsCloseBtn');
  const elTipsKicker = $('tipsKicker');
  const elTipsFilmTitle = $('tipsFilmTitle');
  const elTipsFilmHeading = $('tipsFilmHeading');
  const elFilmTipsList = $('filmTipsList');
  const elSceneTipsList = $('sceneTipsList');

  const elPresetSheetBtn = $('presetSheetBtn');
  const elPresetSheet = $('presetSheet');
  const elPresetBackdrop = $('presetBackdrop');
  const elPresetCloseBtn = $('presetCloseBtn');
  const elPresetList = $('presetList');
  const elHapticsToggle = $('hapticsToggle');

  const elExportSheet = $('exportSheet');
  const elExportBackdrop = $('exportBackdrop');
  const elExportCloseBtn = $('exportCloseBtn');
  const elExportMetaTitle = $('exportMetaTitle');
  const elNativeShareBtn = $('nativeShareBtn');
  const elDirectDownloadBtn = $('directDownloadBtn');

  // Focus DOM
  const elFocusOffHint = $('focusOffHint');
  const elFocusControlsArea = $('focusControlsArea');
  const elFocusCoordReadout = $('focusCoordReadout');
  const elFocusCenterBtn = $('focusCenterBtn');
  const elFocusAngleRow = $('focusAngleRow');

  // Frame DOM
  const elFrameQuickResetBtn = $('frameQuickResetBtn');
  const elFontDisabledHint = $('fontDisabledHint');
  const elFontActiveArea = $('fontActiveArea');
  const elOptPaperRow = $('optPaperRow');
  const elOptAlbumRow = $('optAlbumRow');
  const elOptLyricRow = $('optLyricRow');
  const elOptPostcardRow = $('optPostcardRow');
  const elOptCollageRow = $('optCollageRow');
  const elOpenHandPadBtn = $('openHandPadBtn');
  const elHandStrokeStatus = $('handStrokeStatus');
  const elClearHandQuickBtn = $('clearHandQuickBtn');
  const elHandPadSheet = $('handPadSheet');
  const elHandPadBackdrop = $('handPadBackdrop');
  const elHandPadCloseBtn = $('handPadCloseBtn');
  const elHandPadTitle = $('handPadTitle');
  const elHandPadCanvasWrap = $('handPadCanvasWrap');
  const elHandPadCanvas = $('handPadCanvas');
  const elHandPadPlaceholder = $('handPadPlaceholder');
  const elHandPadHint = $('handPadHint');
  const elHandUndoBtn = $('handUndoBtn');
  const elHandClearBtn = $('handClearBtn');
  const elHandApplyBtn = $('handApplyBtn');
  const elOptTicketRow = $('optTicketRow');
  const elOptCinemaRow = $('optCinemaRow');
  const elOptPosterRow = $('optPosterRow');
  const elPosterAutoPlaceBtn = $('posterAutoPlaceBtn');
  const elPosterGuideToggleBtn = $('posterGuideToggleBtn');
  const elOptBlueNoteRow = $('optBlueNoteRow');
  const elOptSimpleHint = $('optSimpleHint');

  const elAddCollageBtn = $('addCollageBtn');
  const elCollageSlotBtns = $('collageSlotBtns');
  const elReplaceSlotBtn = $('replaceSlotBtn');
  const elSwapSlotBtn = $('swapSlotBtn');
  const elClearCollageBtn = $('clearCollageBtn');

  const elTextDisabledHint = $('textDisabledHint');
  const elFieldsPaper = $('fieldsPaper');
  const elFieldsAlbum = $('fieldsAlbum');
  const elFieldsLyric = $('fieldsLyric');
  const elFieldsPostcard = $('fieldsPostcard');
  const elFieldsCollage = $('fieldsCollage');
  const elFieldsTicket = $('fieldsTicket');
  const elFieldsCinema = $('fieldsCinema');
  const elFieldsPoster = $('fieldsPoster');
  const elFieldsBlueNote = $('fieldsBlueNote');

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
  const elPcMsgInput = $('pcMsgInput');
  const elPcSignInput = $('pcSignInput');
  const elPcPlaceInput = $('pcPlaceInput');
  const elCollageTitleInput = $('collageTitleInput');
  const elTicketFromInput = $('ticketFromInput');
  const elTicketToInput = $('ticketToInput');
  const elTicketNoInput = $('ticketNoInput');
  const elTicketNoteInput = $('ticketNoteInput');
  const elCinemaTitleInput = $('cinemaTitleInput');
  const elCinemaHallInput = $('cinemaHallInput');
  const elCinemaSeatInput = $('cinemaSeatInput');
  const elCinemaTimeInput = $('cinemaTimeInput');
  const elPosterTitleInput = $('posterTitleInput');
  const elPosterSubInput = $('posterSubInput');
  const elPosterNoteInput = $('posterNoteInput');
  const elBnTitleInput = $('bnTitleInput');
  const elBnArtistInput = $('bnArtistInput');
  const elBnCatInput = $('bnCatInput');
  const elOptSprocketRow = $('optSprocketRow');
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
  const elToast = $('toast');

  function formatFStop(val) {
    // 0 -> f/8.0, 50 -> f/2.0, 100 -> f/1.2
    const f = 8.0 * Math.pow(1.2 / 8.0, val / 100);
    return `f/${f.toFixed(1)}`;
  }

  function parseFStopToSlider(fNum) {
    const f = clamp(fNum, 1.2, 8.0);
    return clamp(Math.round(100 * Math.log(f / 8.0) / Math.log(1.2 / 8.0)), 0, 100);
  }

  const sliderMap = [
    ['slExposure', 'valExposure', 'exposure', (v) => `${v > 0 ? '+' : ''}${v}`],
    ['slHighlights', 'valHighlights', 'highlights', (v) => `${v > 0 ? '+' : ''}${v}`],
    ['slShadows', 'valShadows', 'shadows', (v) => `${v > 0 ? '+' : ''}${v}`],
    ['slTemp', 'valTemp', 'temp', (v) => `${v > 0 ? '+' : ''}${v}`],
    ['slTint', 'valTint', 'tint', (v) => `${v > 0 ? '+' : ''}${v}`],
    ['slVibrance', 'valVibrance', 'vibrance', (v) => `${v > 0 ? '+' : ''}${v}`],
    ['slSaturation', 'valSaturation', 'saturation', (v) => `${v > 0 ? '+' : ''}${v}`],
    ['slClarity', 'valClarity', 'clarity', (v) => `${v > 0 ? '+' : ''}${v}`],
    ['slVignette', 'valVignette', 'vignette', (v) => `${v > 0 ? '+' : ''}${v}`],
    ['slGrain', 'valGrain', 'grain', (v) => `${v}`],
    ['slMist', 'valMist', 'mist', (v) => `${v}`],
    ['slNightLift', 'valNightLift', 'nightLift', (v) => `${v}`],
    ['slHighlightRoll', 'valHighlightRoll', 'highlightRoll', (v) => `${v}`],
    ['slChromaDenoise', 'valChromaDenoise', 'chromaDenoise', (v) => `${v}`],
    ['slSodiumFix', 'valSodiumFix', 'sodiumFix', (v) => `${v}`],
    ['slStraighten', 'valStraighten', 'straighten', (v) => `${(v / 10).toFixed(1)}°`],
    ['slFocusAperture', 'valFocusAperture', 'focusAperture', (v) => formatFStop(v)],
    ['slFocusSize', 'valFocusSize', 'focusSize', (v) => `${v}%`],
    ['slFocusCrisp', 'valFocusCrisp', 'focusCrisp', (v) => `+${v}`],
    ['slFocusAngle', 'valFocusAngle', 'focusAngle', (v) => `${v > 0 ? '+' : ''}${v}°`]
  ];

  // =========================================================
  // 工具與震動回饋
  // =========================================================
  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  // 輸入空格視為刻意留空，不帶出預設文字
  function resolveTextField(rawVal, fallback) {
    if (rawVal === null || rawVal === undefined || rawVal === '') return fallback;
    if (rawVal.trim() === '') return '';
    return rawVal.trim();
  }

  function isBlankOverride(rawVal) {
    return typeof rawVal === 'string' && rawVal.length > 0 && rawVal.trim() === '';
  }

  function haptic(pattern) {
    if (!state.haptics) return;
    try {
      if (navigator.vibrate) navigator.vibrate(pattern || 8);
    } catch (_) {}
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

  function normalizeFontKey(key) {
    const mapped = FONT_ALIASES[key] || key;
    return FONTS[mapped] ? mapped : 'gothic';
  }

  function getActiveFont() {
    return FONTS[normalizeFontKey(state.fontStyle)] || FONTS.gothic;
  }

  const injectedFontUrls = new Set();
  function collectActiveCanvasText() {
    const film = getActiveFilm();
    return [
      film.name, film.label, state.dateText,
      state.paperNote, state.albumTitle, state.albumArtist,
      state.lyricBody, state.lyricSong, state.lyricArtist,
      state.pcMsg, state.pcSign, state.pcPlace,
      state.collageTitle, state.ticketFrom, state.ticketTo, state.ticketNo, state.ticketNote,
      state.cinemaTitle, state.cinemaHall, state.cinemaSeat, state.cinemaTime,
      state.posterTitle, state.posterSub, state.posterNote,
      state.bnTitle, state.bnArtist, state.bnCat,
      state.spBgm, state.exifLoc, state.exifBgm,
      '西舞鶴伊根舟屋天橋立貴船神社京都古都紀念',
      '極簡古典細明宋體傳承台灣粉圓霞鶩文楷芫荽硬筆細字鋼筆隨性麥克筆'
    ].filter(Boolean).join('');
  }

  function ensureFontReady(fontKey, notifyOnFirst) {
    const k = normalizeFontKey(fontKey);
    const meta = FONTS[k];
    if (!meta || !meta.urls || meta.urls.length === 0) return;

    let added = false;
    meta.urls.forEach((url) => {
      if (!injectedFontUrls.has(url)) {
        injectedFontUrls.add(url);
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = url;
        link.crossOrigin = 'anonymous';
        document.head.appendChild(link);
        added = true;
      }
    });

    if (!document.fonts || !document.fonts.load) return;
    const sample = collectActiveCanvasText();
    const loadPromises = [
      document.fonts.load(`${meta.weightTitle} 28px "${meta.primary}"`, sample),
      document.fonts.load(`${meta.weightSub} 20px "${meta.primary}"`, sample)
    ];
    if (k === 'kurenaido') {
      loadPromises.push(document.fonts.load('400 28px "Iansui"', sample));
    }
    if (k === 'mono') {
      loadPromises.push(document.fonts.load('400 20px "IBM Plex Mono"', '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ→/-'));
      loadPromises.push(document.fonts.load('600 28px "IBM Plex Mono"', '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ→/-'));
    }

    if (added && notifyOnFirst && navigator.onLine) {
      showToast(`載入「${meta.label}」字型中…`);
    }

    Promise.allSettled(loadPromises).then(() => {
      scheduleRender(false);
    });
  }

  function getCollageSlotCount() {
    return state.collageLayout === '4grid' ? 4 : state.collageLayout === '3strip' ? 3 : 2;
  }

  let toastTimer = null;
  function showToast(msg) {
    elToast.textContent = msg;
    elToast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => elToast.classList.add('hidden'), 2200);
  }

  async function extractExifMeta(file) {
    try {
      const slice = file.slice(0, 65536);
      const buf = await slice.arrayBuffer();
      const bytes = new Uint8Array(buf);
      let text = '';
      for (let i = 0; i < bytes.length; i++) {
        const c = bytes[i];
        text += (c >= 32 && c <= 126) ? String.fromCharCode(c) : ' ';
      }
      const match = text.match(/(20\d{2}|19\d{2}):(0[1-9]|1[0-2]):(0[1-9]|[12]\d|3[01])\s+(\d{2}):(\d{2}):\d{2}/);
      if (match) {
        const hh = clamp(parseInt(match[4], 10) || 0, 0, 23);
        const mm = clamp(parseInt(match[5], 10) || 0, 0, 59);
        return {
          dateText: `'${match[1].slice(-2)} ${match[2]} ${match[3]}`,
          exifHour: hh + mm / 60
        };
      }
    } catch (_) {}
    if (file && file.lastModified) {
      return { dateText: formatQuartzDate(new Date(file.lastModified)), exifHour: null };
    }
    return { dateText: formatQuartzDate(new Date()), exifHour: null };
  }

  // =========================================================
  // 本機記憶上次設定 & 4 組個人配方
  // =========================================================
  const PERSIST_KEYS = [
    'filmCategory', 'filmId', 'intensity', 'autoActive', 'autoWbMode', 'exposure', 'highlights', 'shadows', 'temp', 'tint',
    'vibrance', 'saturation', 'clarity', 'vignette', 'grain', 'mist',
    'nightLift', 'highlightRoll', 'chromaDenoise', 'sodiumFix',
    'straighten', 'crop',
    'focusMode', 'focusAperture', 'focusSize', 'focusCrisp', 'focusAngle',
    'frame', 'fontStyle', 'dateStamp', 'paperMeta', 'albumObi',
    'lyricVertical', 'pcDir', 'pcInk', 'collageLayout', 'collageBg', 'ticketDir',
    'ticketFrom', 'ticketTo', 'ticketNo', 'ticketNote',
    'cinemaTheme', 'cinemaDir', 'cinemaHall', 'cinemaSeat', 'cinemaTime',
    'posterSize', 'posterDir', 'posterTone', 'posterAlign', 'posterGuides', 'bnTheme', 'bnCat', 'kansaiStamp',
    'sprocketMode', 'sprocketRed', 'spDxBarcode', 'spBrand', 'spTail', 'exifTone', 'exifLoc', 'exifLens'
  ];

  function captureRecipeSnapshot() {
    const snap = {};
    PERSIST_KEYS.forEach((k) => { snap[k] = state[k]; });
    return snap;
  }

  let saveTimer = null;
  function schedulePersistLast() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try {
        localStorage.setItem(LS_LAST, JSON.stringify(captureRecipeSnapshot()));
      } catch (_) {}
    }, 220);
  }

  function loadLastSettings() {
    try {
      const raw = localStorage.getItem(LS_LAST);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        PERSIST_KEYS.forEach((k) => {
          if (k in parsed) state[k] = parsed[k];
        });
      }
    } catch (_) {}
  }

  function getSavedPresets() {
    try {
      const raw = localStorage.getItem(LS_PRESETS);
      const arr = raw ? JSON.parse(raw) : [];
      const out = [null, null, null, null];
      for (let i = 0; i < 4; i++) {
        if (arr && arr[i] && typeof arr[i] === 'object') out[i] = arr[i];
      }
      return out;
    } catch (_) {
      return [null, null, null, null];
    }
  }

  function savePresetsArray(arr) {
    try {
      localStorage.setItem(LS_PRESETS, JSON.stringify(arr));
    } catch (_) {}
  }

  function renderPresetList() {
    const presets = getSavedPresets();
    elPresetList.innerHTML = '';
    presets.forEach((p, idx) => {
      const row = document.createElement('div');
      row.className = 'preset-item';

      const info = document.createElement('div');
      info.className = 'preset-info';
      const title = document.createElement('div');
      title.className = 'preset-name';
      title.textContent = p ? (p.name || `個人配方 0${idx + 1}`) : `個人配方 0${idx + 1}（空）`;

      const meta = document.createElement('div');
      meta.className = 'preset-meta';
      if (p && p.data) {
        const filmObj = FILMS.find((f) => f.id === p.data.filmId) || FILMS[0];
        const frLbl = FRAME_LABELS[p.data.frame] || '純圖';
        const focLbl = p.data.focusMode && p.data.focusMode !== 'off' ? ` · 對焦` : '';
        const fk = normalizeFontKey(p.data.fontStyle);
        meta.textContent = `${filmObj.code} · ${frLbl} · ${(FONTS[fk] && FONTS[fk].label) || fk}${focLbl}`;
      } else {
        meta.textContent = '可儲存目前的底片、暗房微調、對焦與相紙設定';
      }
      info.appendChild(title);
      info.appendChild(meta);

      const btns = document.createElement('div');
      btns.className = 'preset-btns';

      const applyBtn = document.createElement('button');
      applyBtn.type = 'button';
      applyBtn.className = 'mini-hw-btn';
      applyBtn.textContent = '套用';
      applyBtn.disabled = !p;
      if (!p) applyBtn.style.opacity = '0.35';
      applyBtn.addEventListener('click', () => {
        if (!p || !p.data) return;
        haptic(10);
        applyRecipeSnapshot(p.data);
        closePresetSheet();
        showToast(`已套用「${p.name}」`);
      });

      const saveBtn = document.createElement('button');
      saveBtn.type = 'button';
      saveBtn.className = 'mini-sub-btn';
      saveBtn.textContent = p ? '覆蓋' : '存入';
      saveBtn.addEventListener('click', () => {
        haptic(12);
        const filmObj = getActiveFilm();
        const frLbl = FRAME_LABELS[state.frame] || '純圖';
        const list = getSavedPresets();
        list[idx] = {
          name: `${filmObj.code} × ${frLbl}`,
          data: captureRecipeSnapshot()
        };
        savePresetsArray(list);
        renderPresetList();
        showToast(`已存至個人配方 0${idx + 1}`);
      });

      btns.appendChild(applyBtn);
      btns.appendChild(saveBtn);

      if (p) {
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'text-btn';
        delBtn.textContent = '清';
        delBtn.addEventListener('click', () => {
          const list = getSavedPresets();
          list[idx] = null;
          savePresetsArray(list);
          renderPresetList();
        });
        btns.appendChild(delBtn);
      }

      row.appendChild(info);
      row.appendChild(btns);
      elPresetList.appendChild(row);
    });
  }

  function applyRecipeSnapshot(snap) {
    PERSIST_KEYS.forEach((k) => {
      if (k in snap) state[k] = snap[k];
    });
    if (state.autoActive && state.slots[0]) ensureSlotAutoAnalysis(state.slots[0]);
    syncAllUIFromState();
    schedulePersistLast();
    scheduleRender(false);
  }

  function syncAllUIFromState() {
    elIntensitySlider.value = String(state.intensity);
    elIntensityVal.textContent = `${state.intensity}%`;
    sliderMap.forEach(([slId, valId, key, fmt]) => {
      $(slId).value = String(state[key]);
      $(valId).textContent = fmt(state[key]);
    });

    // Film category & wheel selection
    document.querySelectorAll('.cat-pill').forEach((b) => {
      b.classList.toggle('active', b.dataset.cat === state.filmCategory);
    });
    buildFilmWheel();
    updateFilmHeaderAndTips();

    // Crop buttons
    document.querySelectorAll('.chip-btn[data-crop]').forEach((b) => {
      b.classList.toggle('active', b.dataset.crop === state.crop);
    });

    // Focus mode
    document.querySelectorAll('.focus-opt').forEach((b) => {
      b.classList.toggle('active', b.dataset.fmode === state.focusMode);
    });
    syncFocusControlsVisibility();

    // Frame, font, options
    document.querySelectorAll('.frame-opt').forEach((b) => {
      b.classList.toggle('active', b.dataset.frame === state.frame);
    });
    state.fontStyle = normalizeFontKey(state.fontStyle);
    document.querySelectorAll('.font-opt').forEach((b) => {
      b.classList.toggle('active', b.dataset.font === state.fontStyle);
    });
    if (state.frame !== 'none') ensureFontReady(state.fontStyle, false);
    document.querySelectorAll('.seg-btn[data-obi]').forEach((b) => {
      b.classList.toggle('active', b.dataset.obi === state.albumObi);
    });
    document.querySelectorAll('.seg-btn[data-lydir]').forEach((b) => {
      b.classList.toggle('active', b.dataset.lydir === (state.lyricVertical ? 'vert' : 'horiz'));
    });
    document.querySelectorAll('.seg-btn[data-pcdir]').forEach((b) => {
      b.classList.toggle('active', b.dataset.pcdir === state.pcDir);
    });
    document.querySelectorAll('.ink-dot[data-pcink]').forEach((b) => {
      b.classList.toggle('active', b.dataset.pcink === state.pcInk);
    });
    updateHandStrokeStatus();
    document.querySelectorAll('.seg-btn[data-collage]').forEach((b) => {
      b.classList.toggle('active', b.dataset.collage === state.collageLayout);
    });
    document.querySelectorAll('.seg-btn[data-cbg]').forEach((b) => {
      b.classList.toggle('active', b.dataset.cbg === state.collageBg);
    });
    document.querySelectorAll('.seg-btn[data-tdir]').forEach((b) => {
      b.classList.toggle('active', b.dataset.tdir === state.ticketDir);
    });
    document.querySelectorAll('.seg-btn[data-ctheme]').forEach((b) => {
      b.classList.toggle('active', b.dataset.ctheme === state.cinemaTheme);
    });
    document.querySelectorAll('.seg-btn[data-cdir]').forEach((b) => {
      b.classList.toggle('active', b.dataset.cdir === state.cinemaDir);
    });
    document.querySelectorAll('.seg-btn[data-psize]').forEach((b) => {
      b.classList.toggle('active', b.dataset.psize === state.posterSize);
    });
    document.querySelectorAll('.seg-btn[data-pdir]').forEach((b) => {
      b.classList.toggle('active', b.dataset.pdir === state.posterDir);
    });
    document.querySelectorAll('.seg-btn[data-ptone]').forEach((b) => {
      b.classList.toggle('active', b.dataset.ptone === state.posterTone);
    });
    document.querySelectorAll('.seg-btn[data-pdrag]').forEach((b) => {
      b.classList.toggle('active', b.dataset.pdrag === state.posterDragMode);
    });
    document.querySelectorAll('.seg-btn[data-palign]').forEach((b) => {
      b.classList.toggle('active', b.dataset.palign === state.posterAlign);
    });
    if (elPosterGuideToggleBtn) {
      elPosterGuideToggleBtn.classList.toggle('active', !!state.posterGuides);
    }
    document.querySelectorAll('.seg-btn[data-bntheme]').forEach((b) => {
      b.classList.toggle('active', b.dataset.bntheme === state.bnTheme);
    });
    document.querySelectorAll('.seg-btn[data-kstamp]').forEach((b) => {
      b.classList.toggle('active', b.dataset.kstamp === state.kansaiStamp);
    });

    elDateStampToggle.checked = !!state.dateStamp;
    elPaperMetaToggle.checked = !!state.paperMeta;
    elTicketFromInput.value = state.ticketFrom;
    elTicketToInput.value = state.ticketTo;
    elTicketNoInput.value = state.ticketNo;
    elTicketNoteInput.value = state.ticketNote;
    elCinemaTitleInput.value = state.cinemaTitle;
    elCinemaHallInput.value = state.cinemaHall;
    elCinemaSeatInput.value = state.cinemaSeat;
    elCinemaTimeInput.value = state.cinemaTime;
    elPosterTitleInput.value = state.posterTitle;
    elPosterSubInput.value = state.posterSub;
    elPosterNoteInput.value = state.posterNote;
    elBnTitleInput.value = state.bnTitle;
    elBnArtistInput.value = state.bnArtist;
    elBnCatInput.value = state.bnCat;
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
    if (elIgSafe34Toggle) elIgSafe34Toggle.checked = !!state.igSafe34;
    elHapticsToggle.checked = !!state.haptics;

    if (state.frame !== 'none') ensureFontReady(state.fontStyle, false);
    if (state.frame === 'ticket' || state.frame === 'cinema' || state.frame === 'bluenote' || state.frame === 'sprocket' || state.frame === 'exif') ensureFontReady('mono', false);
    if (state.frame === 'postcard') setHandPadOrientation(state.pcDir);
    elAutoBtn.classList.toggle('active', !!state.autoActive);
    updateAutoSceneBadge();
    syncFrameControlVisibility();
    renderCollageSlotButtons();
    updateStageHintAndRecenter();
  }

  // =========================================================
  // 介面初始化與事件綁定
  // =========================================================
  let activeSliderDrag = false;
  let draftReleaseTimer = null;
  function triggerSliderUpdate() {
    schedulePersistLast();
    scheduleRender(true);
    clearTimeout(draftReleaseTimer);
    if (!activeSliderDrag) {
      draftReleaseTimer = setTimeout(() => {
        scheduleRender(false);
      }, 140);
    }
  }

  function bindSliderDragLifecycle(sl) {
    const onStart = () => {
      activeSliderDrag = true;
      clearTimeout(draftReleaseTimer);
    };
    const onEnd = () => {
      if (!activeSliderDrag) return;
      activeSliderDrag = false;
      clearTimeout(draftReleaseTimer);
      scheduleRender(false);
    };
    sl.addEventListener('pointerdown', onStart, { passive: true });
    sl.addEventListener('pointerup', onEnd, { passive: true });
    sl.addEventListener('pointercancel', onEnd, { passive: true });
    sl.addEventListener('touchend', onEnd, { passive: true });
    sl.addEventListener('touchcancel', onEnd, { passive: true });
  }

  // 滑桿右側數值點擊原地直輸（支援正負數、水平角度小數與光圈值反推）
  function bindDirectValueInput(sliderEl, valEl, opts) {
    if (!sliderEl || !valEl) return;
    valEl.classList.add('editable-val');
    valEl.setAttribute('role', 'button');
    valEl.setAttribute('tabindex', '0');
    valEl.setAttribute('title', '點擊直接輸入數值');

    const openEditor = () => {
      if (valEl.dataset.editing === '1') return;
      valEl.dataset.editing = '1';
      haptic(4);

      const inp = document.createElement('input');
      inp.type = 'number';
      inp.step = opts.step || 'any';
      inp.inputMode = 'decimal';
      inp.className = 'mono-val-input';
      inp.setAttribute('aria-label', opts.ariaLabel || '輸入數值');
      inp.value = opts.getEditValue();

      valEl.classList.add('hidden');
      valEl.insertAdjacentElement('afterend', inp);
      inp.focus();
      inp.select();

      let closed = false;
      const finish = (apply) => {
        if (closed) return;
        closed = true;
        const raw = inp.value.trim();
        inp.remove();
        valEl.classList.remove('hidden');
        delete valEl.dataset.editing;
        if (apply && raw !== '') {
          const parsed = Number(raw);
          if (Number.isFinite(parsed)) {
            opts.applyValue(parsed);
          }
        }
      };

      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          finish(true);
        } else if (e.key === 'Escape') {
          e.preventDefault();
          finish(false);
        }
      });
      inp.addEventListener('blur', () => finish(true));
    };

    valEl.addEventListener('click', (e) => {
      e.stopPropagation();
      openEditor();
    });
    valEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openEditor();
      }
    });
  }

  function initUI() {
    loadLastSettings();
    elFrameCounter.textContent = String(state.frameCount).padStart(2, '0');
    elDateStampInput.value = state.dateText;
    syncAllUIFromState();
    renderSceneTips('overcast');
    renderPresetList();

    // 濾鏡分類
    document.querySelectorAll('.cat-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(6);
        document.querySelectorAll('.cat-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.filmCategory = btn.dataset.cat;
        schedulePersistLast();
        buildFilmWheel();
      });
    });

    // 主四分頁
    document.querySelectorAll('.mode-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        haptic(6);
        state.activePanel = tab.dataset.panel;
        document.querySelectorAll('.mode-tab').forEach((t) => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        document.querySelectorAll('.deck-panel').forEach((p) => p.classList.remove('active'));
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        $('panel-' + tab.dataset.panel).classList.add('active');
        updateFocusOverlayVisual();
        updateStageHintAndRecenter();
      });
    });

    // 暗房子分頁
    document.querySelectorAll('.adj-subtab').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(5);
        document.querySelectorAll('.adj-subtab').forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.adj-subpanel').forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        $('adjsub-' + btn.dataset.adjsub).classList.add('active');
      });
    });

    // 匯入主相片
    elFileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) loadPhotoFile(file);
      e.target.value = '';
    });

    // 批次匯入拼貼照
    elCollageFilesInput.addEventListener('change', (e) => {
      const files = e.target.files ? Array.from(e.target.files) : [];
      if (files.length > 0) loadExtraCollageFiles(files);
      e.target.value = '';
    });

    // 單格換圖
    elSingleSlotInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) replaceSingleSlotFile(state.activeCollageSlot, file);
      e.target.value = '';
    });

    elAddCollageBtn.addEventListener('click', () => elCollageFilesInput.click());
    elReplaceSlotBtn.addEventListener('click', () => {
      if (!state.slots[0]) {
        showToast('請先裝入主照片');
        return;
      }
      elSingleSlotInput.click();
    });
    elSwapSlotBtn.addEventListener('click', () => {
      if (!state.slots[0]) return;
      swapActiveCollageSlot();
    });
    elClearCollageBtn.addEventListener('click', () => {
      clearExtraSlots();
      renderCollageSlotButtons();
      scheduleRender(false);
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
    bindSliderDragLifecycle(elIntensitySlider);
    elIntensitySlider.addEventListener('input', () => {
      state.intensity = Number(elIntensitySlider.value);
      elIntensityVal.textContent = `${state.intensity}%`;
      triggerSliderUpdate();
    });
    elIntensitySlider.addEventListener('change', () => {
      activeSliderDrag = false;
      clearTimeout(draftReleaseTimer);
      scheduleRender(false);
    });
    bindDirectValueInput(elIntensitySlider, elIntensityVal, {
      ariaLabel: '濾鏡濃度',
      step: '1',
      getEditValue: () => String(state.intensity),
      applyValue: (num) => {
        const clamped = clamp(Math.round(num), Number(elIntensitySlider.min), Number(elIntensitySlider.max));
        state.intensity = clamped;
        elIntensitySlider.value = String(clamped);
        elIntensityVal.textContent = `${clamped}%`;
        schedulePersistLast();
        scheduleRender(false);
      }
    });

    // 全域保險：手指移出滑桿軌道放開時仍立即觸發精細補繪
    const endGlobalSliderDrag = () => {
      if (!activeSliderDrag) return;
      activeSliderDrag = false;
      clearTimeout(draftReleaseTimer);
      scheduleRender(false);
    };
    window.addEventListener('pointerup', endGlobalSliderDrag, { passive: true });
    window.addEventListener('pointercancel', endGlobalSliderDrag, { passive: true });

    // 智慧場景一鍵校正（點擊開關；長按或在取景器銘牌點擊可切換 氛圍優先／白優先）
    let autoLongTimer = null;
    let autoDidLong = false;
    elAutoBtn.addEventListener('pointerdown', () => {
      autoDidLong = false;
      clearTimeout(autoLongTimer);
      autoLongTimer = setTimeout(() => {
        if (!state.slots[0]) return;
        autoDidLong = true;
        haptic(14);
        toggleAutoWbPriority();
      }, 480);
    });
    const cancelAutoLong = () => clearTimeout(autoLongTimer);
    elAutoBtn.addEventListener('pointerup', cancelAutoLong);
    elAutoBtn.addEventListener('pointerleave', cancelAutoLong);
    elAutoBtn.addEventListener('pointercancel', cancelAutoLong);

    elAutoBtn.addEventListener('click', () => {
      if (autoDidLong) {
        autoDidLong = false;
        return;
      }
      if (!state.slots[0]) {
        showToast('請先裝入照片');
        return;
      }
      haptic(10);
      if (!state.autoActive) {
        state.autoActive = true;
        elAutoBtn.classList.add('active');
        const analysis = ensureSlotAutoAnalysis(state.slots[0]);
        updateAutoSceneBadge();
        showToast(formatAutoSceneToast(analysis));
      } else {
        state.autoActive = false;
        elAutoBtn.classList.remove('active');
        updateAutoSceneBadge();
        showToast('已關閉智慧場景校正');
      }
      schedulePersistLast();
      scheduleRender(false);
    });

    const openAutoInspectSheet = () => {
      if (!state.slots[0] || !state.autoActive) return;
      haptic(6);
      renderAutoInspectSheet();
      elAutoInspectSheet.classList.remove('hidden');
      elAutoInspectSheet.setAttribute('aria-hidden', 'false');
    };
    const closeAutoInspectSheet = () => {
      elAutoInspectSheet.classList.add('hidden');
      elAutoInspectSheet.setAttribute('aria-hidden', 'true');
    };

    elAutoSceneBadge.addEventListener('click', (e) => {
      e.stopPropagation();
      openAutoInspectSheet();
    });

    elAutoWbBadge.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!state.slots[0] || !state.autoActive) return;
      haptic(8);
      toggleAutoWbPriority();
    });

    elAutoInspectBackdrop.addEventListener('click', closeAutoInspectSheet);
    elAutoInspectCloseBtn.addEventListener('click', closeAutoInspectSheet);

    document.querySelectorAll('.seg-btn[data-awb]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(6);
        state.autoWbMode = btn.dataset.awb;
        updateAutoSceneBadge();
        renderAutoInspectSheet();
        schedulePersistLast();
        scheduleRender(false);
      });
    });

    document.querySelectorAll('.seg-btn[data-ascene]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(6);
        state.autoSceneOverride = btn.dataset.ascene;
        updateAutoSceneBadge();
        renderAutoInspectSheet();
        scheduleRender(false);
      });
    });

    // 夜景一鍵救片（同時判斷極暗或死白燈光）
    elNightRescueBtn.addEventListener('click', () => {
      if (!state.slots[0]) {
        showToast('請先裝入照片');
        return;
      }
      haptic(12);
      if (!state.nightRescueActive) {
        const res = analyzeNightRescue(state.slots[0].preview);
        applyAdjustValues(res.params);
        state.nightRescueActive = true;
        elNightRescueBtn.classList.add('active');
        showToast(res.msg);
      } else {
        applyAdjustValues({ nightLift: 0, highlightRoll: 0, chromaDenoise: 0, sodiumFix: 0 });
        state.nightRescueActive = false;
        elNightRescueBtn.classList.remove('active');
        showToast('已還原夜景救援參數');
      }
      schedulePersistLast();
      scheduleRender(false);
    });

    // 所有滑桿（拖曳期間鎖定極速草稿預覽，放開即補清晰版；點擊數值可原地直輸）
    sliderMap.forEach(([slId, valId, key, fmt]) => {
      const sl = $(slId);
      const valEl = $(valId);
      bindSliderDragLifecycle(sl);
      sl.addEventListener('input', () => {
        state[key] = Number(sl.value);
        valEl.textContent = fmt(state[key]);
        if (key === 'focusAngle') updateFocusOverlayVisual();
        triggerSliderUpdate();
      });
      sl.addEventListener('change', () => {
        activeSliderDrag = false;
        clearTimeout(draftReleaseTimer);
        scheduleRender(false);
      });
      bindDirectValueInput(sl, valEl, {
        ariaLabel: key,
        step: (key === 'straighten' || key === 'focusAperture') ? '0.1' : '1',
        getEditValue: () => {
          if (key === 'straighten') return (state.straighten / 10).toFixed(1);
          if (key === 'focusAperture') return formatFStop(state.focusAperture).replace(/^f\//, '');
          return String(state[key]);
        },
        applyValue: (num) => {
          const minV = Number(sl.min);
          const maxV = Number(sl.max);
          let nextVal;
          if (key === 'straighten') {
            nextVal = clamp(Math.round(num * 10), minV, maxV);
          } else if (key === 'focusAperture') {
            nextVal = parseFStopToSlider(num);
          } else {
            nextVal = clamp(Math.round(num), minV, maxV);
          }
          state[key] = nextVal;
          sl.value = String(nextVal);
          valEl.textContent = fmt(nextVal);
          if (key === 'focusAngle') updateFocusOverlayVisual();
          schedulePersistLast();
          scheduleRender(false);
        }
      });
    });

    // 裁切比例
    document.querySelectorAll('.chip-btn[data-crop]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(6);
        document.querySelectorAll('.chip-btn[data-crop]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        btn.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
        state.crop = btn.dataset.crop;
        state.mainFx = 0.5;
        state.mainFy = 0.5;
        updateStageHintAndRecenter();
        schedulePersistLast();
        scheduleRender(false);
      });
    });

    $('resetAdjustBtn').addEventListener('click', () => {
      haptic(10);
      const film = getActiveFilm();
      const nd = film.nightDefaults || { nightLift: 0, highlightRoll: 0, chromaDenoise: 0, sodiumFix: 0 };
      applyAdjustValues({
        exposure: 0, highlights: 0, shadows: 0,
        temp: 0, tint: 0, vibrance: 0, saturation: 0, clarity: 0, vignette: 0,
        grain: film.defaultGrain, mist: 0, straighten: 0,
        nightLift: nd.nightLift, highlightRoll: nd.highlightRoll,
        chromaDenoise: nd.chromaDenoise, sodiumFix: nd.sodiumFix
      });
      state.crop = 'orig';
      state.mainFx = 0.5;
      state.mainFy = 0.5;
      state.posterX = null;
      state.posterY = null;
      state.posterAutoCache = null;
      state.autoActive = false;
      state.autoSceneOverride = 'auto';
      state.nightRescueActive = false;
      elAutoBtn.classList.remove('active');
      elNightRescueBtn.classList.remove('active');
      updateAutoSceneBadge();
      document.querySelectorAll('.chip-btn[data-crop]').forEach((b) => {
        b.classList.toggle('active', b.dataset.crop === 'orig');
      });
      updateStageHintAndRecenter();
      schedulePersistLast();
      scheduleRender(false);
      showToast('暗房與夜景參數已重設');
    });

    // 對焦模式切換
    document.querySelectorAll('.focus-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(8);
        document.querySelectorAll('.focus-opt').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.focusMode = btn.dataset.fmode;
        syncFocusControlsVisibility();
        updateFocusOverlayVisual();
        updateStageHintAndRecenter();
        schedulePersistLast();
        scheduleRender(false);
      });
    });

    elFocusCenterBtn.addEventListener('click', () => {
      haptic(6);
      state.focusX = 0.5;
      state.focusY = 0.5;
      updateFocusOverlayVisual();
      scheduleRender(false);
    });

    // 面板 4：釘選相紙切換 + 三子分頁（全部走 0ms 快取排版）
    document.querySelectorAll('.frame-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(8);
        selectFrame(btn.dataset.frame);
      });
    });

    elFrameQuickResetBtn.addEventListener('click', () => {
      haptic(6);
      selectFrame('none');
      showToast('已回復純圖無框');
    });

    document.querySelectorAll('.subtab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(5);
        switchFrameSubtab(btn.dataset.sub);
      });
    });

    document.querySelectorAll('.font-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(5);
        document.querySelectorAll('.font-opt').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        state.fontStyle = normalizeFontKey(btn.dataset.font);
        ensureFontReady(state.fontStyle, true);
        schedulePersistLast();
        scheduleRender(false);
      });
    });

    document.querySelectorAll('.seg-btn[data-obi]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(5);
        document.querySelectorAll('.seg-btn[data-obi]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.albumObi = btn.dataset.obi;
        schedulePersistLast();
        scheduleRender(false);
      });
    });

    document.querySelectorAll('.seg-btn[data-lydir]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(5);
        document.querySelectorAll('.seg-btn[data-lydir]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.lyricVertical = btn.dataset.lydir === 'vert';
        schedulePersistLast();
        scheduleRender(false);
      });
    });

    // 手寫明信片版式與鋼筆墨水色（切換直排時同步預設開啟直寫信箋手寫板）
    document.querySelectorAll('.seg-btn[data-pcdir]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(5);
        document.querySelectorAll('.seg-btn[data-pcdir]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.pcDir = btn.dataset.pcdir;
        setHandPadOrientation(state.pcDir);
        schedulePersistLast();
        scheduleRender(false);
      });
    });

    document.querySelectorAll('.ink-dot[data-pcink]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(5);
        document.querySelectorAll('.ink-dot[data-pcink]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.pcInk = btn.dataset.pcink;
        redrawHandPadCanvas();
        schedulePersistLast();
        scheduleRender(false);
      });
    });

    elPcMsgInput.addEventListener('input', () => {
      ensureFontReady(state.fontStyle, false);
      state.pcMsg = elPcMsgInput.value;
      scheduleRender(false);
    });
    elPcSignInput.addEventListener('input', () => {
      ensureFontReady(state.fontStyle, false);
      state.pcSign = elPcSignInput.value;
      scheduleRender(false);
    });
    elPcPlaceInput.addEventListener('input', () => {
      ensureFontReady(state.fontStyle, false);
      state.pcPlace = elPcPlaceInput.value;
      scheduleRender(false);
    });

    setupHandwritingPad();

    document.querySelectorAll('.seg-btn[data-collage]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(6);
        document.querySelectorAll('.seg-btn[data-collage]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.collageLayout = btn.dataset.collage;
        if (state.activeCollageSlot >= getCollageSlotCount()) state.activeCollageSlot = 0;
        renderCollageSlotButtons();
        schedulePersistLast();
        scheduleRender(false);
      });
    });

    document.querySelectorAll('.seg-btn[data-cbg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(5);
        document.querySelectorAll('.seg-btn[data-cbg]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.collageBg = btn.dataset.cbg;
        schedulePersistLast();
        scheduleRender(false);
      });
    });

    document.querySelectorAll('.seg-btn[data-tdir]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(5);
        document.querySelectorAll('.seg-btn[data-tdir]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.ticketDir = btn.dataset.tdir;
        updateStageHintAndRecenter();
        schedulePersistLast();
        scheduleRender(false);
      });
    });

    document.querySelectorAll('.seg-btn[data-ctheme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(5);
        document.querySelectorAll('.seg-btn[data-ctheme]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.cinemaTheme = btn.dataset.ctheme;
        schedulePersistLast();
        scheduleRender(false);
      });
    });

    document.querySelectorAll('.seg-btn[data-cdir]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(5);
        document.querySelectorAll('.seg-btn[data-cdir]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.cinemaDir = btn.dataset.cdir;
        updateStageHintAndRecenter();
        schedulePersistLast();
        scheduleRender(false);
      });
    });

    // 海報留白設定
    document.querySelectorAll('.seg-btn[data-psize]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(5);
        document.querySelectorAll('.seg-btn[data-psize]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.posterSize = btn.dataset.psize;
        schedulePersistLast();
        scheduleRender(false);
      });
    });

    document.querySelectorAll('.seg-btn[data-pdir]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(5);
        document.querySelectorAll('.seg-btn[data-pdir]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.posterDir = btn.dataset.pdir;
        schedulePersistLast();
        scheduleRender(false);
      });
    });

    document.querySelectorAll('.seg-btn[data-ptone]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(5);
        document.querySelectorAll('.seg-btn[data-ptone]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.posterTone = btn.dataset.ptone;
        schedulePersistLast();
        scheduleRender(false);
      });
    });

    document.querySelectorAll('.seg-btn[data-pdrag]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(6);
        document.querySelectorAll('.seg-btn[data-pdrag]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.posterDragMode = btn.dataset.pdrag;
        updateStageHintAndRecenter();
        if (state.posterDragMode === 'text' && state.posterGuides && state.slots[0]) {
          flashPosterGuides();
        } else {
          hidePosterGuides();
        }
        showToast(state.posterDragMode === 'text' ? '拖曳模式：自由移動海報文字' : '拖曳模式：微調裁切照片位置');
      });
    });

    document.querySelectorAll('.seg-btn[data-palign]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(5);
        document.querySelectorAll('.seg-btn[data-palign]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.posterAlign = btn.dataset.palign;
        schedulePersistLast();
        scheduleRender(false);
      });
    });

    let posterGuideFlashTimer = null;
    function flashPosterGuides() {
      if (!state.slots[0] || state.frame !== 'poster' || !state.posterGuides) return;
      updatePosterGuidesOverlay(true);
      clearTimeout(posterGuideFlashTimer);
      posterGuideFlashTimer = setTimeout(() => {
        if (!state.posterDragging) hidePosterGuides();
      }, 1400);
    }

    function hidePosterGuides() {
      if (!elPosterGuides) return;
      elPosterGuides.classList.remove('is-visible');
      elPosterGuides.classList.add('hidden');
      if (elPgSnapPill) elPgSnapPill.classList.add('hidden');
    }

    if (elPosterGuideToggleBtn) {
      elPosterGuideToggleBtn.addEventListener('click', () => {
        haptic(6);
        state.posterGuides = !state.posterGuides;
        elPosterGuideToggleBtn.classList.toggle('active', !!state.posterGuides);
        schedulePersistLast();
        if (state.posterGuides) {
          flashPosterGuides();
          showToast('已開啟對齊輔助線與中線磁吸');
        } else {
          hidePosterGuides();
          showToast('已關閉對齊輔助線（純自由拖曳）');
        }
      });
    }

    elPosterAutoPlaceBtn.addEventListener('click', () => {
      haptic(8);
      state.posterX = null;
      state.posterY = null;
      state.posterAutoCache = null;
      updateStageHintAndRecenter();
      scheduleRender(false);
      if (state.posterGuides) setTimeout(() => flashPosterGuides(), 60);
      showToast('已重新定位負空間留白區');
    });

    // Blue Note 色系
    document.querySelectorAll('.seg-btn[data-bntheme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(5);
        document.querySelectorAll('.seg-btn[data-bntheme]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.bnTheme = btn.dataset.bntheme;
        schedulePersistLast();
        scheduleRender(false);
      });
    });

    // 關西五站向量紀念章
    document.querySelectorAll('.seg-btn[data-kstamp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(6);
        document.querySelectorAll('.seg-btn[data-kstamp]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.kansaiStamp = btn.dataset.kstamp;
        schedulePersistLast();
        scheduleRender(false);
      });
    });

    document.querySelectorAll('[data-blur]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (document.activeElement && document.activeElement.blur) {
          document.activeElement.blur();
        }
      });
    });

    // 文字輸入（重用調色快取，打字順滑零延遲）
    elDateStampToggle.addEventListener('change', () => {
      state.dateStamp = elDateStampToggle.checked;
      schedulePersistLast();
      scheduleRender(false);
    });
    elDateStampInput.addEventListener('input', () => {
      state.dateText = elDateStampInput.value;
      scheduleRender(false);
    });
    elPaperMetaToggle.addEventListener('change', () => {
      state.paperMeta = elPaperMetaToggle.checked;
      schedulePersistLast();
      scheduleRender(false);
    });
    elPaperNoteInput.addEventListener('input', () => {
      ensureFontReady(state.fontStyle, false);
      state.paperNote = elPaperNoteInput.value;
      scheduleRender(false);
    });

    elAlbumTitleInput.addEventListener('input', () => {
      ensureFontReady(state.fontStyle, false);
      state.albumTitle = elAlbumTitleInput.value;
      scheduleRender(false);
    });
    elAlbumArtistInput.addEventListener('input', () => {
      ensureFontReady(state.fontStyle, false);
      state.albumArtist = elAlbumArtistInput.value;
      scheduleRender(false);
    });
    elClearAlbumBtn.addEventListener('click', () => {
      state.albumTitle = '';
      state.albumArtist = '';
      elAlbumTitleInput.value = '';
      elAlbumArtistInput.value = '';
      scheduleRender(false);
    });

    elLyricBodyInput.addEventListener('input', () => {
      ensureFontReady(state.fontStyle, false);
      state.lyricBody = elLyricBodyInput.value;
      scheduleRender(false);
    });
    elLyricSongInput.addEventListener('input', () => {
      ensureFontReady(state.fontStyle, false);
      state.lyricSong = elLyricSongInput.value;
      scheduleRender(false);
    });
    elLyricArtistInput.addEventListener('input', () => {
      ensureFontReady(state.fontStyle, false);
      state.lyricArtist = elLyricArtistInput.value;
      scheduleRender(false);
    });

    elCollageTitleInput.addEventListener('input', () => {
      ensureFontReady(state.fontStyle, false);
      state.collageTitle = elCollageTitleInput.value;
      scheduleRender(false);
    });

    elTicketFromInput.addEventListener('input', () => {
      ensureFontReady(state.fontStyle, false);
      state.ticketFrom = elTicketFromInput.value;
      schedulePersistLast();
      scheduleRender(false);
    });
    elTicketToInput.addEventListener('input', () => {
      ensureFontReady(state.fontStyle, false);
      state.ticketTo = elTicketToInput.value;
      schedulePersistLast();
      scheduleRender(false);
    });
    elTicketNoInput.addEventListener('input', () => {
      ensureFontReady(state.fontStyle, false);
      state.ticketNo = elTicketNoInput.value;
      schedulePersistLast();
      scheduleRender(false);
    });
    elTicketNoteInput.addEventListener('input', () => {
      ensureFontReady(state.fontStyle, false);
      state.ticketNote = elTicketNoteInput.value;
      schedulePersistLast();
      scheduleRender(false);
    });

    elCinemaTitleInput.addEventListener('input', () => {
      ensureFontReady(state.fontStyle, false);
      state.cinemaTitle = elCinemaTitleInput.value;
      scheduleRender(false);
    });
    elCinemaHallInput.addEventListener('input', () => {
      ensureFontReady(state.fontStyle, false);
      state.cinemaHall = elCinemaHallInput.value;
      schedulePersistLast();
      scheduleRender(false);
    });
    elCinemaSeatInput.addEventListener('input', () => {
      ensureFontReady(state.fontStyle, false);
      state.cinemaSeat = elCinemaSeatInput.value;
      schedulePersistLast();
      scheduleRender(false);
    });
    elCinemaTimeInput.addEventListener('input', () => {
      ensureFontReady(state.fontStyle, false);
      state.cinemaTime = elCinemaTimeInput.value;
      schedulePersistLast();
      scheduleRender(false);
    });

    elPosterTitleInput.addEventListener('input', () => {
      ensureFontReady(state.fontStyle, false);
      state.posterTitle = elPosterTitleInput.value;
      scheduleRender(false);
    });
    elPosterSubInput.addEventListener('input', () => {
      ensureFontReady(state.fontStyle, false);
      state.posterSub = elPosterSubInput.value;
      scheduleRender(false);
    });
    elPosterNoteInput.addEventListener('input', () => {
      ensureFontReady(state.fontStyle, false);
      state.posterNote = elPosterNoteInput.value;
      scheduleRender(false);
    });

    elBnTitleInput.addEventListener('input', () => {
      ensureFontReady(state.fontStyle, false);
      state.bnTitle = elBnTitleInput.value;
      scheduleRender(false);
    });
    elBnArtistInput.addEventListener('input', () => {
      ensureFontReady(state.fontStyle, false);
      state.bnArtist = elBnArtistInput.value;
      scheduleRender(false);
    });
    elBnCatInput.addEventListener('input', () => {
      ensureFontReady('mono', false);
      state.bnCat = elBnCatInput.value;
      schedulePersistLast();
      scheduleRender(false);
    });

    // =========================================================
    // 畫布手勢系統：對焦點擊鎖焦 / 拖曳微調裁切焦點 / 置中 / 按住原圖
    // =========================================================
    setupCanvasGestures();

    elRecenterCropBtn.addEventListener('click', () => {
      haptic(6);
      if (state.frame === 'poster' && state.posterDragMode === 'text') {
        state.posterX = null;
        state.posterY = null;
        updateStageHintAndRecenter();
        scheduleRender(false);
        showToast('已恢復自動留白定位');
        return;
      }
      if (state.frame === 'collage') {
        const sl = state.slots[state.activeCollageSlot];
        if (sl) { sl.fx = 0.5; sl.fy = 0.5; }
      } else {
        state.mainFx = 0.5;
        state.mainFy = 0.5;
      }
      updateStageHintAndRecenter();
      scheduleRender(false);
      showToast('構圖焦點已置中');
    });

    const startHoldCompare = (e) => {
      if (!state.slots[0]) return;
      e.preventDefault();
      e.stopPropagation();
      state.comparing = true;
      elCompareBadge.classList.remove('hidden');
      elAutoHudGroup.classList.add('hidden');
      renderPreview(false);
    };
    const endHoldCompare = () => {
      if (!state.comparing) return;
      state.comparing = false;
      elCompareBadge.classList.add('hidden');
      updateAutoSceneBadge();
      renderPreview(false);
    };
    elHoldCompareBtn.addEventListener('pointerdown', startHoldCompare);
    window.addEventListener('pointerup', endHoldCompare);
    window.addEventListener('pointercancel', endHoldCompare);

    // 配方與震動抽屜
    const openPresetSheet = () => {
      haptic(6);
      renderPresetList();
      elPresetSheet.classList.remove('hidden');
      elPresetSheet.setAttribute('aria-hidden', 'false');
    };
    function closePresetSheet() {
      elPresetSheet.classList.add('hidden');
      elPresetSheet.setAttribute('aria-hidden', 'true');
    }
    elPresetSheetBtn.addEventListener('click', openPresetSheet);
    elPresetBackdrop.addEventListener('click', closePresetSheet);
    elPresetCloseBtn.addEventListener('click', closePresetSheet);

    elHapticsToggle.addEventListener('change', () => {
      state.haptics = elHapticsToggle.checked;
      localStorage.setItem(LS_HAPTICS, state.haptics ? '1' : '0');
      if (state.haptics) haptic(10);
    });

    // 拍攝小抄
    const openTips = () => {
      haptic(6);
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
        haptic(5);
        document.querySelectorAll('.scene-tab').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderSceneTips(btn.dataset.scene);
      });
    });

    // 出片抽屜
    const closeExportSheet = () => {
      elExportSheet.classList.add('hidden');
      elExportSheet.setAttribute('aria-hidden', 'true');
    };
    elExportBackdrop.addEventListener('click', closeExportSheet);
    elExportCloseBtn.addEventListener('click', closeExportSheet);

    elDirectDownloadBtn.addEventListener('click', () => {
      if (!pendingExport) return;
      if (pendingExport.multiItems && pendingExport.multiItems.length) {
        pendingExport.multiItems.forEach((it, idx) => setTimeout(() => triggerBlobDownload(it.blob, it.fileName), idx * 320));
      } else {
        triggerBlobDownload(pendingExport.blob, pendingExport.fileName);
      }
      closeExportSheet();
      showToast('已下載至相簿／下載資料夾');
    });

    elNativeShareBtn.addEventListener('click', async () => {
      if (!pendingExport) return;
      try {
        const files = (pendingExport.multiItems && pendingExport.multiItems.length)
          ? pendingExport.multiItems.map((it) => new File([it.blob], it.fileName, { type: 'image/jpeg' }))
          : [new File([pendingExport.blob], pendingExport.fileName, { type: 'image/jpeg' })];
        if (navigator.share && (!navigator.canShare || navigator.canShare({ files }))) {
          await navigator.share({
            files,
            title: '旅拍輕暗房沖印成品'
          });
          closeExportSheet();
        } else {
          if (pendingExport.multiItems && pendingExport.multiItems.length) {
            pendingExport.multiItems.forEach((it, idx) => setTimeout(() => triggerBlobDownload(it.blob, it.fileName), idx * 320));
          } else {
            triggerBlobDownload(pendingExport.blob, pendingExport.fileName);
          }
          closeExportSheet();
        }
      } catch (err) {
        if (err && err.name !== 'AbortError') {
          if (pendingExport.multiItems && pendingExport.multiItems.length) {
            pendingExport.multiItems.forEach((it, idx) => setTimeout(() => triggerBlobDownload(it.blob, it.fileName), idx * 320));
          } else {
            triggerBlobDownload(pendingExport.blob, pendingExport.fileName);
          }
          closeExportSheet();
        }
      }
    });

    // 135 穿孔底片、萊卡 EXIF 框與 IG 3:4 安全線事件綁定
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

    elExportBtn.addEventListener('click', exportHighRes);
  }

  function updatePosterGuidesOverlay(forceShow) {
    if (!elPosterGuides) return;
    const shouldShow = state.slots[0] && state.frame === 'poster' && !state.comparing &&
      (forceShow || (state.posterDragging && state.posterGuides));
    if (!shouldShow) {
      elPosterGuides.classList.remove('is-visible');
      elPosterGuides.classList.add('hidden');
      if (elPgSnapPill) elPgSnapPill.classList.add('hidden');
      return;
    }

    const pr = lastLayoutMeta.photoRect;
    const cw = Math.max(1, lastLayoutMeta.canvasW);
    const ch = Math.max(1, lastLayoutMeta.canvasH);

    // 精準覆蓋於相片區域（排除白邊），確保中線與三分線完全對準照片構圖
    elPosterGuides.style.left = `${(pr.x / cw) * 100}%`;
    elPosterGuides.style.top = `${(pr.y / ch) * 100}%`;
    elPosterGuides.style.width = `${(pr.w / cw) * 100}%`;
    elPosterGuides.style.height = `${(pr.h / ch) * 100}%`;

    const tr = lastLayoutMeta.posterTextRect;
    if (elPgTextBox && tr && pr.w > 0 && pr.h > 0) {
      const padPx = Math.max(4, Math.min(pr.w, pr.h) * 0.012);
      const bx = clamp((tr.x - padPx - pr.x) / pr.w, 0, 1) * 100;
      const by = clamp((tr.y - padPx - pr.y) / pr.h, 0, 1) * 100;
      const bw = clamp((tr.w + padPx * 2) / pr.w, 0.02, 1) * 100;
      const bh = clamp((tr.h + padPx * 2) / pr.h, 0.02, 1) * 100;
      elPgTextBox.style.left = `${bx}%`;
      elPgTextBox.style.top = `${by}%`;
      elPgTextBox.style.width = `${bw}%`;
      elPgTextBox.style.height = `${bh}%`;
      elPgTextBox.classList.remove('hidden');
    } else if (elPgTextBox) {
      elPgTextBox.classList.add('hidden');
    }

    const sx = state.posterSnapState.x;
    const sy = state.posterSnapState.y;
    if (elPgLineVCenter) elPgLineVCenter.classList.toggle('is-snapped', sx === 'center');
    if (elPgLineVT1) elPgLineVT1.classList.toggle('is-snapped', sx === 't1');
    if (elPgLineVT2) elPgLineVT2.classList.toggle('is-snapped', sx === 't2');
    if (elPgLineHCenter) elPgLineHCenter.classList.toggle('is-snapped', sy === 'center');
    if (elPgLineHT1) elPgLineHT1.classList.toggle('is-snapped', sy === 't1');
    if (elPgLineHT2) elPgLineHT2.classList.toggle('is-snapped', sy === 't2');

    if (elPgSnapPill) {
      let label = '';
      if (sx === 'center' && sy === 'center') label = '正中鎖定';
      else if (sx === 'center') label = '垂直中線對齊';
      else if (sy === 'center') label = '水平中線對齊';
      else if (sx === 't1' || sx === 't2') label = '三分垂直線對齊';
      else if (sy === 't1' || sy === 't2') label = '三分水平線對齊';

      if (label) {
        elPgSnapPill.textContent = label;
        elPgSnapPill.classList.remove('hidden');
      } else {
        elPgSnapPill.classList.add('hidden');
      }
    }

    elPosterGuides.classList.remove('hidden');
    elPosterGuides.classList.add('is-visible');
  }

  function applyPosterSnap(rawX, rawY) {
    let x = clamp(rawX, 0.04, 0.96);
    let y = clamp(rawY, 0.04, 0.96);
    let snapX = '';
    let snapY = '';

    if (state.posterGuides) {
      const threshCenter = 0.028;
      const threshThird = 0.020;

      if (Math.abs(x - 0.5) <= threshCenter) { x = 0.5; snapX = 'center'; }
      else if (Math.abs(x - 1 / 3) <= threshThird) { x = 1 / 3; snapX = 't1'; }
      else if (Math.abs(x - 2 / 3) <= threshThird) { x = 2 / 3; snapX = 't2'; }

      if (Math.abs(y - 0.5) <= threshCenter) { y = 0.5; snapY = 'center'; }
      else if (Math.abs(y - 1 / 3) <= threshThird) { y = 1 / 3; snapY = 't1'; }
      else if (Math.abs(y - 2 / 3) <= threshThird) { y = 2 / 3; snapY = 't2'; }
    }

    // 剛進入磁吸對齊點時給予極輕微震動回饋
    if ((snapX && snapX !== state.posterSnapState.x) || (snapY && snapY !== state.posterSnapState.y)) {
      haptic(5);
    }
    state.posterSnapState = { x: snapX, y: snapY };
    return { x, y };
  }

  function setupCanvasGestures() {
    let dragging = false;
    let mode = 'none'; // 'focus' | 'poster-pos' | 'pan-main' | 'pan-collage'
    let startX = 0, startY = 0;
    let initFx = 0.5, initFy = 0.5;
    let posterGrabOffX = 0, posterGrabOffY = 0;
    let activeRect = null;

    // 防護 Android Edge／iOS Safari 單指拖曳畫布時搶走捲動
    elCanvas.addEventListener('touchstart', (e) => {
      if (state.slots[0] && e.touches.length === 1) e.preventDefault();
    }, { passive: false });
    elCanvas.addEventListener('touchmove', (e) => {
      if (dragging && e.touches.length === 1) e.preventDefault();
    }, { passive: false });

    function clientToCanvasCoords(clientX, clientY) {
      const rect = elCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return { cx: 0, cy: 0, rect };
      const cx = ((clientX - rect.left) / rect.width) * lastLayoutMeta.canvasW;
      const cy = ((clientY - rect.top) / rect.height) * lastLayoutMeta.canvasH;
      return { cx, cy, rect };
    }

    function applyFocusFromClient(clientX, clientY, isDraft) {
      const { cx, cy } = clientToCanvasCoords(clientX, clientY);
      const pr = lastLayoutMeta.photoRect;
      if (!pr || pr.w <= 0 || pr.h <= 0) return;
      state.focusX = clamp((cx - pr.x) / pr.w, 0.04, 0.96);
      state.focusY = clamp((cy - pr.y) / pr.h, 0.04, 0.96);
      updateFocusOverlayVisual();
      scheduleRender(isDraft);
    }

    elCanvas.addEventListener('pointerdown', (e) => {
      if (!state.slots[0]) return;
      e.preventDefault();
      try { elCanvas.setPointerCapture && elCanvas.setPointerCapture(e.pointerId); } catch (_) {}
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;

      // 1. 若目前在「對焦」分頁且有開啟景深模式 -> 點擊／拖曳直接設對焦點
      if (state.activePanel === 'focus' && state.focusMode !== 'off') {
        mode = 'focus';
        haptic(10);
        applyFocusFromClient(e.clientX, e.clientY, true);
        return;
      }

      // 2. 若在拼貼模式 -> 判斷點到哪一格並自動選中、拖曳平移該格焦點
      if (state.frame === 'collage' && lastLayoutMeta.collageRects.length > 0) {
        const { cx, cy } = clientToCanvasCoords(e.clientX, e.clientY);
        const hitIdx = lastLayoutMeta.collageRects.findIndex(
          (r) => cx >= r.x && cx <= r.x + r.w && cy >= r.y && cy <= r.y + r.h
        );
        if (hitIdx >= 0) {
          state.activeCollageSlot = hitIdx;
          renderCollageSlotButtons();
          if (!state.slots[hitIdx]) {
            state.slots[hitIdx] = {
              source: state.slots[0].source,
              preview: state.slots[0].preview,
              scrub: state.slots[0].scrub,
              fx: lastLayoutMeta.collageRects[hitIdx].fx,
              fy: lastLayoutMeta.collageRects[hitIdx].fy,
              isClone: true
            };
          }
          mode = 'pan-collage';
          initFx = state.slots[hitIdx].fx;
          initFy = state.slots[hitIdx].fy;
          activeRect = elCanvas.getBoundingClientRect();
          return;
        }
      }

      // 2.5 海報留白「拖文字」模式 -> 觸碰文字框無跳動相對拖曳，觸碰空白處平滑落點＋輔助線磁吸
      if (state.frame === 'poster' && state.posterDragMode === 'text') {
        const { cx, cy } = clientToCanvasCoords(e.clientX, e.clientY);
        const pr = lastLayoutMeta.photoRect;
        if (pr && pr.w > 0 && pr.h > 0) {
          mode = 'poster-pos';
          state.posterDragging = true;
          state.posterSnapState = { x: '', y: '' };

          const touchNx = (cx - pr.x) / pr.w;
          const touchNy = (cy - pr.y) / pr.h;
          const tr = lastLayoutMeta.posterTextRect;
          const padHit = Math.max(24, Math.min(pr.w, pr.h) * 0.06);

          if (tr &&
              cx >= tr.x - padHit && cx <= tr.x + tr.w + padHit &&
              cy >= tr.y - padHit && cy <= tr.y + tr.h + padHit) {
            // 抓在文字框內：保留相對位移，手指按下去字完全不亂跳！
            const curAx = state.posterX !== null ? state.posterX : tr.anchorX;
            const curAy = state.posterY !== null ? state.posterY : tr.anchorY;
            posterGrabOffX = curAx - touchNx;
            posterGrabOffY = curAy - touchNy;
            state.posterX = clamp(curAx, 0.04, 0.96);
            state.posterY = clamp(curAy, 0.04, 0.96);
          } else {
            // 點在遠處空白：直接將文字中心移到指尖並接著平滑拖動
            posterGrabOffX = 0;
            posterGrabOffY = 0;
            const snapped = applyPosterSnap(touchNx, touchNy);
            state.posterX = snapped.x;
            state.posterY = snapped.y;
          }

          haptic(6);
          updateStageHintAndRecenter();
          renderPreview(false);
          updatePosterGuidesOverlay(false);
          return;
        }
      }

      // 3. 一般可裁切模式（黑膠封面、Blue Note、橫式登機證／電影票、或非原圖裁切）-> 拖曳平移主圖焦點
      if (isMainPannable()) {
        mode = 'pan-main';
        initFx = state.mainFx;
        initFy = state.mainFy;
        activeRect = elCanvas.getBoundingClientRect();
      } else {
        mode = 'none';
      }
    });

    elCanvas.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      if (mode === 'focus') {
        applyFocusFromClient(e.clientX, e.clientY, true);
        return;
      }
      if (mode === 'poster-pos') {
        const { cx, cy } = clientToCanvasCoords(e.clientX, e.clientY);
        const pr = lastLayoutMeta.photoRect;
        if (pr && pr.w > 0 && pr.h > 0) {
          const rawNx = (cx - pr.x) / pr.w + posterGrabOffX;
          const rawNy = (cy - pr.y) / pr.h + posterGrabOffY;
          const snapped = applyPosterSnap(rawNx, rawNy);
          state.posterX = snapped.x;
          state.posterY = snapped.y;
          updateStageHintAndRecenter();
          scheduleRender(false);
        }
        return;
      }
      if (mode === 'pan-main' && activeRect) {
        const dx = (e.clientX - startX) / Math.max(120, activeRect.width);
        const dy = (e.clientY - startY) / Math.max(120, activeRect.height);
        state.mainFx = clamp(initFx - dx * 1.15, 0, 1);
        state.mainFy = clamp(initFy - dy * 1.15, 0, 1);
        updateStageHintAndRecenter();
        scheduleRender(state.crop !== 'orig');
        return;
      }
      if (mode === 'pan-collage' && activeRect) {
        const sl = state.slots[state.activeCollageSlot];
        if (!sl) return;
        const dx = (e.clientX - startX) / Math.max(100, activeRect.width * 0.5);
        const dy = (e.clientY - startY) / Math.max(100, activeRect.height * 0.5);
        sl.fx = clamp(initFx - dx * 0.9, 0, 1);
        sl.fy = clamp(initFy - dy * 0.9, 0, 1);
        updateStageHintAndRecenter();
        scheduleRender(false);
      }
    });

    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      try { e && elCanvas.releasePointerCapture && elCanvas.releasePointerCapture(e.pointerId); } catch (_) {}
      if (mode === 'poster-pos') {
        state.posterDragging = false;
        state.posterSnapState = { x: '', y: '' };
        updatePosterGuidesOverlay(false);
      }
      if (mode === 'focus' || (mode === 'pan-main' && state.crop !== 'orig')) {
        scheduleRender(false);
      }
      mode = 'none';
    };
    elCanvas.addEventListener('pointerup', endDrag);
    elCanvas.addEventListener('pointercancel', endDrag);
  }

  function isMainPannable() {
    if (state.frame === 'collage') return true;
    if (state.frame === 'album') return true;
    if (state.frame === 'ticket' && state.ticketDir === 'horiz') return true;
    if (state.frame === 'cinema' && state.cinemaDir === 'horiz') return true;
    if (state.frame === 'bluenote') return true;
    if (state.crop !== 'orig') return true;
    return false;
  }

  function updateStageHintAndRecenter() {
    if (!state.slots[0]) return;
    if (state.activePanel === 'focus' && state.focusMode !== 'off') {
      elStageHint.textContent = '點擊或拖曳照片設定光學對焦點';
      elRecenterCropBtn.classList.add('hidden');
      return;
    }
    if (state.frame === 'poster') {
      if (state.posterDragMode === 'text') {
        elStageHint.textContent = state.posterGuides
          ? '單指拖曳海報文字（中線與三分線自動磁吸對齊）'
          : '單指自由拖曳海報文字至任意位置';
        elRecenterCropBtn.classList.toggle('hidden', state.posterX === null);
      } else {
        elStageHint.textContent = state.crop !== 'orig'
          ? '拖曳照片微調裁切構圖（可切回「拖文字」移字）'
          : '原圖比例無須移動照片（切「裁切水平」或切回「拖文字」）';
        const offCenter = Math.abs(state.mainFx - 0.5) > 0.02 || Math.abs(state.mainFy - 0.5) > 0.02;
        elRecenterCropBtn.classList.toggle('hidden', !(state.crop !== 'orig' && offCenter));
      }
      return;
    }
    if (state.frame === 'collage') {
      elStageHint.textContent = `拖曳任一格微調構圖（目前選中 格0${state.activeCollageSlot + 1}）`;
      const sl = state.slots[state.activeCollageSlot];
      const offCenter = sl && (Math.abs(sl.fx - 0.5) > 0.02 || Math.abs(sl.fy - 0.5) > 0.02);
      elRecenterCropBtn.classList.toggle('hidden', !offCenter);
      return;
    }
    if (isMainPannable()) {
      elStageHint.textContent = '手指拖曳照片可微調裁切位置';
      const offCenter = Math.abs(state.mainFx - 0.5) > 0.02 || Math.abs(state.mainFy - 0.5) > 0.02;
      elRecenterCropBtn.classList.toggle('hidden', !offCenter);
    } else {
      elStageHint.textContent = '長按右上角「按住看原圖」可隨時對照';
      elRecenterCropBtn.classList.add('hidden');
    }
  }

  function syncFocusControlsVisibility() {
    const isOff = state.focusMode === 'off';
    elFocusOffHint.classList.toggle('hidden', !isOff);
    elFocusControlsArea.classList.toggle('hidden', isOff);
    elFocusAngleRow.classList.toggle('hidden', state.focusMode !== 'tilt');
    elFocusCoordReadout.textContent = `AF LOCK · X ${Math.round(state.focusX * 100)}% / Y ${Math.round(state.focusY * 100)}%`;
  }

  function updateFocusOverlayVisual() {
    elFocusCoordReadout.textContent = `AF LOCK · X ${Math.round(state.focusX * 100)}% / Y ${Math.round(state.focusY * 100)}%`;
    const show = state.slots[0] && state.activePanel === 'focus' && state.focusMode !== 'off' && !state.comparing;
    if (!show) {
      elFocusReticle.classList.add('hidden');
      elTiltGuide.classList.add('hidden');
      return;
    }
    const pr = lastLayoutMeta.photoRect;
    const pctX = ((pr.x + pr.w * state.focusX) / Math.max(1, lastLayoutMeta.canvasW)) * 100;
    const pctY = ((pr.y + pr.h * state.focusY) / Math.max(1, lastLayoutMeta.canvasH)) * 100;

    elFocusReticle.style.left = `${pctX}%`;
    elFocusReticle.style.top = `${pctY}%`;
    elFocusReticle.classList.remove('hidden');

    if (state.focusMode === 'tilt') {
      elTiltGuide.style.left = `${pctX}%`;
      elTiltGuide.style.top = `${pctY}%`;
      elTiltGuide.style.transform = `translate(-50%, -50%) rotate(${state.focusAngle}deg)`;
      elTiltGuide.classList.remove('hidden');
    } else {
      elTiltGuide.classList.add('hidden');
    }
  }

  // 2026 IG 3:4 首頁安全線與 2/3 格輪播預覽切線（僅預覽疊加，不印進成品）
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
        ln.style.left = `${(i / slides) * 100}%`;
        ov.appendChild(ln);
      }
      const badge = document.createElement('div');
      badge.className = 'ig-safe-badge';
      badge.textContent = `無縫 ${slides} 格輪播預覽（出片自動切 ${slides} 張）`;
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
    if (frameId !== 'none') ensureFontReady(state.fontStyle, false);
    if (frameId === 'ticket' || frameId === 'cinema' || frameId === 'bluenote' || frameId === 'sprocket' || frameId === 'exif') ensureFontReady('mono', false);
    if (frameId === 'postcard') setHandPadOrientation(state.pcDir);
    if (frameId !== 'poster' && elPosterGuides) {
      elPosterGuides.classList.remove('is-visible');
      elPosterGuides.classList.add('hidden');
    }
    syncFrameControlVisibility();
    renderCollageSlotButtons();
    updateStageHintAndRecenter();
    schedulePersistLast();
    scheduleRender(false);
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
    elOptPostcardRow.classList.toggle('hidden', f !== 'postcard');
    elOptCollageRow.classList.toggle('hidden', f !== 'collage');
    elOptTicketRow.classList.toggle('hidden', f !== 'ticket');
    elOptCinemaRow.classList.toggle('hidden', f !== 'cinema');
    elOptPosterRow.classList.toggle('hidden', f !== 'poster');
    elOptBlueNoteRow.classList.toggle('hidden', f !== 'bluenote');
    if (elOptSprocketRow) elOptSprocketRow.classList.toggle('hidden', f !== 'sprocket');
    if (elOptExifRow) elOptExifRow.classList.toggle('hidden', f !== 'exif');
    elOptSimpleHint.classList.toggle('hidden', f !== 'film35');

    const noTextFields = (f === 'none' || f === 'film35');
    elTextDisabledHint.classList.toggle('hidden', !noTextFields);
    elFieldsPaper.classList.toggle('hidden', f !== 'paper');
    elFieldsAlbum.classList.toggle('hidden', f !== 'album');
    elFieldsLyric.classList.toggle('hidden', f !== 'lyric');
    elFieldsPostcard.classList.toggle('hidden', f !== 'postcard');
    elFieldsCollage.classList.toggle('hidden', f !== 'collage');
    elFieldsTicket.classList.toggle('hidden', f !== 'ticket');
    elFieldsCinema.classList.toggle('hidden', f !== 'cinema');
    elFieldsPoster.classList.toggle('hidden', f !== 'poster');
    elFieldsBlueNote.classList.toggle('hidden', f !== 'bluenote');
    if (elFieldsSprocket) elFieldsSprocket.classList.toggle('hidden', f !== 'sprocket');
    if (elFieldsExif) elFieldsExif.classList.toggle('hidden', f !== 'exif');

    const hasExtras = state.slots.slice(1).some((s) => s && !s.isClone);
    elClearCollageBtn.classList.toggle('hidden', !hasExtras);
  }

  function renderCollageSlotButtons() {
    const count = getCollageSlotCount();
    if (state.activeCollageSlot >= count) state.activeCollageSlot = 0;
    elCollageSlotBtns.innerHTML = '';
    for (let i = 0; i < count; i++) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'slot-pill' + (i === state.activeCollageSlot ? ' active' : '');
      const hasCustom = state.slots[i] && !state.slots[i].isClone;
      b.textContent = `格0${i + 1}${hasCustom ? '•' : ''}`;
      b.addEventListener('click', () => {
        haptic(5);
        state.activeCollageSlot = i;
        renderCollageSlotButtons();
        updateStageHintAndRecenter();
      });
      elCollageSlotBtns.appendChild(b);
    }
    const hasExtras = state.slots.slice(1).some((s) => s && !s.isClone);
    elClearCollageBtn.classList.toggle('hidden', !hasExtras);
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
      let tagHtml = film.isNatural ? '<span class="fc-tag nat">RAW</span>' : '<span class="fc-tag">FILM</span>';
      if (film.category === 'artist') tagHtml = '<span class="fc-tag art">ART</span>';
      else if (film.category === 'regional') tagHtml = '<span class="fc-tag loc">LOC</span>';
      else if (film.category === 'night') tagHtml = '<span class="fc-tag ngt">NIGHT</span>';
      else if (film.category === 'fuji') tagHtml = '<span class="fc-tag fuji">FUJI</span>';
      else if (film.category === 'food') tagHtml = '<span class="fc-tag food">FOOD</span>';
      else if (film.category === 'fx') tagHtml = '<span class="fc-tag fx">FX</span>';
      else if (film.category === 'riso') tagHtml = '<span class="fc-tag riso">RISO</span>';
      else if (film.category === 'korean') tagHtml = '<span class="fc-tag kr">KR</span>';
      else if (film.category === 'ig2026') tagHtml = '<span class="fc-tag ig26">IG26</span>';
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
    haptic(8);
    state.filmId = filmId;
    const film = getActiveFilm();
    document.querySelectorAll('.film-chip').forEach((chip) => {
      const isMatch = chip.dataset.filmId === filmId;
      chip.classList.toggle('active', isMatch);
      if (isMatch) {
        chip.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });
    const nd = film.nightDefaults || { nightLift: 0, highlightRoll: 0, chromaDenoise: 0, sodiumFix: 0 };
    applyAdjustValues({
      grain: film.defaultGrain,
      nightLift: nd.nightLift,
      highlightRoll: nd.highlightRoll,
      chromaDenoise: nd.chromaDenoise,
      sodiumFix: nd.sodiumFix
    });
    state.nightRescueActive = false;
    elNightRescueBtn.classList.remove('active');
    updateFilmHeaderAndTips();
    schedulePersistLast();
    scheduleRender(false);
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
    } else if (film.category === 'night') {
      elTipsKicker.textContent = 'NIGHT RESCUE / 夜景強化小抄';
      elTipsFilmHeading.textContent = '這捲夜景底片怎麼拍最穩';
    } else if (film.category === 'fuji') {
      elTipsKicker.textContent = 'FUJI SIMULATION / 軟片模擬小抄';
      elTipsFilmHeading.textContent = '這捲富士效果怎麼拍最對味';
    } else if (film.category === 'food') {
      elTipsKicker.textContent = 'FOOD FILM / 餐桌美食小抄';
      elTipsFilmHeading.textContent = '這捲食物底片怎麼拍最開胃';
    } else if (film.category === 'fx') {
      elTipsKicker.textContent = 'OPTICAL FX / 漏光與過曝小抄';
      elTipsFilmHeading.textContent = '這捲光效底片怎麼拍最自然';
    } else if (film.category === 'riso') {
      elTipsKicker.textContent = 'RISOGRAPH / 孔版雙色疊印小抄';
      elTipsFilmHeading.textContent = '這組雙色孔版怎麼拍最出片';
    } else if (film.category === 'ig2026') {
      elTipsKicker.textContent = 'IG 2026 TREND / 2026 IG 主流濾鏡小抄';
      elTipsFilmHeading.textContent = '這捲 2026 IG 濾鏡怎麼拍最出片';
    } else if (film.category === 'korean') {
      elTipsKicker.textContent = 'KOREAN FILM / 韓系奶霜小抄';
      elTipsFilmHeading.textContent = '這捲韓系通透底片怎麼拍最對味';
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
  // 圖片解碼、單格抽換與互換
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

  function makeSlotEntry(imgObj, isMain, exifHour) {
    return {
      source: imgObj,
      preview: createResizedCanvas(imgObj, isMain ? 1080 : 720),
      scrub: createResizedCanvas(imgObj, isMain ? 320 : 240),
      fx: 0.5,
      fy: 0.5,
      exifHour: exifHour !== undefined ? exifHour : null,
      autoAnalysis: null,
      isClone: false
    };
  }

  function clearExtraSlots() {
    for (let i = 1; i < 4; i++) {
      const item = state.slots[i];
      if (item && !item.isClone && item.source && item.source.close) {
        try { item.source.close(); } catch (_) {}
      }
      state.slots[i] = null;
    }
    state.photoVersion++;
  }

  async function loadPhotoFile(file) {
    try {
      const exifMeta = await extractExifMeta(file);
      state.dateText = exifMeta.dateText;
      elDateStampInput.value = exifMeta.dateText;

      const imgObj = await decodeImageFile(file);
      const oldMain = state.slots[0];
      if (oldMain && !oldMain.isClone && oldMain.source && oldMain.source.close) {
        try { oldMain.source.close(); } catch (_) {}
      }
      state.slots[0] = makeSlotEntry(imgObj, true, exifMeta.exifHour);
      opticalPassCache.key = '';
      opticalPassCache.pixels = null;
      // 清除舊的 clone 副格（保留使用者自己裝的副圖）
      for (let i = 1; i < 4; i++) {
        if (state.slots[i] && state.slots[i].isClone) state.slots[i] = null;
      }

      state.mainFx = 0.5;
      state.mainFy = 0.5;
      state.posterX = null;
      state.posterY = null;
      state.posterAutoCache = null;
      state.photoVersion++;
      state.autoValues = null;
      state.nightRescueActive = false;
      elNightRescueBtn.classList.remove('active');

      state.autoSceneOverride = 'auto';
      // 若已開啟自動模式，裝入新相片立即以新照片獨立分析場景（不殘留舊照片參數）
      let loadToast = '底片已裝妥';
      if (state.autoActive) {
        const analysis = ensureSlotAutoAnalysis(state.slots[0]);
        loadToast = formatAutoSceneToast(analysis);
      }
      elAutoBtn.classList.toggle('active', !!state.autoActive);
      updateAutoSceneBadge();

      elEmptyState.classList.add('hidden');
      elCanvasWrap.classList.remove('hidden');
      elExportBtn.disabled = false;

      renderCollageSlotButtons();
      updateStageHintAndRecenter();
      renderPreview(false);
      showToast(loadToast);
    } catch (err) {
      console.error(err);
      showToast('讀取相片失敗，請換一張再試');
    }
  }

  async function loadExtraCollageFiles(files) {
    try {
      const slice = files.slice(0, state.slots[0] ? 3 : 4);
      if (state.slots[0]) clearExtraSlots();
      let startSlot = state.slots[0] ? 1 : 0;
      for (let i = 0; i < slice.length && startSlot + i < 4; i++) {
        const meta = await extractExifMeta(slice[i]);
        const imgObj = await decodeImageFile(slice[i]);
        state.slots[startSlot + i] = makeSlotEntry(imgObj, startSlot + i === 0, meta.exifHour);
      }
      state.photoVersion++;
      if (state.slots[0]) {
        elEmptyState.classList.add('hidden');
        elCanvasWrap.classList.remove('hidden');
        elExportBtn.disabled = false;
      }
      renderCollageSlotButtons();
      updateStageHintAndRecenter();
      renderPreview(false);
      showToast(`已載入 ${slice.length} 張拼貼照片`);
    } catch (err) {
      console.error(err);
      showToast('讀取拼貼照失敗');
    }
  }

  async function replaceSingleSlotFile(slotIdx, file) {
    try {
      const meta = await extractExifMeta(file);
      const imgObj = await decodeImageFile(file);
      const old = state.slots[slotIdx];
      if (old && !old.isClone && old.source && old.source.close) {
        try { old.source.close(); } catch (_) {}
      }
      state.slots[slotIdx] = makeSlotEntry(imgObj, slotIdx === 0, meta.exifHour);
      if (slotIdx === 0) {
        state.autoValues = null;
        if (state.autoActive) ensureSlotAutoAnalysis(state.slots[0]);
        updateAutoSceneBadge();
      }
      state.photoVersion++;
      renderCollageSlotButtons();
      renderPreview(false);
      showToast(`已更換 格0${slotIdx + 1} 相片`);
    } catch (err) {
      console.error(err);
      showToast('換圖失敗，請再試一次');
    }
  }

  function swapActiveCollageSlot() {
    const count = getCollageSlotCount();
    const cur = state.activeCollageSlot;
    const nxt = (cur + 1) % count;

    // 確保兩格都有實體參考再對調
    [cur, nxt].forEach((idx) => {
      if (!state.slots[idx] && state.slots[0]) {
        state.slots[idx] = {
          source: state.slots[0].source,
          preview: state.slots[0].preview,
          scrub: state.slots[0].scrub,
          fx: 0.5,
          fy: 0.5,
          isClone: true
        };
      }
    });

    const tmp = state.slots[cur];
    state.slots[cur] = state.slots[nxt];
    state.slots[nxt] = tmp;
    state.activeCollageSlot = nxt;
    state.photoVersion++;
    haptic(8);
    renderCollageSlotButtons();
    updateStageHintAndRecenter();
    renderPreview(false);
    showToast(`格0${cur + 1} 與 格0${nxt + 1} 已互換`);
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
  // v5.0 智慧場景一鍵校正核心引擎
  // 線性 LUT ＋ CAT16 不完全色適應 ＋ 顯著灰像素/加權灰邊緣 ＋ Softmax 七大場景
  // ＋ Fast WGIF 保邊局部對比 ＋ 零偏移混合 SDR-PBR ＋ OKLCH 護膚自然飽和度
  // =========================================================
  const SRGB_TO_LIN_LUT = new Float32Array(256);
  for (let i = 0; i < 256; i++) {
    const s = i / 255;
    SRGB_TO_LIN_LUT[i] = s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  }

  const LIN_TO_SRGB_LUT = new Uint8Array(4096);
  for (let i = 0; i < 4096; i++) {
    const l = i / 4095;
    const s = l <= 0.0031308 ? 12.92 * l : 1.055 * Math.pow(l, 1 / 2.4) - 0.055;
    LIN_TO_SRGB_LUT[i] = clamp(Math.round(s * 255), 0, 255);
  }

  function linToSrgb8(v) {
    if (v <= 0) return 0;
    if (v >= 1) return 255;
    return LIN_TO_SRGB_LUT[(v * 4095 + 0.5) | 0];
  }

  // 預乘融合之線性 sRGB <-> CAT16 LMS 3x3 矩陣（精度 < 1e-6）
  const M_SRGB_TO_CAT16 = [
    0.302793, 0.602330, 0.070430,
    0.153808, 0.777315, 0.085346,
    0.027981, 0.147870, 0.908918
  ];
  const M_CAT16_TO_SRGB = [
    5.446162, -4.215165, -0.026213,
    -1.078494, 2.144599, -0.117805,
    0.007798, -0.219137, 1.120181
  ];
  const D65_LMS = [0.975553, 1.016469, 1.084769];

  // 計算單一 3x3 CAT16 不完全色適應矩陣（每張圖只算一次，純黑嚴格保持 0）
  function buildCat16AdaptMatrix(illuminant, D) {
    const eR = clamp(illuminant[0], 0.55, 1.75);
    const eG = clamp(illuminant[1], 0.55, 1.75);
    const eB = clamp(illuminant[2], 0.55, 1.75);

    const lmsSrc0 = M_SRGB_TO_CAT16[0] * eR + M_SRGB_TO_CAT16[1] * eG + M_SRGB_TO_CAT16[2] * eB;
    const lmsSrc1 = M_SRGB_TO_CAT16[3] * eR + M_SRGB_TO_CAT16[4] * eG + M_SRGB_TO_CAT16[5] * eB;
    const lmsSrc2 = M_SRGB_TO_CAT16[6] * eR + M_SRGB_TO_CAT16[7] * eG + M_SRGB_TO_CAT16[8] * eB;

    const ySrc = 0.2126729 * eR + 0.7151522 * eG + 0.0721750 * eB;
    const dClamped = clamp(D, 0, 0.95);
    const g0 = dClamped * (ySrc * D65_LMS[0] / Math.max(1e-5, lmsSrc0)) + (1 - dClamped);
    const g1 = dClamped * (ySrc * D65_LMS[1] / Math.max(1e-5, lmsSrc1)) + (1 - dClamped);
    const g2 = dClamped * (ySrc * D65_LMS[2] / Math.max(1e-5, lmsSrc2)) + (1 - dClamped);

    // M_adapt = M_inv * diag(g0, g1, g2) * M_fwd
    const out = new Float32Array(9);
    for (let r = 0; r < 3; r++) {
      const i0 = M_CAT16_TO_SRGB[r * 3] * g0;
      const i1 = M_CAT16_TO_SRGB[r * 3 + 1] * g1;
      const i2 = M_CAT16_TO_SRGB[r * 3 + 2] * g2;
      for (let c = 0; c < 3; c++) {
        out[r * 3 + c] =
          i0 * M_SRGB_TO_CAT16[c] +
          i1 * M_SRGB_TO_CAT16[3 + c] +
          i2 * M_SRGB_TO_CAT16[6 + c];
      }
    }
    return out;
  }

  // 線性 sRGB <-> OKLab（Björn Ottosson 2020）
  function linRgbToOklab(r, g, b, out) {
    const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
    const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
    const s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;
    const l_ = Math.cbrt(l > 0 ? l : 0);
    const m_ = Math.cbrt(m > 0 ? m : 0);
    const s_ = Math.cbrt(s > 0 ? s : 0);
    out[0] = 0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_;
    out[1] = 1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_;
    out[2] = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_;
  }

  // OKLab -> 線性 sRGB（帶鎖色相二分法色域柔收，杜絕斷階）
  function oklabToLinRgbGamutClip(L, a, b, out) {
    const evalLab = (ca, cb) => {
      const l_ = L + 0.3963377774 * ca + 0.2158037573 * cb;
      const m_ = L - 0.1055613458 * ca - 0.0638541728 * cb;
      const s_ = L - 0.0894841775 * ca - 1.2914855480 * cb;
      const l = l_ * l_ * l_;
      const m = m_ * m_ * m_;
      const s = s_ * s_ * s_;
      out[0] = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
      out[1] = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
      out[2] = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s;
    };
    evalLab(a, b);
    if (out[0] >= 0 && out[1] >= 0 && out[2] >= 0 && out[0] <= 1 && out[1] <= 1 && out[2] <= 1) {
      return;
    }
    let lo = 0, hi = 1;
    for (let iter = 0; iter < 5; iter++) {
      const mid = (lo + hi) * 0.5;
      evalLab(a * mid, b * mid);
      if (out[0] >= 0 && out[1] >= 0 && out[2] >= 0 && out[0] <= 1 && out[1] <= 1 && out[2] <= 1) {
        lo = mid;
      } else {
        hi = mid;
      }
    }
    evalLab(a * lo, b * lo);
    out[0] = clamp(out[0], 0, 1);
    out[1] = clamp(out[1], 0, 1);
    out[2] = clamp(out[2], 0, 1);
  }

  function smoothstep(edge0, edge1, x) {
    const t = clamp((x - edge0) / (edge1 - edge0 || 1e-5), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function angleDiffDeg(a, b) {
    let d = (a - b + 540) % 360 - 180;
    return d < -180 ? d + 360 : d;
  }

  // O(1) 可分離滑動視窗盒狀均值（無整圖浮點配置爆炸）
  function boxMeanSeparable(src, w, h, r, tmpBuf, dstBuf) {
    const tmp = tmpBuf || new Float32Array(w * h);
    const dst = dstBuf || new Float32Array(w * h);
    const rad = Math.max(1, r | 0);

    // 水平方向
    for (let y = 0; y < h; y++) {
      const row = y * w;
      let sum = 0;
      let cnt = 0;
      const initEnd = Math.min(w - 1, rad);
      for (let x = 0; x <= initEnd; x++) {
        sum += src[row + x];
        cnt++;
      }
      for (let x = 0; x < w; x++) {
        tmp[row + x] = sum / cnt;
        const addX = x + rad + 1;
        const remX = x - rad;
        if (addX < w) { sum += src[row + addX]; cnt++; }
        if (remX >= 0) { sum -= src[row + remX]; cnt--; }
      }
    }

    // 垂直方向
    for (let x = 0; x < w; x++) {
      let sum = 0;
      let cnt = 0;
      const initEnd = Math.min(h - 1, rad);
      for (let y = 0; y <= initEnd; y++) {
        sum += tmp[y * w + x];
        cnt++;
      }
      for (let y = 0; y < h; y++) {
        dst[y * w + x] = sum / cnt;
        const addY = y + rad + 1;
        const remY = y - rad;
        if (addY < h) { sum += tmp[addY * w + x]; cnt++; }
        if (remY >= 0) { sum -= tmp[remY * w + x]; cnt--; }
      }
    }
    return dst;
  }

  // 七大旅拍場景原型＋中性錨點設計表
  const SCENE_PROFILES = {
    neutral:   { tag: 'NATURAL',   zh: '標準自然', hint: '平衡光影與色階',   targetL: 126, wbD: 0.72, contrast: 1.06, baseComp: 0.10, clarity: 0.10, vibrance: 0.16, sky: 0.08, foliage: 0.05, food: 0.00, deYellow: 0.04, night: 0.00 },
    landscape: { tag: 'LANDSCAPE', zh: '晴朗風景', hint: '通透藍天與植栽',   targetL: 128, wbD: 0.78, contrast: 1.09, baseComp: 0.18, clarity: 0.16, vibrance: 0.26, sky: 0.28, foliage: 0.20, food: 0.00, deYellow: 0.06, night: 0.00 },
    overcast:  { tag: 'OVERCAST',  zh: '陰天街景', hint: '去灰濁提立體感',   targetL: 130, wbD: 0.80, contrast: 1.12, baseComp: 0.12, clarity: 0.20, vibrance: 0.22, sky: 0.00, foliage: 0.14, food: 0.00, deYellow: 0.22, night: 0.00 },
    sunset:    { tag: 'SUNSET',    zh: '夕陽黃金', hint: '保留晚霞暖光氛圍', targetL: 114, wbD: 0.22, contrast: 1.08, baseComp: 0.22, clarity: 0.12, vibrance: 0.24, sky: 0.00, foliage: 0.00, food: 0.00, deYellow: 0.00, night: 0.00 },
    night:     { tag: 'NIGHT',     zh: '夜景霓虹', hint: '鎖黑提暗與抑光',   targetL: 74,  wbD: 0.52, contrast: 1.08, baseComp: 0.26, clarity: 0.12, vibrance: 0.18, sky: 0.00, foliage: 0.00, food: 0.00, deYellow: 0.10, night: 0.85 },
    food:      { tag: 'FOOD',      zh: '餐桌美食', hint: '暖亮食慾去綠偏',   targetL: 134, wbD: 0.62, contrast: 1.06, baseComp: 0.12, clarity: 0.16, vibrance: 0.24, sky: 0.00, foliage: 0.18, food: 0.30, deYellow: 0.10, night: 0.00 },
    portrait:  { tag: 'PORTRAIT',  zh: '逆光人像', hint: '護膚提亮不假白',   targetL: 132, wbD: 0.75, contrast: 1.03, baseComp: 0.30, clarity: 0.04, vibrance: 0.14, sky: 0.00, foliage: 0.00, food: 0.00, deYellow: 0.00, night: 0.00 },
    snow:      { tag: 'SNOW',      zh: '高調雪景', hint: '潔白防灰去黃濁',   targetL: 168, wbD: 0.82, contrast: 1.06, baseComp: 0.14, clarity: 0.14, vibrance: 0.14, sky: 0.18, foliage: 0.00, food: 0.00, deYellow: 0.34, night: 0.00 }
  };

  function ensureSlotAutoAnalysis(slot) {
    if (!slot || !slot.preview) return null;
    if (!slot.autoAnalysis) {
      slot.autoAnalysis = analyzeSceneSmart(slot.preview, slot.exifHour);
    }
    return slot.autoAnalysis;
  }

  function formatAutoSceneToast(analysis) {
    if (!analysis) return '已套用智慧場景校正';
    const prof = SCENE_PROFILES[analysis.sceneKey] || SCENE_PROFILES.neutral;
    const wbTag = state.autoWbMode === 'white' ? '白優先' : '氛圍優先';
    return `智慧校正：${prof.zh}（${prof.hint}・${wbTag}）`;
  }

  function resolveEffectiveAnalysis(rawAnalysis) {
    if (!rawAnalysis) return null;
    const ov = state.autoSceneOverride;
    if (!ov || ov === 'auto' || !SCENE_PROFILES[ov]) return rawAnalysis;
    const p = SCENE_PROFILES[ov];
    const lDiff = p.targetL - rawAnalysis.meanL;
    const rawEV = clamp(lDiff / 82, -1.10, 1.15);
    const expEV = ov === 'night'
      ? clamp(rawEV, -0.35, 0.55)
      : ov === 'snow'
        ? clamp(rawEV, -0.25, 0.85)
        : rawEV;
    return {
      ...rawAnalysis,
      sceneKey: ov,
      sceneLabel: p.tag,
      expEV,
      wbD: p.wbD,
      contrast: p.contrast,
      baseComp: p.baseComp,
      clarity: p.clarity,
      vibrance: p.vibrance,
      skyBoost: p.sky,
      foliageBoost: p.foliage,
      foodBoost: p.food,
      deYellow: p.deYellow,
      nightWeight: p.night
    };
  }

  function updateAutoSceneBadge() {
    if (!elAutoHudGroup) return;
    const show = !!(state.slots[0] && state.autoActive && !state.comparing);
    if (!show) {
      elAutoHudGroup.classList.add('hidden');
      return;
    }
    const raw = ensureSlotAutoAnalysis(state.slots[0]);
    const eff = resolveEffectiveAnalysis(raw);
    const tag = eff ? eff.sceneLabel : 'NATURAL';
    const isOv = state.autoSceneOverride !== 'auto';
    const modeTag = state.autoWbMode === 'white' ? 'WHT' : 'AMB';
    elAutoSceneBadge.textContent = `${isOv ? 'LOCK' : 'AUTO'} · ${tag} ▾`;
    elAutoSceneBadge.classList.toggle('is-override', isOv);
    elAutoWbBadge.textContent = modeTag;
    elAutoWbBadge.classList.toggle('is-white-prio', state.autoWbMode === 'white');
    elAutoHudGroup.classList.remove('hidden');
  }

  function renderAutoInspectSheet() {
    if (!state.slots[0]) return;
    const raw = ensureSlotAutoAnalysis(state.slots[0]);
    if (!raw) return;
    const eff = resolveEffectiveAnalysis(raw);
    const film = getActiveFilm();
    const intensity = film.isNatural ? 0 : (state.intensity / 100);
    const syn = computeFilmSynergy(film, intensity, eff);
    const prof = SCENE_PROFILES[eff.sceneKey] || SCENE_PROFILES.neutral;

    elAutoInspectTitle.textContent = `${prof.zh}（${state.autoSceneOverride === 'auto' ? '自動判讀' : '手動檢驗'}）`;

    const evStr = `${syn.expEV >= 0 ? '+' : ''}${syn.expEV.toFixed(2)} EV`;
    const wbStr = state.autoWbMode === 'white' ? `白優先 ${Math.round(syn.dEff * 100)}%` : `氛圍 ${Math.round(syn.dEff * 100)}%`;
    const illStr = `R${raw.illuminant[0].toFixed(2)} B${raw.illuminant[2].toFixed(2)}`;
    const vibStr = `+${Math.round(syn.vibrance * 100)}%`;
    const wgifStr = `${Math.round(syn.baseComp * 100)}% / ${Math.round(syn.clarity * 100)}%`;
    const contStr = `×${syn.contrast.toFixed(2)}`;

    elAutoTelemetryGrid.innerHTML = [
      ['自動曝光', evStr],
      ['色適應模式', wbStr],
      ['光源偵測', illStr],
      ['中灰對比', contStr],
      ['保邊／清晰', wgifStr],
      ['護膚自然飽', vibStr]
    ].map(([l, v]) => `<div class="tel-cell"><span class="tel-lbl">${l}</span><span class="tel-val">${v}</span></div>`).join('');

    const topList = Object.entries(raw.weights)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);
    elAutoProbBars.innerHTML = topList.map(([k, w]) => {
      const pct = Math.round(w * 100);
      const name = (SCENE_PROFILES[k] && SCENE_PROFILES[k].zh) || k;
      return `<div class="prob-row"><span>${name}</span><div class="prob-track"><div class="prob-fill" style="width:${pct}%"></div></div><span class="mono-val">${pct}%</span></div>`;
    }).join('');

    document.querySelectorAll('.seg-btn[data-awb]').forEach((b) => {
      b.classList.toggle('active', b.dataset.awb === state.autoWbMode);
    });
    document.querySelectorAll('.seg-btn[data-ascene]').forEach((b) => {
      b.classList.toggle('active', b.dataset.ascene === state.autoSceneOverride);
    });
  }

  function toggleAutoWbPriority() {
    state.autoWbMode = state.autoWbMode === 'white' ? 'ambience' : 'white';
    if (!state.autoActive) {
      state.autoActive = true;
      elAutoBtn.classList.add('active');
      if (state.slots[0]) ensureSlotAutoAnalysis(state.slots[0]);
    }
    updateAutoSceneBadge();
    if (!elAutoInspectSheet.classList.contains('hidden')) renderAutoInspectSheet();
    schedulePersistLast();
    scheduleRender(false);
    showToast(state.autoWbMode === 'white' ? '白優先：淨化色偏、冷靜通透' : '氛圍優先：保留現場暖光情緒');
  }

  // 180px 多維空間—色彩—EXIF 特徵萃取 ＋ 顯著灰像素/灰邊緣混合光源估計 ＋ Softmax 軟混合
  function analyzeSceneSmart(baseCanvas, exifHour) {
    const sample = createResizedCanvas(baseCanvas, 180);
    const w = sample.width;
    const h = sample.height;
    const total = w * h;
    const data = sample.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data;

    const rLin = new Float32Array(total);
    const gLin = new Float32Array(total);
    const bLin = new Float32Array(total);
    const yLin = new Float32Array(total);
    const logR = new Float32Array(total);
    const logB = new Float32Array(total);
    const okL = new Float32Array(total);
    const okC = new Float32Array(total);
    const okH = new Float32Array(total);
    const l8Arr = new Uint8Array(total);

    const hist = new Uint32Array(256);
    const labTmp = new Float32Array(3);

    let sumL8 = 0, sumLogY = 0, sumChroma = 0;
    let darkCnt = 0, brightCnt = 0, blownCnt = 0, warmCastCnt = 0;

    for (let i = 0; i < total; i++) {
      const p4 = i * 4;
      const r8 = data[p4], g8 = data[p4 + 1], b8 = data[p4 + 2];
      const l8 = Math.round(0.299 * r8 + 0.587 * g8 + 0.114 * b8);
      l8Arr[i] = l8;
      hist[l8]++;
      sumL8 += l8;
      if (l8 < 55) darkCnt++;
      if (l8 > 215) brightCnt++;
      if (l8 > 235) blownCnt++;
      if (r8 > b8 + 22 && g8 > b8 + 12) warmCastCnt++;

      const rl = SRGB_TO_LIN_LUT[r8];
      const gl = SRGB_TO_LIN_LUT[g8];
      const bl = SRGB_TO_LIN_LUT[b8];
      rLin[i] = rl; gLin[i] = gl; bLin[i] = bl;
      const yl = 0.2126 * rl + 0.7152 * gl + 0.0722 * bl;
      yLin[i] = yl;
      sumLogY += Math.log(yl + 1e-4);

      const sumI = rl + gl + bl + 1e-4;
      logR[i] = Math.log(rl + 1e-4) - Math.log(sumI);
      logB[i] = Math.log(bl + 1e-4) - Math.log(sumI);

      linRgbToOklab(rl, gl, bl, labTmp);
      okL[i] = labTmp[0];
      const c = Math.hypot(labTmp[1], labTmp[2]);
      okC[i] = c;
      sumChroma += c;
      let hd = Math.atan2(labTmp[2], labTmp[1]) * (180 / Math.PI);
      if (hd < 0) hd += 360;
      okH[i] = hd;
    }

    const meanL = sumL8 / total;
    const meanChroma = sumChroma / total;
    const p01 = findPercentile(hist, total, 0.01);
    const p02 = findPercentile(hist, total, 0.02);
    const p98 = findPercentile(hist, total, 0.98);
    const p99 = findPercentile(hist, total, 0.99);
    const darkRatio = darkCnt / total;
    const brightRatio = brightCnt / total;
    const blownRatio = blownCnt / total;
    const warmCastRatio = warmCastCnt / total;

    const logMean = sumLogY / total;
    const logL01 = Math.log(SRGB_TO_LIN_LUT[Math.max(1, p01)] + 1e-4);
    const logL99 = Math.log(SRGB_TO_LIN_LUT[Math.min(255, Math.max(p99, p01 + 2))] + 1e-4);
    const reinhardKey = clamp((logL99 - logMean) / Math.max(0.15, logL99 - logL01), 0, 1);

    // 空間與紋理特徵掃描
    let skyCnt = 0, topSkyTotal = 0;
    let topWarmCnt = 0, topWarmTotal = 0;
    let topGrayBrightCnt = 0;
    let skinScoreSum = 0, skinWeightTotal = 0;
    let centerDarkCnt = 0, centerTotal = 0;
    let borderBrightCnt = 0, borderTotal = 0;
    let snowCnt = 0;
    let foodEnergySum = 0, foodCenterTotal = 0;
    let warmDomCnt = 0;

    // 加權灰邊緣（Minkowski p=6）累積器
    let geR = 0, geG = 0, geB = 0;

    for (let y = 1; y < h - 1; y++) {
      const ny = y / h;
      const row = y * w;
      for (let x = 1; x < w - 1; x++) {
        const nx = x / w;
        const idx = row + x;
        const p4 = idx * 4;
        const r8 = data[p4], g8 = data[p4 + 1], b8 = data[p4 + 2];
        const l8 = l8Arr[idx];
        const L = okL[idx], C = okC[idx], H = okH[idx];

        const gxY = Math.abs(yLin[idx + 1] - yLin[idx - 1]);
        const gyY = Math.abs(yLin[idx + w] - yLin[idx - w]);
        const grad = (gxY + gyY) * 0.5;

        // 1階灰邊緣（排除飽和過曝點）
        const maxC = Math.max(rLin[idx], gLin[idx], bLin[idx]);
        if (maxC < 0.96 && yLin[idx] > 0.01) {
          const dr = Math.abs(rLin[idx + 1] - rLin[idx - 1]) + Math.abs(rLin[idx + w] - rLin[idx - w]);
          const dg = Math.abs(gLin[idx + 1] - gLin[idx - 1]) + Math.abs(gLin[idx + w] - gLin[idx - w]);
          const db = Math.abs(bLin[idx + 1] - bLin[idx - 1]) + Math.abs(bLin[idx + w] - bLin[idx - w]);
          const dr2 = dr * dr, dg2 = dg * dg, db2 = db * db;
          geR += dr2 * dr2 * dr2;
          geG += dg2 * dg2 * dg2;
          geB += db2 * db2 * db2;
        }

        if (H >= 18 && H <= 75 && C > 0.07) warmDomCnt++;

        // 上緣天空與夕陽梯度偵測
        if (ny < 0.35) {
          topSkyTotal++;
          if (H >= 215 && H <= 275 && L > 0.48 && C > 0.035 && grad < 0.05) skyCnt++;
          if (l8 > 180 && C < 0.045) topGrayBrightCnt++;
        }
        if (ny < 0.42) {
          topWarmTotal++;
          if (H >= 20 && H <= 76 && C > 0.08 && L > 0.35 && grad < 0.065) topWarmCnt++;
        }

        // 高調低彩雪地
        if (l8 > 185 && C < 0.045) snowCnt++;

        // 中心與邊界逆光雙峰
        const inCenter50 = (nx >= 0.25 && nx <= 0.75 && ny >= 0.25 && ny <= 0.75);
        if (inCenter50) {
          centerTotal++;
          if (l8 < 75) centerDarkCnt++;
        } else if (ny < 0.42 || nx < 0.2 || nx > 0.8) {
          borderTotal++;
          if (l8 > 195) borderBrightCnt++;
        }

        // 中心加權雙空間膚色（Chai & Ngan YCbCr + Kovac RGB + OKLCH 護膚帶）
        const cb = 128 - 0.168736 * r8 - 0.331264 * g8 + 0.5 * b8;
        const cr = 128 + 0.5 * r8 - 0.418688 * g8 - 0.081312 * b8;
        const inYcbcr = cb >= 77 && cb <= 127 && cr >= 133 && cr <= 173;
        const inKovac = r8 > 95 && g8 > 40 && b8 > 20 &&
          (Math.max(r8, g8, b8) - Math.min(r8, g8, b8)) > 15 &&
          Math.abs(r8 - g8) > 15 && r8 > g8 && r8 > b8;
        const inOkSkin = H >= 25 && H <= 68 && C >= 0.025 && C <= 0.135 && L >= 0.32 && L <= 0.88;
        const isSkin = ((inYcbcr && inKovac) || (inYcbcr && inOkSkin)) && grad < 0.075;
        const inCenter60 = (nx >= 0.20 && nx <= 0.80 && ny >= 0.15 && ny <= 0.85);
        const sw = inCenter60 ? 2.0 : 0.7;
        skinWeightTotal += sw;
        if (isSkin) skinScoreSum += sw;

        // 餐桌美食高頻紋理能量（排除膚色與天空）
        if (nx >= 0.15 && nx <= 0.85 && ny >= 0.20 && ny <= 0.88) {
          foodCenterTotal++;
          if (!isSkin && ((H >= 18 && H <= 85 && C > 0.072) || (H >= 115 && H <= 155 && C > 0.06))) {
            const texW = clamp(grad * 14, 0.25, 1.45);
            foodEnergySum += texW;
          }
        }
      }
    }

    const skyRatio = topSkyTotal ? skyCnt / topSkyTotal : 0;
    const topWarmGrad = topWarmTotal ? topWarmCnt / topWarmTotal : 0;
    const topGrayBright = topSkyTotal ? topGrayBrightCnt / topSkyTotal : 0;
    const skinRatio = skinWeightTotal ? skinScoreSum / skinWeightTotal : 0;
    const centerDarkRatio = centerTotal ? centerDarkCnt / centerTotal : 0;
    const borderBrightRatio = borderTotal ? borderBrightCnt / borderTotal : 0;
    const snowRatio = snowCnt / total;
    const centerWarmFood = foodCenterTotal ? foodEnergySum / foodCenterTotal : 0;
    const warmDom = warmDomCnt / total;
    const dynSpan = p98 - p02;

    // 顯著灰像素指數（GI）光源估計（5x5 局部對比）
    const tmpBox = new Float32Array(total);
    const meanLogR = boxMeanSeparable(logR, w, h, 2, tmpBox, new Float32Array(total));
    const meanLogB = boxMeanSeparable(logB, w, h, 2, tmpBox, new Float32Array(total));
    const meanY = boxMeanSeparable(yLin, w, h, 2, tmpBox, new Float32Array(total));

    const giPairs = [];
    for (let y = 2; y < h - 2; y++) {
      const row = y * w;
      for (let x = 2; x < w - 2; x++) {
        const idx = row + x;
        const yl = yLin[idx];
        const maxC = Math.max(rLin[idx], gLin[idx], bLin[idx]);
        if (yl < 0.015 || maxC > 0.96) continue;
        // 排除無紋理純色塊（需具局部明度對比）
        const cY = Math.abs(yl - meanY[idx]);
        if (cY < 0.008) continue;
        const cR = logR[idx] - meanLogR[idx];
        const cB = logB[idx] - meanLogB[idx];
        const gi = Math.hypot(cR, cB);
        giPairs.push({ gi, idx });
      }
    }

    // 計算 1階灰邊緣估計 e_GE
    const geRv = Math.pow(geR + 1e-12, 1 / 6);
    const geGv = Math.pow(geG + 1e-12, 1 / 6);
    const geBv = Math.pow(geB + 1e-12, 1 / 6);
    const geNorm = geGv || 1;
    const eGE = [geRv / geNorm, 1.0, geBv / geNorm];

    // 選取分數最低前 2.0% 顯著灰像素，計算色度中位數與離散度
    let eEst = [eGE[0], eGE[1], eGE[2]];
    let wConf = 0.55;
    if (giPairs.length >= 30) {
      giPairs.sort((a, b) => a.gi - b.gi);
      const takeN = clamp(Math.round(total * 0.02), 30, Math.min(720, giPairs.length));
      const rList = new Float32Array(takeN);
      const gList = new Float32Array(takeN);
      const bList = new Float32Array(takeN);
      let sRn = 0, sBn = 0, sRn2 = 0, sBn2 = 0;

      for (let k = 0; k < takeN; k++) {
        const idx = giPairs[k].idx;
        const sumI = rLin[idx] + gLin[idx] + bLin[idx] + 1e-5;
        const rn = rLin[idx] / sumI;
        const gn = gLin[idx] / sumI;
        const bn = bLin[idx] / sumI;
        rList[k] = rn; gList[k] = gn; bList[k] = bn;
        sRn += rn; sBn += bn;
        sRn2 += rn * rn; sBn2 += bn * bn;
      }
      rList.sort(); gList.sort(); bList.sort();
      const mid = takeN >> 1;
      const medG = Math.max(1e-4, gList[mid]);
      const eGI = [rList[mid] / medG, 1.0, bList[mid] / medG];

      const varR = Math.max(0, sRn2 / takeN - (sRn / takeN) * (sRn / takeN));
      const varB = Math.max(0, sBn2 / takeN - (sBn / takeN) * (sBn / takeN));
      const sigmaChroma = Math.sqrt(varR + varB);

      const giW = clamp(0.75 * (1 - sigmaChroma / 0.14), 0.18, 0.75);
      eEst = [
        giW * eGI[0] + (1 - giW) * eGE[0],
        1.0,
        giW * eGI[2] + (1 - giW) * eGE[2]
      ];
      wConf = clamp(0.45 + 0.55 * (1 - sigmaChroma / 0.16), 0.35, 1.0);
    }
    eEst[0] = clamp(eEst[0], 0.65, 1.55);
    eEst[2] = clamp(eEst[2], 0.65, 1.55);

    // 七大旅拍場景信心分數計算＋中性錨點（0.28）
    const isGoldenHour = exifHour !== null && ((exifHour >= 5.0 && exifHour <= 7.5) || (exifHour >= 16.0 && exifHour <= 19.2));
    const isNightHour = exifHour !== null && (exifHour >= 19.5 || exifHour < 5.0);

    const sLandscape =
      0.75 * smoothstep(0.08, 0.38, skyRatio) +
      0.30 * smoothstep(0.05, 0.13, meanChroma) * (1 - smoothstep(0.18, 0.45, skinRatio)) -
      0.35 * smoothstep(0.40, 0.72, darkRatio);

    const overcastFlat =
      smoothstep(72, 105, meanL) * (1 - smoothstep(165, 198, meanL)) *
      (1 - smoothstep(0.05, 0.18, skyRatio)) *
      (0.55 * (1 - smoothstep(130, 195, dynSpan)) + 0.45 * smoothstep(0.18, 0.55, topGrayBright)) *
      (1 - smoothstep(0.12, 0.32, topWarmGrad));
    const sOvercast = 0.92 * overcastFlat;

    const sSunset =
      0.85 * smoothstep(0.09, 0.36, topWarmGrad) +
      0.28 * smoothstep(0.14, 0.42, warmDom) * (1 - smoothstep(0.25, 0.55, skinRatio)) +
      (isGoldenHour ? 0.18 : 0);

    const sNight =
      0.88 * smoothstep(0.32, 0.66, darkRatio) * (1 - smoothstep(82, 118, meanL)) +
      0.32 * smoothstep(0.008, 0.05, blownRatio) * smoothstep(0.25, 0.55, darkRatio) +
      (isNightHour ? 0.14 : 0);

    const sFood =
      0.88 * smoothstep(0.18, 0.48, centerWarmFood) *
      (1 - smoothstep(0.06, 0.20, skyRatio)) *
      (1 - smoothstep(0.16, 0.38, topWarmGrad)) *
      (1 - smoothstep(0.20, 0.45, skinRatio));

    const backlitSig = smoothstep(0.16, 0.48, centerDarkRatio) * smoothstep(0.14, 0.44, borderBrightRatio);
    const sPortrait =
      0.72 * smoothstep(0.10, 0.30, skinRatio) +
      0.52 * backlitSig;

    const sSnow =
      0.98 * smoothstep(0.26, 0.62, snowRatio) *
      smoothstep(145, 182, meanL) *
      (1 - smoothstep(0.065, 0.12, meanChroma)) *
      (1 - smoothstep(0.15, 0.35, skinRatio));

    const rawScores = {
      neutral: 0.28,
      landscape: Math.max(0, sLandscape),
      overcast: Math.max(0, sOvercast),
      sunset: Math.max(0, sSunset),
      night: Math.max(0, sNight),
      food: Math.max(0, sFood),
      portrait: Math.max(0, sPortrait),
      snow: Math.max(0, sSnow)
    };

    // Softmax（T = 0.22）平滑混合權重
    const tempT = 0.22;
    let maxS = -Infinity;
    const keys = Object.keys(rawScores);
    keys.forEach((k) => { if (rawScores[k] > maxS) maxS = rawScores[k]; });
    const weights = {};
    let sumExp = 0;
    keys.forEach((k) => {
      const ev = Math.exp((rawScores[k] - maxS) / tempT);
      weights[k] = ev;
      sumExp += ev;
    });
    let domKey = 'neutral', domW = -1;
    keys.forEach((k) => {
      weights[k] /= sumExp;
      if (weights[k] > domW) { domW = weights[k]; domKey = k; }
    });

    // 線性加權插值全場景控制參數
    const blended = {
      targetL: 0, wbD: 0, contrast: 0, baseComp: 0, clarity: 0,
      vibrance: 0, sky: 0, foliage: 0, food: 0, deYellow: 0, night: 0
    };
    keys.forEach((k) => {
      const wK = weights[k];
      const p = SCENE_PROFILES[k];
      blended.targetL += wK * p.targetL;
      blended.wbD += wK * p.wbD;
      blended.contrast += wK * p.contrast;
      blended.baseComp += wK * p.baseComp;
      blended.clarity += wK * p.clarity;
      blended.vibrance += wK * p.vibrance;
      blended.sky += wK * p.sky;
      blended.foliage += wK * p.foliage;
      blended.food += wK * p.food;
      blended.deYellow += wK * p.deYellow;
      blended.night += wK * p.night;
    });

    // 原圖良好死區防呆（曝光準確、無截斷、黑階健康時平順收斂至零）
    const lDiff = blended.targetL - meanL;
    const isHealthyPhoto = Math.abs(lDiff) <= 8 && p99 < 248 && p01 >= 6 && p01 <= 22;
    const deadzoneScale = isHealthyPhoto
      ? smoothstep(2, 8, Math.abs(lDiff)) * 0.45
      : 1.0;

    // 場景自適應線性曝光（Reinhard Key 防過度拉扯，上限 ±1.15 EV）
    const rawEV = clamp((lDiff / 86) * deadzoneScale, -1.10, 1.15);
    // 夜景不硬拉白、雪景不硬壓灰
    const expEV = domKey === 'night'
      ? clamp(rawEV, -0.35, 0.55)
      : domKey === 'snow'
        ? clamp(rawEV, -0.25, 0.85)
        : rawEV;

    // 暗部動態壓縮按實際逆光與暗度微調
    const dynBaseComp = clamp(blended.baseComp * (0.72 + 0.55 * backlitSig + 0.35 * smoothstep(0.18, 0.55, darkRatio)), 0.04, 0.36);

    // 若夜景權重顯著（> 0.20），聯動計算夜景四項自動參數（與底片 defaults 採 Math.max 合併）
    const nightScale = smoothstep(0.18, 0.65, blended.night);
    const nightParams = {
      nightLift: Math.round(nightScale * (darkRatio > 0.35 ? clamp(darkRatio * 52, 14, 44) : 12)),
      highlightRoll: Math.round(nightScale * (blownRatio > 0.01 ? clamp(22 + blownRatio * 260, 22, 62) : 18)),
      chromaDenoise: Math.round(nightScale * (darkRatio > 0.28 ? clamp(22 + darkRatio * 48, 22, 56) : 16)),
      sodiumFix: Math.round(nightScale * (warmCastRatio > 0.20 ? clamp(warmCastRatio * 75, 14, 46) : 10))
    };

    return {
      meanL,
      sceneKey: domKey,
      sceneLabel: SCENE_PROFILES[domKey].tag,
      weights,
      illuminant: eEst,
      wConf,
      expEV,
      wbD: blended.wbD,
      contrast: blended.contrast,
      baseComp: dynBaseComp,
      clarity: blended.clarity,
      vibrance: blended.vibrance,
      skyBoost: blended.sky,
      foliageBoost: blended.foliage,
      foodBoost: blended.food,
      deYellow: blended.deYellow,
      nightWeight: blended.night,
      nightParams,
      logMean,
      reinhardKey,
      p01,
      p99,
      deadzone: isHealthyPhoto
    };
  }

  // 快速加權引導濾波（Fast WGIF：子採樣 O(N/s^2) ＋ 調和平均邊緣權重，消除逆光白邊光暈）
  function computeFastWGIF(yLinArr, w, h, sFactor) {
    const s = Math.max(1, sFactor | 0);
    const sw = Math.max(16, Math.round(w / s));
    const sh = Math.max(16, Math.round(h / s));
    const n = sw * sh;
    const subLog = new Float32Array(n);

    // 子採樣對數亮度
    for (let y = 0; y < sh; y++) {
      const sy = Math.min(h - 1, Math.floor((y + 0.5) * h / sh));
      const sRow = sy * w;
      const dRow = y * sw;
      for (let x = 0; x < sw; x++) {
        const sx = Math.min(w - 1, Math.floor((x + 0.5) * w / sw));
        subLog[dRow + x] = Math.log(yLinArr[sRow + sx] + 1e-4);
      }
    }

    const tmp = new Float32Array(n);
    const subSq = new Float32Array(n);
    for (let i = 0; i < n; i++) subSq[i] = subLog[i] * subLog[i];

    // 1. 小窗口（r=1）局部變異數計算調和平均邊緣權重 Gamma_G
    const m1 = boxMeanSeparable(subLog, sw, sh, 1, tmp, new Float32Array(n));
    const m1Sq = boxMeanSeparable(subSq, sw, sh, 1, tmp, new Float32Array(n));
    const var1 = new Float32Array(n);
    const tau = 0.0025;
    let sumInv = 0;
    for (let i = 0; i < n; i++) {
      const v = Math.max(0, m1Sq[i] - m1[i] * m1[i]) + tau;
      var1[i] = v;
      sumInv += 1 / v;
    }
    const meanInv = sumInv / n;

    // 2. 大窗口（r=6）引導濾波係數（a, b）
    const rad = Math.max(3, Math.round(Math.min(sw, sh) * 0.045));
    const meanI = boxMeanSeparable(subLog, sw, sh, rad, tmp, new Float32Array(n));
    const meanISq = boxMeanSeparable(subSq, sw, sh, rad, tmp, new Float32Array(n));
    const eps = 0.14;
    const aArr = new Float32Array(n);
    const bArr = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const varI = Math.max(0, meanISq[i] - meanI[i] * meanI[i]);
      const gamma = Math.max(0.25, var1[i] * meanInv);
      const a = varI / (varI + eps / gamma);
      aArr[i] = a;
      bArr[i] = meanI[i] - a * meanI[i];
    }

    const meanA = boxMeanSeparable(aArr, sw, sh, rad, tmp, new Float32Array(n));
    const meanB = boxMeanSeparable(bArr, sw, sh, rad, tmp, new Float32Array(n));
    return { meanA, meanB, sw, sh };
  }

  // 底片協同阻尼矩陣（一級光學校正與 44 捲風格底片解耦避讓）
  function computeFilmSynergy(film, intensity, analysis) {
    if (!analysis) return null;
    const effInt = film.isNatural ? 0 : intensity;
    const isMono = !!(film.grade && film.grade.mono);
    const isHighContrastMono = isMono && film.grade.contrast >= 1.4;
    const isHighKeyFilm = (film.overexpose > 0) || (film.pastelBloom >= 0.30);
    const isRiso = !!film.riso;

    let contrastMult = 1.0;
    let hiSoftRoll = 1.0;
    let vibMult = 1.0;
    let memMult = 1.0;

    if (effInt > 0) {
      if (isMono) {
        vibMult = 0;
        memMult = 0;
        if (isHighContrastMono) contrastMult = 0;
        else contrastMult = 1 - 0.5 * effInt;
      } else if (isHighKeyFilm) {
        contrastMult = 1 - 0.7 * effInt;
        hiSoftRoll = 1 - 0.7 * effInt;
        vibMult = 1 - 0.55 * effInt;
        memMult = 1 - 0.55 * effInt;
      } else {
        vibMult = 1 - 0.55 * effInt;
        memMult = isRiso ? 0 : (1 - 0.55 * effInt);
        contrastMult = 1 - 0.35 * effInt;
      }
    }

    const isWhitePrio = state.autoWbMode === 'white';
    // 氛圍優先（AMB）降低適應度並保留現場暖光；白優先（WHT）拉高色適應並施加清透白校正
    const dEff = isWhitePrio
      ? clamp(0.82 * analysis.wConf + 0.14, 0.74, 0.95)
      : clamp(analysis.wbD * analysis.wConf * 0.55, 0.10, 0.52);

    // 零濾鏡直出（NATURAL）稍微提升細節與自然飽和度表現力，讓無濾鏡即具通透質感
    const natBoost = effInt === 0 ? 1.25 : 1.0;

    return {
      illuminant: analysis.illuminant,
      dEff,
      wbBias: isWhitePrio ? [0.985, 1.0, 1.032] : [1.028, 1.004, 0.968],
      expEV: analysis.expEV,
      contrast: 1 + (analysis.contrast - 1) * contrastMult * (effInt === 0 ? 1.15 : 1.0),
      hiSoftRoll,
      baseComp: analysis.baseComp * (isHighKeyFilm ? (1 - 0.55 * effInt) : 1.0),
      clarity: analysis.clarity * (isHighKeyFilm ? (1 - 0.65 * effInt) : natBoost),
      vibrance: analysis.vibrance * vibMult * natBoost,
      skyBoost: analysis.skyBoost * memMult * natBoost,
      foliageBoost: analysis.foliageBoost * memMult * natBoost,
      foodBoost: analysis.foodBoost * memMult * natBoost,
      deYellow: analysis.deYellow * memMult * (isWhitePrio ? 1.35 : 0.85),
      logMean: analysis.logMean,
      nightWeight: analysis.nightWeight,
      nightParams: analysis.nightParams,
      bypassColor: isMono
    };
  }

  function analyzeNightRescue(baseCanvas) {
    const sample = createResizedCanvas(baseCanvas, 180);
    const ctx = sample.getContext('2d', { willReadFrequently: true });
    const data = ctx.getImageData(0, 0, sample.width, sample.height).data;
    const total = sample.width * sample.height;
    let darkCount = 0, blownCount = 0, warmCast = 0;

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const l = 0.299 * r + 0.587 * g + 0.114 * b;
      if (l < 58) darkCount++;
      if (l > 232) blownCount++;
      if (r > b + 22 && g > b + 12) warmCast++;
    }

    const darkRatio = darkCount / total;
    const blownRatio = blownCount / total;
    const warmRatio = warmCast / total;

    const nightLift = darkRatio > 0.35 ? Math.round(clamp(darkRatio * 80, 28, 68)) : 18;
    const highlightRoll = blownRatio > 0.015 ? Math.round(clamp(30 + blownRatio * 340, 35, 82)) : 28;
    const chromaDenoise = darkRatio > 0.30 ? Math.round(clamp(28 + darkRatio * 55, 32, 72)) : 22;
    const sodiumFix = warmRatio > 0.22 ? Math.round(clamp(warmRatio * 95, 22, 62)) : 16;

    let msg = '已啟用夜景救援：平衡暗部與高光';
    if (darkRatio > 0.52 && blownRatio > 0.025) {
      msg = '偵測到高反差夜景：同步提亮暗部＋壓抑過曝燈光';
    } else if (darkRatio > 0.52) {
      msg = '偵測到偏暗夜景：已提亮暗部並清除暗部彩噪';
    } else if (blownRatio > 0.03) {
      msg = '偵測到強光燈箱：已啟動高光柔抑與去黃偏';
    }

    return {
      params: { nightLift, highlightRoll, chromaDenoise, sodiumFix },
      msg
    };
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
  // 調色快取鍵與渲染排程
  // =========================================================
  function buildGradeCacheKey(isDraft) {
    const effCrop = state.frame === 'collage' ? 'orig' : state.crop;
    const fxKey = effCrop !== 'orig' ? `${state.mainFx.toFixed(3)},${state.mainFy.toFixed(3)}` : 'c';
    const focusKey = state.focusMode === 'off'
      ? 'off'
      : `${state.focusMode},${state.focusX.toFixed(3)},${state.focusY.toFixed(3)},${state.focusAperture},${state.focusSize},${state.focusCrisp},${state.focusAngle}`;
    return [
      state.photoVersion,
      isDraft ? 'd' : 'p',
      effCrop, fxKey,
      state.filmId, state.intensity,
      state.autoActive ? 1 : 0, state.autoWbMode, state.autoSceneOverride,
      state.exposure, state.highlights, state.shadows,
      state.temp, state.tint, state.vibrance, state.saturation, state.clarity, state.vignette,
      state.grain, state.mist,
      state.nightLift, state.highlightRoll, state.chromaDenoise, state.sodiumFix,
      state.straighten,
      focusKey
    ].join('|');
  }

  let rafId = null;
  let queuedDraft = false;
  function scheduleRender(isDraft) {
    if (!state.slots[0]) return;
    // 單幀合併排程：不 cancelAnimationFrame，避免高頻觸控拖曳時造成畫面飢餓掉幀
    queuedDraft = !!isDraft;
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      rafId = null;
      renderPreview(queuedDraft);
    });
  }

  function renderPreview(isDraft) {
    if (!state.slots[0]) return;
    state.isDraft = !!isDraft;

    if (state.comparing) {
      const raw = applyGeometry(state.slots[0].preview, state.crop, 0, state.mainFx, state.mainFy);
      elCanvas.width = raw.width;
      elCanvas.height = raw.height;
      elCanvas.getContext('2d').drawImage(raw, 0, 0);
      lastLayoutMeta = {
        canvasW: raw.width,
        canvasH: raw.height,
        photoRect: { x: 0, y: 0, w: raw.width, h: raw.height },
        collageRects: []
      };
      updateFocusOverlayVisual();
      updateIgGuidesOverlay();
      return;
    }

    const gradeKey = buildGradeCacheKey(state.isDraft);
    const needRegrade = gradedCache.key !== gradeKey;
    const srcProp = state.isDraft ? 'scrub' : 'preview';
    const effCrop = state.frame === 'collage' ? 'orig' : state.crop;

    const mainAuto = state.autoActive ? ensureSlotAutoAnalysis(state.slots[0]) : null;
    if (needRegrade) {
      gradedCache.key = gradeKey;
      gradedCache.main = gradeSingleCanvas(state.slots[0][srcProp], effCrop, state.mainFx, state.mainFy, true, mainAuto);
      gradedCache.slots = [gradedCache.main, null, null, null];
      if (state.frame === 'collage') {
        for (let i = 1; i < 4; i++) {
          const sl = state.slots[i];
          if (sl && !sl.isClone) {
            const slAuto = state.autoActive ? ensureSlotAutoAnalysis(sl) : null;
            gradedCache.slots[i] = gradeSingleCanvas(sl[srcProp], 'orig', 0.5, 0.5, false, slAuto);
          }
        }
      }
    } else if (state.frame === 'collage') {
      // 若從非拼貼剛切進拼貼，補算尚未快取的副圖
      for (let i = 1; i < 4; i++) {
        const sl = state.slots[i];
        if (sl && !sl.isClone && !gradedCache.slots[i]) {
          const slAuto = state.autoActive ? ensureSlotAutoAnalysis(sl) : null;
          gradedCache.slots[i] = gradeSingleCanvas(sl[srcProp], 'orig', 0.5, 0.5, false, slAuto);
        }
      }
    }

    const composed = composeWithFrame(gradedCache.main, gradedCache.slots, false);
    if (elCanvas.width !== composed.canvas.width || elCanvas.height !== composed.canvas.height) {
      elCanvas.width = composed.canvas.width;
      elCanvas.height = composed.canvas.height;
    }
    elCanvas.getContext('2d').drawImage(composed.canvas, 0, 0);
    if (composed.canvas !== gradedCache.main) {
      composed.canvas.width = 0;
      composed.canvas.height = 0;
    }

    lastLayoutMeta = composed.meta;
    updateFocusOverlayVisual();
    updateIgGuidesOverlay();
    if (state.posterDragging) {
      updatePosterGuidesOverlay(false);
    }
  }

  // =========================================================
  // 單張底片管線（含夜景救援引擎 ＋ 光學對焦景深系統；日期章延後至排版後繪製）
  // =========================================================
  // v5.0 一級光學管線：線性 CAT16 色適應 → Fast WGIF 保邊局部對比 → 零偏移混合 SDR-PBR 軟肩 → OKLCH 護膚自然飽和度與記憶色
  function applySmartOpticalPass(data, w, h, synergy, userVib, isDraft) {
    const total = w * h;
    const hasAuto = !!synergy;
    const effVib = (hasAuto ? synergy.vibrance : 0) + userVib;
    const hasMem = hasAuto && !isDraft && !synergy.bypassColor &&
      (synergy.skyBoost > 0.01 || synergy.foliageBoost > 0.01 || synergy.foodBoost > 0.01 || synergy.deYellow > 0.01);
    const needOklch = !(hasAuto && synergy.bypassColor) && (Math.abs(effVib) > 0.005 || hasMem);

    if (!hasAuto && !needOklch) return;

    const labBuf = new Float32Array(3);
    const rgbBuf = new Float32Array(3);

    // 若僅有手動自然飽和度（未開自動校正），直接執行超快 OKLCH 護膚自然飽和度通道
    if (!hasAuto) {
      for (let i = 0; i < total; i++) {
        const idx = i * 4;
        const rl = SRGB_TO_LIN_LUT[data[idx]];
        const gl = SRGB_TO_LIN_LUT[data[idx + 1]];
        const bl = SRGB_TO_LIN_LUT[data[idx + 2]];
        linRgbToOklab(rl, gl, bl, labBuf);
        const L = labBuf[0], a0 = labBuf[1], b0 = labBuf[2];
        const C = Math.hypot(a0, b0);
        if (C > 1e-4) {
          let hDeg = Math.atan2(b0, a0) * (180 / Math.PI);
          if (hDeg < 0) hDeg += 360;
          const dhSkin = angleDiffDeg(hDeg, 48);
          const wSkin = Math.exp(-(dhSkin * dhSkin) / (2 * 22 * 22)) *
            clamp(1 - Math.max(0, C - 0.10) / 0.06, 0, 1);
          const cNorm = clamp(C / 0.28, 0, 1);
          const gain = 1 + effVib * (1 - 0.72 * wSkin) * (1 - Math.pow(cNorm, 1.2));
          const cNew = Math.max(0, C * gain);
          const ratio = cNew / C;
          oklabToLinRgbGamutClip(L, a0 * ratio, b0 * ratio, rgbBuf);
          data[idx] = linToSrgb8(rgbBuf[0]);
          data[idx + 1] = linToSrgb8(rgbBuf[1]);
          data[idx + 2] = linToSrgb8(rgbBuf[2]);
        }
      }
      return;
    }

    // 1. 預計算 CAT16 不完全色適應 3x3 矩陣＋氛圍/白優先傾向＋線性曝光增益
    const mA = buildCat16AdaptMatrix(synergy.illuminant, synergy.dEff);
    const wbB = synergy.wbBias || [1, 1, 1];
    const expGain = Math.pow(2, synergy.expEV);
    const rScale = expGain * wbB[0];
    const gScale = expGain * wbB[1];
    const bScale = expGain * wbB[2];
    const m0 = mA[0] * rScale, m1 = mA[1] * rScale, m2 = mA[2] * rScale;
    const m3 = mA[3] * gScale, m4 = mA[4] * gScale, m5 = mA[5] * gScale;
    const m6 = mA[6] * bScale, m7 = mA[7] * bScale, m8 = mA[8] * bScale;

    // 2. 掃描並準備 Fast WGIF 所需之線性亮度緩衝（單一 Float32Array，低記憶體）
    const yArr = new Float32Array(total);
    const rArr = new Float32Array(total);
    const gArr = new Float32Array(total);
    const bArr = new Float32Array(total);
    for (let i = 0; i < total; i++) {
      const idx = i * 4;
      const r0 = SRGB_TO_LIN_LUT[data[idx]];
      const g0 = SRGB_TO_LIN_LUT[data[idx + 1]];
      const b0 = SRGB_TO_LIN_LUT[data[idx + 2]];
      const rl = Math.max(0, m0 * r0 + m1 * g0 + m2 * b0);
      const gl = Math.max(0, m3 * r0 + m4 * g0 + m5 * b0);
      const bl = Math.max(0, m6 * r0 + m7 * g0 + m8 * b0);
      rArr[i] = rl; gArr[i] = gl; bArr[i] = bl;
      yArr[i] = 0.2126 * rl + 0.7152 * gl + 0.0722 * bl;
    }

    // 3. Fast WGIF 保邊基底／細節層係數（1080px s=4, 2400px s=8）
    const sFactor = Math.max(w, h) > 1200 ? 8 : 4;
    const wgif = (synergy.baseComp > 0.01 || synergy.clarity > 0.01)
      ? computeFastWGIF(yArr, w, h, sFactor)
      : null;

    const meanA = wgif ? wgif.meanA : null;
    const meanB = wgif ? wgif.meanB : null;
    const sw = wgif ? wgif.sw : 1;
    const sh = wgif ? wgif.sh : 1;
    const baseComp = synergy.baseComp;
    const clarity = synergy.clarity;
    // 修正：將 WGIF 基準對數亮度同步平移 expEV * ln(2)，避免 WGIF 抵消自動曝光提亮
    const logRef = synergy.logMean + synergy.expEV * Math.LN2;
    const contrastPivot = clamp(Math.exp(logRef), 0.12, 0.28);
    const contrast = synergy.contrast;
    const hiSoftRoll = synergy.hiSoftRoll;
    const sStart = 0.78;
    const dSpan = 1 - sStart;
    const alphaPbr = 0.15;

    const skyBoost = synergy.skyBoost;
    const foliageBoost = synergy.foliageBoost;
    const foodBoost = synergy.foodBoost;
    const deYellow = synergy.deYellow;

    // 4. 串流主像素迴圈：WGIF 雙線性取樣 → 混合 SDR-PBR → OKLCH 護膚潤色與防綠偏鎖
    for (let y = 0; y < h; y++) {
      const ny = y / h;
      const fy = wgif ? clamp(((y + 0.5) * sh / h) - 0.5, 0, sh - 1) : 0;
      const y0 = fy | 0;
      const y1 = Math.min(sh - 1, y0 + 1);
      const wy = fy - y0;
      const r0Off = y0 * sw;
      const r1Off = y1 * sw;

      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        const idx = i * 4;
        let rl = rArr[i], gl = gArr[i], bl = bArr[i];
        let Y = yArr[i];

        // 4A. Fast WGIF 保邊動態壓縮與細節微對比（純黑 toeGuard ＋ 3.5x 上限護欄）
        if (wgif && Y > 1e-5) {
          const fx = clamp(((x + 0.5) * sw / w) - 0.5, 0, sw - 1);
          const x0 = fx | 0;
          const x1 = Math.min(sw - 1, x0 + 1);
          const wx = fx - x0;
          const w00 = (1 - wx) * (1 - wy), w10 = wx * (1 - wy);
          const w01 = (1 - wx) * wy, w11 = wx * wy;
          const aCoef = w00 * meanA[r0Off + x0] + w10 * meanA[r0Off + x1] + w01 * meanA[r1Off + x0] + w11 * meanA[r1Off + x1];
          const bCoef = w00 * meanB[r0Off + x0] + w10 * meanB[r0Off + x1] + w01 * meanB[r1Off + x0] + w11 * meanB[r1Off + x1];

          const logL = Math.log(Y + 1e-4);
          const logBase = aCoef * logL + bCoef;
          const logDetail = logL - logBase;

          // toeGuard 保護極暗夜空（Y < 0.008）不發灰
          const toeGuard = smoothstep(0.002, 0.018, Y);
          const compDelta = (logRef - logBase) * baseComp * toeGuard;
          const detailDelta = logDetail * clarity * 0.72 * toeGuard;
          const newLog = logL + clamp(compDelta, -0.55, 1.25) + clamp(detailDelta, -0.40, 0.40);
          const newY = Math.max(0, Math.exp(newLog) - 1e-4);
          const ratio = clamp(newY / Math.max(Y, 1e-5), 0.35, 3.5);
          rl *= ratio; gl *= ratio; bl *= ratio;
          Y = 0.2126 * rl + 0.7152 * gl + 0.0722 * bl;
        }

        // 4B. 自適應幾何中灰支點明度守恆對比（確保提對比不壓暗整張圖）
        if (Math.abs(contrast - 1) > 0.002 && Y > 1e-5) {
          const yCont = contrastPivot * Math.pow(Y / contrastPivot, contrast);
          const cRatio = yCont / Y;
          rl *= cRatio; gl *= cRatio; bl *= cRatio;
        }

        // 4C. 零偏移混合 Khronos PBR Neutral 高光軟肩（0.78 以下 1:1 恆等，防 Notorious Six 色偏）
        const peak = Math.max(rl, gl, bl);
        if (peak > sStart && hiSoftRoll > 0.01) {
          const pSoft = 1 - (dSpan * dSpan) / (peak + dSpan - sStart);
          const pNew = peak + (pSoft - peak) * hiSoftRoll;
          const gDesat = (1 - 1 / (alphaPbr * Math.max(0, peak - pNew) + 1)) * hiSoftRoll;
          const scaleP = pNew / peak;
          rl = (1 - gDesat) * (rl * scaleP) + gDesat * pNew;
          gl = (1 - gDesat) * (gl * scaleP) + gDesat * pNew;
          bl = (1 - gDesat) * (bl * scaleP) + gDesat * pNew;
        }
        rl = clamp(rl, 0, 1); gl = clamp(gl, 0, 1); bl = clamp(bl, 0, 1);

        // 4D. OKLCH 護膚自然飽和度 ＋ 記憶色微調 ＋ 單向去綠偏膚色護欄
        if (needOklch) {
          linRgbToOklab(rl, gl, bl, labBuf);
          let L = labBuf[0], a0 = labBuf[1], b0 = labBuf[2];
          let C = Math.hypot(a0, b0);
          if (C > 1e-4) {
            let hDeg = Math.atan2(b0, a0) * (180 / Math.PI);
            if (hDeg < 0) hDeg += 360;

            const dhSkin = angleDiffDeg(hDeg, 48);
            const wSkin = Math.exp(-(dhSkin * dhSkin) / (2 * 22 * 22)) *
              clamp(1 - Math.max(0, C - 0.10) / 0.06, 0, 1);

            // 護膚自然飽和度
            if (Math.abs(effVib) > 0.005) {
              const cNorm = clamp(C / 0.28, 0, 1);
              const vGain = 1 + effVib * (1 - 0.72 * wSkin) * (1 - Math.pow(cNorm, 1.2));
              C = Math.max(0, C * vGain);
            }

            // 克制型記憶色微調（寬平滑高斯窗，杜絕階躍斷層）
            if (hasMem) {
              // 晴空藍（限畫面偏上半部、中高明度、h 225–265°）
              if (skyBoost > 0.01 && ny < 0.55 && L > 0.42) {
                const dhSky = angleDiffDeg(hDeg, 248);
                if (Math.abs(dhSky) < 28) {
                  const wSky = Math.cos((dhSky / 28) * Math.PI * 0.5) * (1 - smoothstep(0.32, 0.55, ny));
                  C *= (1 + skyBoost * 0.65 * wSky);
                  L -= skyBoost * 0.08 * wSky;
                }
              }
              // 植栽草木（h 110–145°，寬餘弦窗防綠階不連續）
              if (foliageBoost > 0.01) {
                const dhFol = angleDiffDeg(hDeg, 128);
                if (Math.abs(dhFol) < 26) {
                  const wFol = Math.cos((dhFol / 26) * Math.PI * 0.5);
                  C *= (1 + foliageBoost * 0.55 * wFol);
                  if (hDeg < 134) hDeg += foliageBoost * 16 * wFol;
                }
              }
              // 餐桌美食暖金紅（排除膚色區）
              if (foodBoost > 0.01 && wSkin < 0.35) {
                const dhFood = angleDiffDeg(hDeg, 48);
                if (Math.abs(dhFood) < 28 && C > 0.065) {
                  const wFd = Math.cos((dhFood / 28) * Math.PI * 0.5) * (1 - wSkin);
                  C *= (1 + foodBoost * 0.52 * wFd);
                }
              }
              // 白雪與陰天高明度低彩去黃濁（L > 0.72, C < 0.065, h 75–115°）
              if (deYellow > 0.01 && L > 0.68 && C < 0.07) {
                const dhYel = angleDiffDeg(hDeg, 95);
                if (Math.abs(dhYel) < 28) {
                  const wYel = Math.cos((dhYel / 28) * Math.PI * 0.5) *
                    smoothstep(0.68, 0.80, L) * (1 - smoothstep(0.045, 0.07, C));
                  C *= (1 - deYellow * 0.85 * wYel);
                }
              }
            }

            const hRad = hDeg * (Math.PI / 180);
            let aNew = C * Math.cos(hRad);
            let bNew = C * Math.sin(hRad);

            // 異常護欄：單向防膚色轉綠鎖（僅在膚色往負 a 方向漂移時鎖回，不反推洋紅）
            if (wSkin > 0.25 && aNew < a0 - 0.004) {
              aNew = a0 - 0.004;
            }

            oklabToLinRgbGamutClip(clamp(L, 0, 1), aNew, bNew, rgbBuf);
            rl = rgbBuf[0]; gl = rgbBuf[1]; bl = rgbBuf[2];
          }
        }

        data[idx] = linToSrgb8(rl);
        data[idx + 1] = linToSrgb8(gl);
        data[idx + 2] = linToSrgb8(bl);
      }
    }
  }

  // 預烘烤 256×256 無縫有機銀鹽顆粒貼圖（延遲單例快取，僅於宣告 organicGrain 之濾鏡啟用）
  let organicGrainTile = null;
  function getOrganicGrainTile() {
    if (organicGrainTile) return organicGrainTile;
    const SIZE = 256;
    const total = SIZE * SIZE;
    const raw = new Float32Array(total);
    let s = 2654435761 | 0;
    for (let i = 0; i < total; i++) {
      s = (s * 1664525 + 1013904223) | 0;
      const u1 = ((s >>> 16) & 0xff) / 255;
      s = (s * 1664525 + 1013904223) | 0;
      const u2 = ((s >>> 16) & 0xff) / 255;
      s = (s * 1664525 + 1013904223) | 0;
      const u3 = ((s >>> 16) & 0xff) / 255;
      raw[i] = (u1 + u2 + u3) - 1.5;
    }
    const tile = new Float32Array(total);
    let sum = 0;
    for (let y = 0; y < SIZE; y++) {
      const ym = ((y - 1) & 255) << 8;
      const y0 = y << 8;
      const yp = ((y + 1) & 255) << 8;
      for (let x = 0; x < SIZE; x++) {
        const xm = (x - 1) & 255;
        const xp = (x + 1) & 255;
        // 無縫環繞 3×3 有機銀鹽群聚核心 [1,2,1; 2,5,2; 1,2,1] / 17
        const blurred = (
          raw[ym | xm] + 2 * raw[ym | x] + raw[ym | xp] +
          2 * raw[y0 | xm] + 5 * raw[y0 | x] + 2 * raw[y0 | xp] +
          raw[yp | xm] + 2 * raw[yp | x] + raw[yp | xp]
        ) / 17;
        const v = blurred * 0.72 + raw[y0 | x] * 0.28;
        tile[y0 | x] = v;
        sum += v;
      }
    }
    const mean = sum / total;
    let sqSum = 0;
    for (let i = 0; i < total; i++) {
      tile[i] -= mean;
      sqSum += tile[i] * tile[i];
    }
    const invStd = 0.58 / Math.max(0.001, Math.sqrt(sqSum / total));
    for (let i = 0; i < total; i++) {
      tile[i] = clamp(tile[i] * invStd, -1.5, 1.5);
    }
    organicGrainTile = tile;
    return organicGrainTile;
  }

  // 階段 0 智慧一級光學像素快取（僅快取預覽／草稿解析度，開啟自動時拖曳暗房滑桿 0ms 複用）
  const opticalPassCache = {
    key: '',
    pixels: null
  };

  function gradeSingleCanvas(sourceCanvas, cropOverride, fx, fy, applyFocus, slotAnalysis) {
    const geoCanvas = applyGeometry(sourceCanvas, cropOverride, state.straighten / 10, fx, fy);
    const w = geoCanvas.width;
    const h = geoCanvas.height;
    const ctx = geoCanvas.getContext('2d', { willReadFrequently: true });
    const imgData = ctx.getImageData(0, 0, w, h);
    const data = imgData.data;

    const film = getActiveFilm();
    const intensity = film.isNatural ? 0 : (state.intensity / 100);

    // 階段 0：v5.0 智慧場景一級光學管線（或手動 OKLCH 自然飽和度）
    const effAnalysis = (state.autoActive && slotAnalysis)
      ? resolveEffectiveAnalysis(slotAnalysis)
      : null;
    const synergy = effAnalysis
      ? computeFilmSynergy(film, intensity, effAnalysis)
      : null;
    const userVib = state.vibrance / 100;

    // 夜景參數採 Math.max 合併（防智慧夜景與夜景底片雙重疊加）
    const autoNp = (synergy && synergy.nightWeight > 0.20) ? synergy.nightParams : null;
    const effNightLift = autoNp ? Math.max(state.nightLift, autoNp.nightLift) : state.nightLift;
    const effHighlightRoll = autoNp ? Math.max(state.highlightRoll, autoNp.highlightRoll) : state.highlightRoll;
    const effChromaDenoise = autoNp ? Math.max(state.chromaDenoise, autoNp.chromaDenoise) : state.chromaDenoise;
    const effSodiumFix = autoNp ? Math.max(state.sodiumFix, autoNp.sodiumFix) : state.sodiumFix;

    const needClarity = Math.abs(state.clarity) > 0;
    const needChromaDn = effChromaDenoise > 0;

    if (synergy || Math.abs(userVib) > 0.005) {
      const canCacheOpt = w <= 1200 && h <= 1200;
      const optKey = canCacheOpt
        ? [
            state.photoVersion, w, h, cropOverride || 'orig',
            fx !== undefined ? fx.toFixed(3) : '0.500',
            fy !== undefined ? fy.toFixed(3) : '0.500',
            state.straighten, state.isDraft ? 'd' : 'p',
            state.autoActive ? 1 : 0, state.autoWbMode, state.autoSceneOverride,
            film.id, intensity.toFixed(3), state.vibrance
          ].join('|')
        : '';
      if (canCacheOpt && opticalPassCache.key === optKey && opticalPassCache.pixels && opticalPassCache.pixels.length === data.length) {
        data.set(opticalPassCache.pixels);
      } else {
        applySmartOpticalPass(data, w, h, synergy, userVib, state.isDraft);
        if (canCacheOpt) {
          opticalPassCache.key = optKey;
          opticalPassCache.pixels = new Uint8ClampedArray(data);
        }
      }
      // 僅在需要清晰度或暗部降噪模糊取樣時才先回寫畫布，減少拖曳期 GPU 上傳
      if (needClarity || needChromaDn) {
        ctx.putImageData(imgData, 0, 0);
      }
    }

    let blurData = null;
    if (needClarity || needChromaDn) {
      const blurred = makeFastBlur(geoCanvas, needChromaDn ? 6 : 10);
      blurData = blurred.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data;
      blurred.width = 0;
      blurred.height = 0;
    }

    const expMul = Math.pow(2, state.exposure / 65);
    const hiAdj = state.highlights / 100;
    const shAdj = state.shadows / 100;
    const tempAdj = state.temp / 100;
    const tintAdj = state.tint / 100;
    const userSatMul = 1 + state.saturation / 100;
    const clarityAmt = state.clarity / 100;
    const nightLiftAmt = effNightLift / 100;
    const hiRollAmt = effHighlightRoll / 100;
    const chromaDnAmt = effChromaDenoise / 100;
    const sodiumAmt = effSodiumFix / 100;

    const grainAmt = (state.grain / 100) * (film.coarseGrain ? 48 : 34);
    const vigAmt = clamp(film.vignette * intensity + (state.vignette / 100) * 0.42, 0, 0.72);

    const g = film.grade;
    const colorMatrix = g.colorMatrix || null;
    const hueShift = g.hueShift || null;
    const hiCeil = g.highlightCeiling || null;
    const hcKnee = hiCeil ? hiCeil.knee : 0;
    const hcWarm = hiCeil ? (hiCeil.paperWarm || 0) : 0;
    const hcCapR = hiCeil ? hiCeil.cap : 255;
    const hcCapG = hiCeil ? (hiCeil.cap - hcWarm * 2.5) : 255;
    const hcCapB = hiCeil ? (hiCeil.cap - hcWarm * 26.0) : 255;
    const hcHeadR = Math.max(1, hcCapR - hcKnee);
    const hcHeadG = Math.max(1, hcCapG - hcKnee);
    const hcHeadB = Math.max(1, hcCapB - hcKnee);
    const organicTile = film.organicGrain ? getOrganicGrainTile() : null;
    const isHiResGrain = w >= 1600 || h >= 1600;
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

        // 0. 夜景暗部 YCbCr 彩噪抑制（只柔化低亮度色度，100% 保留明度銳利邊緣）
        if (needChromaDn && blurData) {
          const yLum = 0.299 * r + 0.587 * gr + 0.114 * b;
          if (yLum < 116) {
            const dnW = Math.pow(1 - yLum / 116, 1.25) * chromaDnAmt * 0.92;
            const br = blurData[idx], bg = blurData[idx + 1], bb = blurData[idx + 2];
            const yBlur = 0.299 * br + 0.587 * bg + 0.114 * bb;
            const cb = -0.1687 * r - 0.3313 * gr + 0.5 * b;
            const cr = 0.5 * r - 0.4187 * gr - 0.0813 * b;
            const cbB = -0.1687 * br - 0.3313 * bg + 0.5 * bb;
            const crB = 0.5 * br - 0.4187 * bg - 0.0813 * bb;
            const cbOut = cb + (cbB - cb) * dnW;
            const crOut = cr + (crB - cr) * dnW;
            r = yLum + 1.402 * crOut;
            gr = yLum - 0.34414 * cbOut - 0.71414 * crOut;
            b = yLum + 1.772 * cbOut;
          }
        }

        // 1. 夜景去黃綠燈偏（專門中和都市鈉燈橘黃與廉價綠 LED 偏色）
        if (sodiumAmt > 0) {
          const minC = Math.min(r, gr, b);
          if (r > b + 6 && gr > b + 4) {
            const yellStrength = clamp((Math.min(r, gr) - b) / 255, 0, 1) * sodiumAmt;
            r -= yellStrength * 26;
            gr -= yellStrength * 34;
            b += yellStrength * 38;
          } else if (gr > r + 6 && gr > b + 6) {
            const greenCast = clamp((gr - Math.max(r, b)) / 255, 0, 1) * sodiumAmt;
            gr -= greenCast * 34;
            r += greenCast * 10;
            b += greenCast * 14;
          }
          if (minC < 0) { r = Math.max(0, r); gr = Math.max(0, gr); b = Math.max(0, b); }
        }

        // 2. 夜景智慧提暗（拉起昏暗區細節，保護純黑夜空不發灰）
        if (nightLiftAmt > 0) {
          const lumN = clamp((0.299 * r + 0.587 * gr + 0.114 * b) / 255, 0, 1);
          if (lumN > 0.015 && lumN < 0.48) {
            const toeGuard = clamp((lumN - 0.015) / 0.075, 0, 1);
            const liftW = Math.pow(1 - lumN / 0.48, 1.45) * toeGuard;
            const gain = 1 + liftW * nightLiftAmt * 1.18;
            r *= gain;
            gr *= gain;
            b *= gain;
          }
        }

        // 3. 夜景高光柔抑（Reinhard 軟肩壓縮過曝招牌與路燈，保留燈色不變死白）
        if (hiRollAmt > 0) {
          const maxC = Math.max(r, gr, b) / 255;
          if (maxC > 0.56) {
            const excess = (maxC - 0.56) / 0.44;
            const compressed = excess / (1 + excess * hiRollAmt * 1.35);
            const targetMax = (0.56 + compressed * 0.44) * 255;
            const ratio = targetMax / Math.max(1, Math.max(r, gr, b));
            r *= ratio;
            gr *= ratio;
            b *= ratio;
            // 在被拉回的高光處微補一點彩度，讓霓虹招牌字跡鮮明
            const lHi = 0.299 * r + 0.587 * gr + 0.114 * b;
            const satBoost = 1 + hiRollAmt * excess * 0.22;
            r = lHi + (r - lHi) * satBoost;
            gr = lHi + (gr - lHi) * satBoost;
            b = lHi + (b - lHi) * satBoost;
          }
        }

        // 4. 基礎曝光
        if (state.exposure !== 0) {
          r *= expMul; gr *= expMul; b *= expMul;
        }

        // 5. 白平衡
        if (tempAdj !== 0 || tintAdj !== 0) {
          r += tempAdj * 24 + tintAdj * 10;
          gr -= tintAdj * 14;
          b -= tempAdj * 24 - tintAdj * 10;
        }

        // 6. 一般高光拉回／陰影提亮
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

        // 7. 去霧微對比
        if (needClarity && blurData) {
          const amt = clarityAmt * 0.55;
          r += (r - blurData[idx]) * amt;
          gr += (gr - blurData[idx + 1]) * amt;
          b += (b - blurData[idx + 2]) * amt;
        }

        r = clamp(r, 0, 255);
        gr = clamp(gr, 0, 255);
        b = clamp(b, 0, 255);

        // 8. 底片色彩科學
        let fr = r, fg = gr, fb = b;
        if (intensity > 0) {
          if (g.mono) {
            let yVal = 0.36 * fr + 0.52 * fg + 0.12 * fb;
            yVal = ((yVal - 128) * g.contrast + 128) + g.lift;
            const t = clamp(yVal / 255, 0, 1);
            const s = t * t * (3 - 2 * t);
            const sc = g.sCurve || 0.35;
            const outY = (t * (1 - sc) + s * sc) * 255;
            if (g.monoTint) {
              const midW = 1 - Math.abs(t - 0.5) * 1.4;
              const tw = clamp(midW, 0.25, 1);
              fr = outY + g.monoTint[0] * tw;
              fg = outY + g.monoTint[1] * tw;
              fb = outY + g.monoTint[2] * tw;
            } else {
              fr = fg = fb = outY;
            }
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

            if (g.deBlueRed) {
              // Classic Chrome 標誌性抑制高彩度藍天與刺眼紅橘
              const lRef = 0.299 * fr + 0.587 * fg + 0.114 * fb;
              if (fb > lRef + 12) {
                fb -= (fb - lRef) * g.deBlueRed * 1.35;
                fg += (fb - lRef) * g.deBlueRed * 0.22;
              }
              if (fr > lRef + 14) {
                fr -= (fr - lRef) * g.deBlueRed * 1.1;
              }
            }

            if (g.greenCool && fg > fr && fg > fb) {
              // CLASSIC Neg. 標誌性將草綠微推往冷青松綠
              const gDom = clamp((fg - Math.max(fr, fb)) / 255, 0, 1);
              fr -= gDom * 26 * g.greenCool * 5;
              fb += gDom * 18 * g.greenCool * 5;
            }

            if (g.magentaBloom) {
              // FUJICHROME fortia SP 招牌櫻花粉／洋紅／鮮花通透發色
              if (fr > fg + 6) {
                const pinkW = clamp((fr - fg) / 255, 0, 1) * g.magentaBloom;
                fr += pinkW * 44;
                fb += pinkW * 26;
                fg -= pinkW * 8;
              }
            }

            if (g.foodWarm) {
              // 餐桌食物底片：微提暖紅橘光澤、輕收病態綠偏
              if (fr >= fg && fr > fb) {
                const warmW = clamp((fr - fb) / 255, 0, 1) * g.foodWarm;
                fr += warmW * 22;
                fg += warmW * 8;
              } else if (fg > fr + 10 && fg > fb + 10) {
                const gCast = clamp((fg - fr) / 255, 0, 1) * g.foodWarm;
                fg -= gCast * 10;
              }
            }

            if (g.skinProtect && r > 85 && r > gr && gr > b && (r - b) > 15) {
              // 韓系自然膚色明度保護：輕提暖膚色通透度、不蠟黃、不靠磨皮
              const skinW = clamp((r - b) / 80, 0, 1) * g.skinProtect;
              fr += 9 * skinW;
              fg += 7 * skinW;
              fb += 6 * skinW;
            }

            if (g.sCurveColor) {
              const sc = g.sCurveColor;
              const applyS = (v) => {
                const tn = clamp(v / 255, 0, 1);
                const sv = tn * tn * (3 - 2 * tn);
                return (tn * (1 - sc) + sv * sc) * 255;
              };
              fr = applyS(fr);
              fg = applyS(fg);
              fb = applyS(fb);
            }

            if (film.overexpose > 0) {
              // 過度曝光底片肩部曲線：平順拉亮並柔化高光，暗部微浮成透亮粉霧，不死切
              const ov = film.overexpose;
              const liftOne = (v) => {
                const tn = clamp(v / 255, 0, 1);
                const boosted = 1 - Math.pow(1 - tn, 1 + ov * 1.45);
                return (boosted * 0.94 + 0.06 * ov) * 255;
              };
              fr = liftOne(fr);
              fg = liftOne(fg);
              fb = liftOne(fb);
              // 極高光微降飽和呈奶白溢光
              const lOv = (0.299 * fr + 0.587 * fg + 0.114 * fb) / 255;
              if (lOv > 0.72) {
                const desat = clamp((lOv - 0.72) / 0.28, 0, 1) * ov * 0.45;
                const lPx = lOv * 255;
                fr = fr + (lPx - fr) * desat;
                fg = fg + (lPx - fg) * desat;
                fb = fb + (lPx - fb) * desat;
              }
            }

            if (colorMatrix) {
              // 選用 3×3 底片染料交互串擾矩陣（純乘加運算，僅宣告時啟用）
              const nr = fr * colorMatrix[0] + fg * colorMatrix[1] + fb * colorMatrix[2];
              const ng = fr * colorMatrix[3] + fg * colorMatrix[4] + fb * colorMatrix[5];
              const nb = fr * colorMatrix[6] + fg * colorMatrix[7] + fb * colorMatrix[8];
              fr = nr; fg = ng; fb = nb;
            }

            if (g.sat !== 1) {
              const l2 = 0.299 * fr + 0.587 * fg + 0.114 * fb;
              fr = l2 + (fr - l2) * g.sat;
              fg = l2 + (fg - l2) * g.sat;
              fb = l2 + (fb - l2) * g.sat;
            }

            if (hueShift) {
              // 選用快速色相扇區偏移（純 RGB 扇區加減乘，零色彩空間轉換）
              if (hueShift.blueToCyan && fb > fr && fb > fg) {
                const bDom = clamp((fb - Math.max(fr, fg)) / 255, 0, 1) * hueShift.blueToCyan;
                fr -= bDom * 44;
                fg += bDom * 46;
                fb -= bDom * 110;
              }
              if (hueShift.cyanDesat && fg > fr && fb > fr) {
                // 選用亮藍／青天空柔和去飽與藍通道收斂，讓晴天藍空融入暖米紙調
                const cLum = 0.299 * fr + 0.587 * fg + 0.114 * fb;
                const cDom = clamp((Math.min(fg, fb) - fr) / 255, 0, 1);
                const hiBoost = 0.55 + 0.45 * clamp(cLum / 255, 0, 1);
                const pull = clamp(cDom * hueShift.cyanDesat * 2.2 * hiBoost, 0, 0.72);
                fr += (cLum - fr) * pull * 0.92;
                fg += (cLum - fg) * pull * 0.78;
                fb += (cLum - fb) * pull * 1.18;
              }
              if (hueShift.greenToOlive && fg > fr && fg > fb) {
                const gDom = clamp((fg - Math.max(fr, fb)) / 255, 0, 1) * hueShift.greenToOlive;
                fr += gDom * 76;
                fg -= gDom * 54;
                fb -= gDom * 68;
              }
              if (hueShift.redToTerracotta && fr > fg && fr > fb) {
                const rDom = clamp((fr - Math.max(fg, fb)) / 255, 0, 1) * hueShift.redToTerracotta;
                fr += rDom * 62;
                fg += rDom * 26;
                fb -= rDom * 52;
              }
            }

            if (hiCeil) {
              // 選用霧面紙感高光封頂（L4 平滑軟肩封頂於 ~236–242 ＋ 等比暖米白 R≈G>B）
              if (fr > hcKnee) {
                const d = fr - hcKnee;
                const s = d / hcHeadR;
                const s2 = s * s;
                fr = hcKnee + d / Math.sqrt(Math.sqrt(1 + s2 * s2));
              }
              if (fg > hcKnee) {
                const d = fg - hcKnee;
                const s = d / hcHeadG;
                const s2 = s * s;
                fg = hcKnee + d / Math.sqrt(Math.sqrt(1 + s2 * s2));
              }
              if (fb > hcKnee) {
                const d = fb - hcKnee;
                const s = d / hcHeadB;
                const s2 = s * s;
                fb = hcKnee + d / Math.sqrt(Math.sqrt(1 + s2 * s2));
              }
            }
          }

          r = r + (fr - r) * intensity;
          gr = gr + (fg - gr) * intensity;
          b = b + (fb - b) * intensity;
        }

        // 9. 使用者飽和度微調
        if (state.saturation !== 0 && !g.mono) {
          const lSat = 0.299 * r + 0.587 * gr + 0.114 * b;
          r = lSat + (r - lSat) * userSatMul;
          gr = lSat + (gr - lSat) * userSatMul;
          b = lSat + (b - lSat) * userSatMul;
        }

        // 10. 光學暗角（含使用者暗角強弱滑桿）
        if (vigAmt > 0) {
          const nx = (x * invW - 0.5) * 2;
          const dist2 = nx * nx + ny2;
          if (dist2 > 0.36) {
            const vFactor = 1 - clamp((dist2 - 0.36) * 0.48 * vigAmt, 0, 0.58);
            r *= vFactor; gr *= vFactor; b *= vFactor;
          }
        }

        // 11. 單色銀鹽底片顆粒（選用 256×256 有機銀鹽貼圖或既有單像素／粗顆粒路徑）
        if (grainAmt > 0.1) {
          let rnd;
          if (organicTile) {
            const g1 = organicTile[((y & 255) << 8) | (x & 255)];
            const g2 = organicTile[((((y >> 1) + 73) & 255) << 8) | (((x >> 1) + 137) & 255)];
            rnd = isHiResGrain ? (g1 * 0.42 + g2 * 0.58) : (g1 * 0.64 + g2 * 0.36);
          } else if (coarseRow) {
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

    // 11B. Risograph 雙色孔版疊印引擎（雙版油墨套印＋手工細微錯位＋紙基反差）
    if (film.riso && intensity > 0) {
      applyRisographOverprint(geoCanvas, film.riso, intensity);
    }

    // 12. 黑柔焦與 800T / 夜景橘紅光暈
    const totalMist = clamp((state.mist / 100) * 0.42 + (film.pastelBloom || 0) * intensity * 0.55, 0, 0.62);
    if (totalMist > 0.01) {
      applyOpticalBloom(geoCanvas, totalMist, film.pastelBloom > 0.3 ? 148 : 165, null);
    }

    if (film.softMist > 0 && intensity > 0) {
      applySoftMist(geoCanvas, film.softMist * intensity);
    }

    if (film.halation > 0 && intensity > 0) {
      applyOpticalBloom(geoCanvas, film.halation * intensity * 0.58, 204, [255, 76, 32]);
    }

    if (film.lightLeak > 0 && intensity > 0) {
      applyOpticalLightLeak(geoCanvas, film.lightLeak * intensity, film.lightLeakStyle || 'warm-left');
    }

    // 13. 光學景深與焦點微銳化對焦系統
    if (applyFocus && state.focusMode !== 'off') {
      applyOpticalFocus(
        geoCanvas,
        state.focusX,
        state.focusY,
        state.focusMode,
        state.focusAperture,
        state.focusSize,
        state.focusCrisp,
        state.focusAngle
      );
    }

    return geoCanvas;
  }


  // Risograph 雙色孔版疊印引擎（高效純像素運算，支援高解析輸出與舊機流暢預覽）
  function applyRisographOverprint(targetCanvas, cfg, intensity) {
    const w = targetCanvas.width;
    const h = targetCanvas.height;
    const ctx = targetCanvas.getContext('2d', { willReadFrequently: true });
    const srcImg = ctx.getImageData(0, 0, w, h);
    const src = srcImg.data;
    const out = new Uint8ClampedArray(src.length);

    const paper = cfg.paper;
    const inkA = cfg.inkA;
    const inkB = cfg.inkB;
    const scaleShift = Math.max(1, Math.round(Math.min(w, h) / 480));
    const sx = (cfg.shiftX || 2) * scaleShift;
    const sy = (cfg.shiftY || 2) * scaleShift;
    const gA = cfg.gammaA || 1.05;
    const gB = cfg.gammaB || 1.15;

    let seed = 8821;
    // 4x4 有序半調微網點矩陣（模擬油墨孔版網格）
    const bayer4 = [
      0, 8, 2, 10,
      12, 4, 14, 6,
      3, 11, 1, 9,
      15, 7, 13, 5
    ];

    for (let y = 0; y < h; y++) {
      const yShift = clamp(y - sy, 0, h - 1);
      const bRow = (y & 3) << 2;
      for (let x = 0; x < w; x++) {
        const idx = (y * w + x) * 4;
        const r0 = src[idx], g0 = src[idx + 1], b0 = src[idx + 2];

        // 原位置取暗部色版 B（深色主墨）
        const lumB = (0.299 * r0 + 0.587 * g0 + 0.114 * b0) / 255;
        // 錯位取亮／暖色版 A（螢光／暖色墨）
        const xShift = clamp(x - sx, 0, w - 1);
        const sIdx = (yShift * w + xShift) * 4;
        const sr = src[sIdx], sg = src[sIdx + 1], sb = src[sIdx + 2];
        const lumA = (0.299 * sr + 0.587 * sg + 0.114 * sb) / 255;
        const warmBias = clamp((sr - sb) / 255, -0.3, 0.5);

        // 微網點抖動（讓中調呈現孔版油墨粒子，不死板）
        seed = (seed * 1664525 + 1013904223) | 0;
        const jitter = (((seed >>> 16) & 0xff) / 255 - 0.5) * 0.11;
        const screenDot = (bayer4[bRow + (x & 3)] / 16 - 0.5) * 0.12;

        // 計算兩版油墨覆蓋率（0=留出紙色，1=滿版實墨）
        const covB = clamp(Math.pow(clamp(1 - lumB * 1.15, 0, 1), gB) + screenDot * 0.85 + jitter, 0, 1);
        const midA = clamp((1 - Math.abs(lumA - 0.52) * 1.55) + warmBias * 0.45, 0, 1);
        const covA = clamp(Math.pow(midA, gA) * 0.92 + screenDot * 0.75 + jitter, 0, 0.95);

        // 正片疊底模擬真實半透明油墨疊印在米白棉紙上
        const rA = paper[0] * (1 - covA * (1 - inkA[0] / 255));
        const gA_ = paper[1] * (1 - covA * (1 - inkA[1] / 255));
        const bA = paper[2] * (1 - covA * (1 - inkA[2] / 255));

        const rr = rA * (1 - covB * (1 - inkB[0] / 255));
        const gg = gA_ * (1 - covB * (1 - inkB[1] / 255));
        const bb = bA * (1 - covB * (1 - inkB[2] / 255));

        out[idx] = clamp(r0 + (rr - r0) * intensity, 0, 255);
        out[idx + 1] = clamp(g0 + (gg - g0) * intensity, 0, 255);
        out[idx + 2] = clamp(b0 + (bb - b0) * intensity, 0, 255);
        out[idx + 3] = 255;
      }
    }

    ctx.putImageData(new ImageData(out, w, h), 0, 0);
  }

  // =========================================================
  // 光學對焦引擎（大光圈景深 / 移軸微縮 / 人像光學 ＋ 焦內微銳化）
  // =========================================================
  function applyOpticalFocus(targetCanvas, fx, fy, mode, aperture, sizePct, crisp, angleDeg) {
    const w = targetCanvas.width;
    const h = targetCanvas.height;
    const minDim = Math.min(w, h);
    const cx = fx * w;
    const cy = fy * h;

    // 1. 若有開啟焦點微銳化，先對焦內區域做極輕微光學微反差（不會波及散景）
    if (crisp > 0) {
      const sharpSoft = makeFastBlur(targetCanvas, 18);
      const tCtx = targetCanvas.getContext('2d', { willReadFrequently: true });
      const origImg = tCtx.getImageData(0, 0, w, h);
      const blurImg = sharpSoft.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data;
      const d = origImg.data;
      const amt = (crisp / 100) * 0.85;
      const rZone = minDim * (sizePct / 100) * 0.55;
      const rZone2 = rZone * rZone;
      const rad = (angleDeg * Math.PI) / 180;
      const sinA = Math.sin(rad), cosA = Math.cos(rad);

      for (let y = 0; y < h; y++) {
        const dy = y - cy;
        for (let x = 0; x < w; x++) {
          const dx = x - cx;
          let inFocus = 0;
          if (mode === 'tilt') {
            const perp = Math.abs(-dx * sinA + dy * cosA);
            if (perp < rZone) inFocus = 1 - perp / rZone;
          } else {
            const ey = mode === 'portrait' ? dy * 0.65 : dy;
            const d2 = dx * dx + ey * ey;
            if (d2 < rZone2) inFocus = 1 - Math.sqrt(d2) / rZone;
          }
          if (inFocus > 0.02) {
            const i = (y * w + x) * 4;
            const k = amt * inFocus;
            d[i] = clamp(d[i] + (d[i] - blurImg[i]) * k, 0, 255);
            d[i + 1] = clamp(d[i + 1] + (d[i + 1] - blurImg[i + 1]) * k, 0, 255);
            d[i + 2] = clamp(d[i + 2] + (d[i + 2] - blurImg[i + 2]) * k, 0, 255);
          }
        }
      }
      tCtx.putImageData(origImg, 0, 0);
    }

    if (aperture <= 1) return;

    // 2. 兩階高速光學模糊（舊手機相容，零卡頓無色帶）
    const div1 = Math.max(4, Math.round(4 + (aperture / 100) * 14));
    const blur1 = makeFastBlur(targetCanvas, div1);
    const blur2 = aperture > 35 ? makeFastBlur(blur1, 2) : blur1;

    // 3. 建立焦外遮罩（焦點透明 alpha=0，焦外漸變至實心 alpha=1）
    const maskCanvas = document.createElement('canvas');
    maskCanvas.width = w;
    maskCanvas.height = h;
    const mctx = maskCanvas.getContext('2d');

    if (mode === 'tilt') {
      const bandHalf = minDim * (sizePct / 100) * 0.30;
      const feather = minDim * 0.34;
      const span = bandHalf + feather;
      mctx.save();
      mctx.translate(cx, cy);
      mctx.rotate((angleDeg * Math.PI) / 180);
      const grad = mctx.createLinearGradient(0, -span, 0, span);
      const innerStop = clamp((feather / (span * 2)), 0.05, 0.45);
      grad.addColorStop(0, 'rgba(0,0,0,1)');
      grad.addColorStop(innerStop, 'rgba(0,0,0,0)');
      grad.addColorStop(1 - innerStop, 'rgba(0,0,0,0)');
      grad.addColorStop(1, 'rgba(0,0,0,1)');
      mctx.fillStyle = grad;
      const diag = Math.hypot(w, h) * 1.5;
      mctx.fillRect(-diag, -diag, diag * 2, diag * 2);
      mctx.restore();
    } else if (mode === 'portrait') {
      const r0 = minDim * (sizePct / 100) * 0.36;
      const r1 = r0 + minDim * 0.42;
      mctx.save();
      mctx.translate(cx, cy);
      mctx.scale(1, 1.55); // 縱向人像光學橢圓
      const grad = mctx.createRadialGradient(0, 0, r0, 0, 0, r1);
      grad.addColorStop(0, 'rgba(0,0,0,0)');
      grad.addColorStop(0.55, 'rgba(0,0,0,0.48)');
      grad.addColorStop(1, 'rgba(0,0,0,1)');
      mctx.fillStyle = grad;
      const big = Math.max(w, h) * 2;
      mctx.fillRect(-big, -big, big * 2, big * 2);
      mctx.restore();
    } else {
      // radial 單點大光圈景深
      const r0 = minDim * (sizePct / 100) * 0.40;
      const r1 = r0 + minDim * 0.40;
      const grad = mctx.createRadialGradient(cx, cy, r0, cx, cy, r1);
      grad.addColorStop(0, 'rgba(0,0,0,0)');
      grad.addColorStop(0.55, 'rgba(0,0,0,0.5)');
      grad.addColorStop(1, 'rgba(0,0,0,1)');
      mctx.fillStyle = grad;
      mctx.fillRect(0, 0, w, h);
    }

    // 4. 透過遮罩將光學散景層疊回主圖
    const bokehLayer = document.createElement('canvas');
    bokehLayer.width = w;
    bokehLayer.height = h;
    const bctx = bokehLayer.getContext('2d');
    bctx.drawImage(blur2, 0, 0, w, h);
    bctx.globalCompositeOperation = 'destination-in';
    bctx.drawImage(maskCanvas, 0, 0, w, h);

    const outCtx = targetCanvas.getContext('2d');
    outCtx.save();
    outCtx.globalAlpha = clamp(0.45 + (aperture / 100) * 0.55, 0.3, 1);
    outCtx.drawImage(bokehLayer, 0, 0);
    outCtx.restore();
  }

  // =========================================================
  // 相紙合成與延後日期章（徹底根治日期章被裁切）
  // =========================================================
  function composeWithFrame(gradedMain, gradedSlots, isHighRes) {
    const film = getActiveFilm();
    switch (state.frame) {
      case 'paper':
        return applyKansaiStampIfAny(wrapPaperFrame(gradedMain, film));
      case 'film35':
        return applyKansaiStampIfAny(wrap35mmFrame(gradedMain, film));
      case 'album':
        return applyKansaiStampIfAny(wrapVinylObiCover(gradedMain, film));
      case 'lyric':
        return applyKansaiStampIfAny(wrapLyricPostcard(gradedMain, film));
      case 'postcard':
        return applyKansaiStampIfAny(wrapHandwrittenPostcard(gradedMain, film));
      case 'collage':
        return applyKansaiStampIfAny(wrapCollageSheet(gradedMain, gradedSlots, film, isHighRes));
      case 'ticket':
        return applyKansaiStampIfAny(state.ticketDir === 'horiz'
          ? wrapTicketHorizontal(gradedMain, film)
          : wrapTicketVertical(gradedMain, film));
      case 'cinema':
        return applyKansaiStampIfAny(
          state.cinemaDir === 'horiz'
            ? wrapCinemaHorizontal(gradedMain, film)
            : wrapCinemaVertical(gradedMain, film)
        );
      case 'poster':
        return applyKansaiStampIfAny(wrapPosterNegativeSpace(gradedMain, film));
      case 'bluenote':
        return applyKansaiStampIfAny(wrapBlueNoteCover(gradedMain, film));
      case 'sprocket':
        return applyKansaiStampIfAny(wrapSprocket135Frame(gradedMain, film));
      case 'exif':
        return applyKansaiStampIfAny(wrapLeicaExifFrame(gradedMain, film));
      default: {
        // 純圖無框：複製快取底圖再蓋日期章（避免汙染快取）
        const out = document.createElement('canvas');
        out.width = gradedMain.width;
        out.height = gradedMain.height;
        const ctx = out.getContext('2d');
        ctx.drawImage(gradedMain, 0, 0);
        maybeStampInRect(ctx, 0, 0, out.width, out.height);
        return applyKansaiStampIfAny({
          canvas: out,
          meta: {
            canvasW: out.width,
            canvasH: out.height,
            photoRect: { x: 0, y: 0, w: out.width, h: out.height },
            collageRects: []
          }
        });
      }
    }
  }

  function applyGeometry(src, cropMode, deg, fx, fy) {
    const sw = src.width;
    const sh = src.height;
    let cw = sw, ch = sh;

    if (cropMode !== 'orig') {
      const ratios = { '3:2': 3 / 2, '4:5': 4 / 5, '3:4': 3 / 4, '1:1': 1, 'pano2': 8 / 5, 'pano3': 12 / 5 };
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

    const focusX = fx !== undefined ? fx : 0.5;
    const focusY = fy !== undefined ? fy : 0.5;
    const offsetX = (0.5 - focusX) * Math.max(0, sw - cw);
    const offsetY = (0.5 - focusY) * Math.max(0, sh - ch);

    ctx.save();
    ctx.translate(cw / 2, ch / 2);
    ctx.rotate(rad);
    ctx.scale(fillScale, fillScale);
    ctx.drawImage(src, -sw / 2 + offsetX, -sh / 2 + offsetY);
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

  // v5.2 輕量 Soft Mist 奶油柔霧引擎（1/8 雙段降採樣 + Screen 疊加，算完顯式釋放舊機畫布記憶體）
  function applySoftMist(targetCanvas, mistStrength) {
    if (!mistStrength || mistStrength <= 0.005) return;
    const w = targetCanvas.width;
    const h = targetCanvas.height;
    const sw = Math.max(16, Math.round(w * 0.125));
    const sh = Math.max(16, Math.round(h * 0.125));

    const off = document.createElement('canvas');
    off.width = sw;
    off.height = sh;
    const octx = off.getContext('2d');
    octx.imageSmoothingEnabled = true;
    octx.imageSmoothingQuality = 'high';
    octx.drawImage(targetCanvas, 0, 0, sw, sh);

    const off2 = document.createElement('canvas');
    off2.width = Math.max(12, Math.round(sw * 0.65));
    off2.height = Math.max(12, Math.round(sh * 0.65));
    const octx2 = off2.getContext('2d');
    octx2.imageSmoothingEnabled = true;
    octx2.imageSmoothingQuality = 'high';
    octx2.drawImage(off, 0, 0, off2.width, off2.height);

    const ctx = targetCanvas.getContext('2d');
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha = clamp(mistStrength, 0, 0.45);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(off2, 0, 0, w, h);
    ctx.restore();

    off.width = 0; off.height = 0;
    off2.width = 0; off2.height = 0;
  }

  // 多款式光學漏光／炫光引擎
  function applyOpticalLightLeak(targetCanvas, strength, style) {
    const w = targetCanvas.width;
    const h = targetCanvas.height;
    const maxD = Math.max(w, h);
    const ctx = targetCanvas.getContext('2d');
    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    if (style === 'sunburn-edge') {
      // 35mm 片頭燒邊：右側強烈橘紅光帶＋頂部琥珀燃燒光斑
      const gR = ctx.createLinearGradient(w, 0, w * 0.56, 0);
      gR.addColorStop(0, `rgba(255, 58, 18, ${(0.76 * strength).toFixed(3)})`);
      gR.addColorStop(0.32, `rgba(255, 126, 36, ${(0.44 * strength).toFixed(3)})`);
      gR.addColorStop(0.68, `rgba(255, 188, 78, ${(0.14 * strength).toFixed(3)})`);
      gR.addColorStop(1, 'rgba(255, 188, 78, 0)');
      ctx.fillStyle = gR;
      ctx.fillRect(w * 0.54, 0, w * 0.46, h);

      const gHot = ctx.createRadialGradient(w * 0.96, h * 0.24, 0, w * 0.92, h * 0.28, maxD * 0.48);
      gHot.addColorStop(0, `rgba(255, 224, 128, ${(0.62 * strength).toFixed(3)})`);
      gHot.addColorStop(0.42, `rgba(248, 92, 28, ${(0.28 * strength).toFixed(3)})`);
      gHot.addColorStop(1, 'rgba(248, 92, 28, 0)');
      ctx.fillStyle = gHot;
      ctx.fillRect(0, 0, w, h);

      const gBot = ctx.createRadialGradient(w * 0.84, h * 0.96, 0, w * 0.84, h * 0.92, maxD * 0.34);
      gBot.addColorStop(0, `rgba(232, 46, 22, ${(0.40 * strength).toFixed(3)})`);
      gBot.addColorStop(1, 'rgba(232, 46, 22, 0)');
      ctx.fillStyle = gBot;
      ctx.fillRect(0, 0, w, h);
    } else if (style === 'prism-dual') {
      // 紅藍雙色迷幻漏光：左側洋紅暖光＋右側深藍紫冷光
      const gL = ctx.createLinearGradient(0, 0, w * 0.40, h * 0.15);
      gL.addColorStop(0, `rgba(244, 54, 108, ${(0.62 * strength).toFixed(3)})`);
      gL.addColorStop(0.45, `rgba(255, 124, 68, ${(0.26 * strength).toFixed(3)})`);
      gL.addColorStop(1, 'rgba(255, 124, 68, 0)');
      ctx.fillStyle = gL;
      ctx.fillRect(0, 0, w * 0.48, h);

      const gR = ctx.createRadialGradient(w * 0.98, h * 0.72, 0, w * 0.92, h * 0.68, maxD * 0.56);
      gR.addColorStop(0, `rgba(92, 136, 255, ${(0.58 * strength).toFixed(3)})`);
      gR.addColorStop(0.46, `rgba(148, 72, 232, ${(0.30 * strength).toFixed(3)})`);
      gR.addColorStop(1, 'rgba(148, 72, 232, 0)');
      ctx.fillStyle = gR;
      ctx.fillRect(0, 0, w, h);
    } else if (style === 'flare-top') {
      // 炙白頂部太陽炫光過曝
      const gTop = ctx.createRadialGradient(w * 0.52, -h * 0.04, 0, w * 0.52, h * 0.08, maxD * 0.66);
      gTop.addColorStop(0, `rgba(255, 248, 224, ${(0.82 * strength).toFixed(3)})`);
      gTop.addColorStop(0.38, `rgba(255, 206, 122, ${(0.44 * strength).toFixed(3)})`);
      gTop.addColorStop(0.75, `rgba(255, 152, 74, ${(0.14 * strength).toFixed(3)})`);
      gTop.addColorStop(1, 'rgba(255, 152, 74, 0)');
      ctx.fillStyle = gTop;
      ctx.fillRect(0, 0, w, h);
    } else {
      // warm-left (EXPIRED 過期底片預設漏光)
      const g1 = ctx.createLinearGradient(0, 0, w * 0.34, 0);
      g1.addColorStop(0, `rgba(248, 78, 24, ${(0.52 * strength).toFixed(3)})`);
      g1.addColorStop(0.42, `rgba(255, 138, 48, ${(0.22 * strength).toFixed(3)})`);
      g1.addColorStop(1, 'rgba(255, 138, 48, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w * 0.36, h);

      const g2 = ctx.createRadialGradient(w * 0.04, h * 0.14, 0, w * 0.06, h * 0.16, maxD * 0.42);
      g2.addColorStop(0, `rgba(255, 196, 86, ${(0.38 * strength).toFixed(3)})`);
      g2.addColorStop(0.5, `rgba(240, 88, 32, ${(0.16 * strength).toFixed(3)})`);
      g2.addColorStop(1, 'rgba(240, 88, 32, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);

      const g3 = ctx.createRadialGradient(w * 0.98, h * 0.88, 0, w * 0.96, h * 0.86, maxD * 0.26);
      g3.addColorStop(0, `rgba(235, 72, 28, ${(0.22 * strength).toFixed(3)})`);
      g3.addColorStop(1, 'rgba(235, 72, 28, 0)');
      ctx.fillStyle = g3;
      ctx.fillRect(0, 0, w, h);
    }

    ctx.restore();
  }

  // =========================================================
  // 90s 石英日期章（直接對齊相紙最終相片顯示框，絕不被切半！）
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

  function maybeStampInRect(ctx, rx, ry, rw, rh) {
    if (!state.dateStamp || !state.dateText.trim()) return;
    drawQuartzDateStampInRect(ctx, rx, ry, rw, rh, state.dateText.trim());
  }

  function drawQuartzDateStampInRect(ctx, rx, ry, rw, rh, text) {
    const shortSide = Math.min(rw, rh);
    const charH = Math.max(11, shortSide * 0.034);
    const charW = charH * 0.56;
    const gap = charH * 0.24;
    const chars = text.toUpperCase().split('');

    let totalW = 0;
    chars.forEach((ch) => {
      if (ch === ' ') totalW += charW * 0.65;
      else if (ch === "'" || ch === '.' || ch === '-' || ch === '/') totalW += charW * 0.42;
      else totalW += charW + gap;
    });

    const marginR = rw * 0.048;
    const marginB = rh * 0.048;
    const startX = rx + rw - marginR - totalW;
    const startY = ry + rh - marginB - charH;

    const passes = [
      { color: 'rgba(255, 58, 12, 0.48)', width: Math.max(2.0, charH * 0.19), blur: charH * 0.28 },
      { color: 'rgba(255, 168, 72, 0.92)', width: Math.max(1.1, charH * 0.095), blur: charH * 0.05 }
    ];

    ctx.save();
    // 嚴格裁切保護：只繪製在最終顯示框內
    ctx.beginPath();
    ctx.rect(rx, ry, rw, rh);
    ctx.clip();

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
    ctx.restore();
  }

  // =========================================================
  // 共通紙紋、焦點裁切與排版工具
  // =========================================================
  const paperTileCache = new Map();
  function fillPaperTexture(ctx, w, h, hexColor, strength) {
    const key = `${hexColor}|${strength}`;
    let tile = paperTileCache.get(key);
    if (!tile) {
      tile = document.createElement('canvas');
      tile.width = 128;
      tile.height = 128;
      const tctx = tile.getContext('2d', { willReadFrequently: true });
      tctx.fillStyle = hexColor;
      tctx.fillRect(0, 0, 128, 128);
      const pData = tctx.getImageData(0, 0, 128, 128);
      const d = pData.data;
      let s = 4242;
      for (let i = 0; i < d.length; i += 4) {
        s = (s * 1664525 + 1013904223) | 0;
        const n = (((s >>> 24) & 0xff) / 255 - 0.5) * strength;
        d[i] = clamp(d[i] + n, 0, 255);
        d[i + 1] = clamp(d[i + 1] + n, 0, 255);
        d[i + 2] = clamp(d[i + 2] + n, 0, 255);
      }
      tctx.putImageData(pData, 0, 0);
      paperTileCache.set(key, tile);
    }
    const pat = ctx.createPattern(tile, 'repeat');
    ctx.fillStyle = pat || hexColor;
    ctx.fillRect(0, 0, w, h);
  }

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
      ? '"IBM Plex Mono", "Roboto Mono", "SFMono-Regular", Menlo, Consolas, "Noto Sans TC", monospace'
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
  // 各款相紙渲染（全部回傳 { canvas, meta } 且於最終顯示框補蓋日期章）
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
    maybeStampInRect(ctx, padSide, padTop, pw, ph);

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
      const customNote = resolveTextField(state.paperNote, '');
      const leftText = film.label;
      const rightText = customNote ? `${customNote}   ${dateStr}` : dateStr;
      const textY = padTop + ph + padBottom * 0.54;

      ctx.textAlign = 'left';
      drawSpacedText(ctx, leftText, padSide, textY, fontSize * fMeta.trackSub, pw * 0.48);
      ctx.textAlign = 'right';
      drawSpacedText(ctx, rightText, out.width - padSide, textY, fontSize * (fMeta.trackSub * 0.8), pw * 0.48);
    }

    return {
      canvas: out,
      meta: { canvasW: out.width, canvasH: out.height, photoRect: { x: padSide, y: padTop, w: pw, h: ph }, collageRects: [] }
    };
  }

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
    maybeStampInRect(ctx, padX, padY, pw, ph);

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

    return {
      canvas: out,
      meta: { canvasW: out.width, canvasH: out.height, photoRect: { x: padX, y: padY, w: pw, h: ph }, collageRects: [] }
    };
  }

  function wrapVinylObiCover(photoCanvas, film) {
    const size = Math.min(photoCanvas.width, photoCanvas.height);
    const out = document.createElement('canvas');
    out.width = size;
    out.height = size;
    const ctx = out.getContext('2d');

    const obiW = Math.round(size * 0.175);
    const artW = size - obiW;

    // 支援使用者手指拖曳微調裁切焦點（state.mainFx, state.mainFy）
    drawCoverRect(ctx, photoCanvas, obiW, 0, artW, size, state.mainFx, state.mainFy, 1);
    // 在最終可見的封面右側區域壓上日期章（絕不被側標或裁切切斷！）
    maybeStampInRect(ctx, obiW, 0, artW, size);

    const obiThemes = {
      dark:      { bg: '#181a19', ink: '#ece8dc', sub: '#9e9a8f', accent: '#d9532f', line: 'rgba(236,232,220,0.18)', seam: 'rgba(255,255,255,0.12)' },
      cream:     { bg: '#efeae0', ink: '#1b1c1b', sub: '#6f6b62', accent: '#0b5d44', line: 'rgba(27,28,27,0.16)', seam: 'rgba(27,28,27,0.14)' },
      fuji:      { bg: '#0b5d44', ink: '#f2eee4', sub: '#bad3c8', accent: '#e87643', line: 'rgba(242,238,228,0.22)', seam: 'rgba(242,238,228,0.18)' },
      vermilion: { bg: '#9e2a22', ink: '#f5eee3', sub: '#e6beb4', accent: '#e2b554', line: 'rgba(245,238,227,0.24)', seam: 'rgba(245,238,227,0.20)' },
      indigo:    { bg: '#1b2b40', ink: '#ece8df', sub: '#9db2c8', accent: '#df7d3a', line: 'rgba(236,232,223,0.20)', seam: 'rgba(236,232,223,0.16)' }
    };
    const th = obiThemes[state.albumObi] || obiThemes.dark;

    const obiBuf = document.createElement('canvas');
    obiBuf.width = obiW;
    obiBuf.height = size;
    fillPaperTexture(obiBuf.getContext('2d'), obiW, size, th.bg, 5);
    ctx.drawImage(obiBuf, 0, 0);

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

    const title = resolveTextField(state.albumTitle, film.name);
    const artist = resolveTextField(state.albumArtist, film.label);
    const bodyTop = size * 0.145;
    const bodyBot = size * 0.815;
    const bodyH = bodyBot - bodyTop;

    const titleSize = Math.max(14, Math.round(size * 0.031));
    const artistSize = Math.max(10, Math.round(size * 0.018));

    if (title) {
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

    }
    if (artist) {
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

    return {
      canvas: out,
      meta: { canvasW: out.width, canvasH: out.height, photoRect: { x: obiW, y: 0, w: artW, h: size }, collageRects: [] }
    };
  }

  function wrapLyricPostcard(photoCanvas, film) {
    const pw = photoCanvas.width;
    const ph = photoCanvas.height;
    const base = Math.min(pw, ph);
    const fMeta = getActiveFont();

    const lyricBlank = isBlankOverride(state.lyricBody);
    const songBlank = isBlankOverride(state.lyricSong);
    const artistBlank = isBlankOverride(state.lyricArtist);
    const rawLyric = state.lyricBody.trim();
    const lyricLines = rawLyric
      ? rawLyric.split(/\s*\/\s*/).filter(Boolean).slice(0, 2)
      : [];
    const song = resolveTextField(state.lyricSong, '');
    const artist = resolveTextField(state.lyricArtist, '');

    if (state.lyricVertical) {
      const pad = Math.round(base * 0.064);
      const rightCol = Math.round(base * 0.30);
      const out = document.createElement('canvas');
      out.width = pw + pad * 2 + rightCol;
      out.height = ph + pad * 2;
      const ctx = out.getContext('2d');

      fillPaperTexture(ctx, out.width, out.height, '#f6f3ec', 5);
      ctx.drawImage(photoCanvas, pad, pad);
      maybeStampInRect(ctx, pad, pad, pw, ph);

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
      } else if (!lyricBlank) {
        const fallbackTitle = song || (songBlank ? '' : film.name);
        if (fallbackTitle) drawVerticalTextColumn(ctx, fallbackTitle, colRightX, pad + lyricSize * 0.9, stepY, maxColH);
      }

      const metaSize = Math.max(9, Math.round(base * 0.015));
      const rightEdge = out.width - pad;
      const botY = pad + ph;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'alphabetic';

      ctx.fillStyle = '#8b857a';
      ctx.font = makeFontStr(400, metaSize, true);
      drawSpacedText(ctx, formatPaperDate(state.dateText), rightEdge, botY, metaSize * 0.10, rightCol);

      const creditJoined = [song ? `「${song}」` : '', artist].filter(Boolean).join(' ');
      const creditLine = creditJoined || ((songBlank || artistBlank) ? '' : film.label);
      ctx.fillStyle = '#4e4a43';
      ctx.font = makeFontStr(fMeta.weightSub, metaSize * 1.05, false);
      drawSpacedText(ctx, creditLine, rightEdge, botY - metaSize * 1.85, metaSize * 0.08, rightCol * 1.05);

      return {
        canvas: out,
        meta: { canvasW: out.width, canvasH: out.height, photoRect: { x: pad, y: pad, w: pw, h: ph }, collageRects: [] }
      };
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
    maybeStampInRect(ctx, padSide, padTop, pw, ph);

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
    } else if (!lyricBlank) {
      const fallbackTitle = song || (songBlank ? '' : film.name);
      if (fallbackTitle) {
        ctx.fillStyle = '#2b2925';
        ctx.font = makeFontStr(fMeta.weightTitle, lyricSize * 1.05, false);
        drawSpacedText(ctx, fallbackTitle, padSide, blockTop + lyricSize * 0.4, lyricSize * fMeta.trackTitle, pw * 0.9);
      }
    }

    const creditY = padTop + ph + padBottom * 0.80;
    const creditParts = [];
    if (song) creditParts.push(`「${song}」`);
    if (artist) creditParts.push(artist);
    const creditTxt = creditParts.length > 0
      ? creditParts.join('  —  ')
      : ((songBlank || artistBlank) ? '' : `${film.label}  ·  ${formatPaperDate(state.dateText)}`);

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

    return {
      canvas: out,
      meta: { canvasW: out.width, canvasH: out.height, photoRect: { x: padSide, y: padTop, w: pw, h: ph }, collageRects: [] }
    };
  }


  // =========================================================
  // 親筆手寫板 v3.5（橫寫信紙 640x280 / 直寫信箋 360x520；嚴格等比縮放零壓縮）
  // =========================================================
  const INK_PALETTE = {
    navy:     { main: '#1f334a', sub: '#506275', stamp: '#2c4259', rule: 'rgba(31, 51, 74, 0.14)' },
    graphite: { main: '#333431', sub: '#6b6c67', stamp: '#4a4b47', rule: 'rgba(51, 52, 49, 0.14)' },
    sepia:    { main: '#4f3728', sub: '#7d6554', stamp: '#6e4730', rule: 'rgba(79, 55, 40, 0.15)' }
  };

  function getPostcardInk() {
    return INK_PALETTE[state.pcInk] || INK_PALETTE.navy;
  }

  function getActiveHandStrokes() {
    return state.handPadOrient === 'vert' ? state.handStrokesVert : state.handStrokesHoriz;
  }

  function setHandPadOrientation(orient) {
    state.handPadOrient = orient === 'vert' ? 'vert' : 'horiz';
    const dim = HAND_DIMS[state.handPadOrient];
    if (elHandPadCanvas) {
      elHandPadCanvas.width = dim.w;
      elHandPadCanvas.height = dim.h;
    }
    if (elHandPadCanvasWrap) {
      elHandPadCanvasWrap.classList.toggle('horiz-mode', state.handPadOrient === 'horiz');
      elHandPadCanvasWrap.classList.toggle('vert-mode', state.handPadOrient === 'vert');
    }
    document.querySelectorAll('.seg-btn[data-hdir]').forEach((b) => {
      b.classList.toggle('active', b.dataset.hdir === state.handPadOrient);
    });
    if (elHandPadTitle) {
      elHandPadTitle.textContent = state.handPadOrient === 'vert' ? '直寫信箋' : '橫寫信紙';
    }
    if (elHandPadPlaceholder) {
      elHandPadPlaceholder.textContent = state.handPadOrient === 'vert'
        ? '由右至左書寫留言或簽名'
        : '在此書寫留言或簽名';
    }
    if (elHandPadHint) {
      elHandPadHint.textContent = state.handPadOrient === 'vert' ? '由右至左直寫' : '橫寫信紙';
    }
    redrawHandPadCanvas();
  }

  function updateHandStrokeStatus() {
    const hN = state.handStrokesHoriz.length;
    const vN = state.handStrokesVert.length;
    const curN = getActiveHandStrokes().length;

    if (state.pcDir === 'vert') {
      if (vN > 0) {
        elHandStrokeStatus.textContent = `直寫筆跡 ${vN} 筆`;
      } else if (hN > 0) {
        elHandStrokeStatus.textContent = '已套用橫寫簽名';
      } else {
        elHandStrokeStatus.textContent = '尚未手寫';
      }
    } else {
      if (hN > 0) {
        elHandStrokeStatus.textContent = `橫寫筆跡 ${hN} 筆`;
      } else if (vN > 0) {
        elHandStrokeStatus.textContent = '已套用直寫筆跡';
      } else {
        elHandStrokeStatus.textContent = '尚未手寫';
      }
    }

    elClearHandQuickBtn.classList.toggle('hidden', (hN + vN) === 0);
    if (elHandPadPlaceholder) {
      elHandPadPlaceholder.classList.toggle('hidden', curN > 0);
    }
  }

  // 嚴格等比縮放渲染筆跡（依原始手寫板比例 srcW:srcH 做 contain 適配，徹底杜絕壓扁或拉長！）
  function renderStrokesFit(ctx, strokes, srcW, srcH, rx, ry, rw, rh, inkHex, alignX, alignY) {
    if (!strokes || strokes.length === 0 || rw <= 0 || rh <= 0) return;

    const scale = Math.min(rw / srcW, rh / srcH);
    const fitW = srcW * scale;
    const fitH = srcH * scale;
    const ax = alignX !== undefined ? alignX : 0.5;
    const ay = alignY !== undefined ? alignY : 0.5;
    const ox = rx + (rw - fitW) * ax;
    const oy = ry + (rh - fitH) * ay;

    // 筆尖粗細同步依等比尺度縮放，確保預覽與高解析沖印手感一致
    const baseThick = Math.max(1.2, Math.min(srcW, srcH) * 0.0145 * scale);

    ctx.save();
    ctx.strokeStyle = inkHex;
    ctx.fillStyle = inkHex;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    strokes.forEach((stroke) => {
      const pts = stroke.pts;
      if (!pts || pts.length === 0) return;
      const mult = stroke.wFactor || 1;

      if (pts.length === 1) {
        const px = ox + pts[0].x * fitW;
        const py = oy + pts[0].y * fitH;
        ctx.beginPath();
        ctx.arc(px, py, baseThick * mult * 0.65, 0, Math.PI * 2);
        ctx.fill();
        return;
      }

      for (let i = 1; i < pts.length; i++) {
        const p0 = pts[i - 1];
        const p1 = pts[i];
        const x0 = ox + p0.x * fitW;
        const y0 = oy + p0.y * fitH;
        const x1 = ox + p1.x * fitW;
        const y1 = oy + p1.y * fitH;

        const prevMidX = i === 1 ? x0 : ox + ((pts[i - 2].x + p0.x) * 0.5) * fitW;
        const prevMidY = i === 1 ? y0 : oy + ((pts[i - 2].y + p0.y) * 0.5) * fitH;
        const midX = (x0 + x1) * 0.5;
        const midY = (y0 + y1) * 0.5;

        const pressure = p1.p !== undefined ? p1.p : 1;
        ctx.lineWidth = Math.max(0.9, baseThick * mult * pressure);
        ctx.beginPath();
        ctx.moveTo(prevMidX, prevMidY);
        ctx.quadraticCurveTo(x0, y0, midX, midY);
        ctx.stroke();
      }
    });
    ctx.restore();
  }

  function redrawHandPadCanvas() {
    if (!elHandPadCanvas) return;
    const dim = HAND_DIMS[state.handPadOrient];
    const ctx = elHandPadCanvas.getContext('2d');
    ctx.clearRect(0, 0, dim.w, dim.h);
    renderStrokesFit(
      ctx,
      getActiveHandStrokes(),
      dim.w, dim.h,
      0, 0, dim.w, dim.h,
      getPostcardInk().main,
      0.5, 0.5
    );
    updateHandStrokeStatus();
  }

  function setupHandwritingPad() {
    let drawing = false;
    let curStroke = null;
    let lastTime = 0;

    const openPad = () => {
      haptic(8);
      // 打開時自動對應目前明信片方向（橫版開橫寫、直排開直寫）
      setHandPadOrientation(state.pcDir);
      elHandPadSheet.classList.remove('hidden');
      elHandPadSheet.setAttribute('aria-hidden', 'false');
      redrawHandPadCanvas();
    };
    const closePad = () => {
      elHandPadSheet.classList.add('hidden');
      elHandPadSheet.setAttribute('aria-hidden', 'true');
      updateHandStrokeStatus();
      scheduleRender(false);
    };

    elOpenHandPadBtn.addEventListener('click', openPad);
    elHandPadBackdrop.addEventListener('click', closePad);
    elHandPadCloseBtn.addEventListener('click', closePad);
    elHandApplyBtn.addEventListener('click', () => {
      haptic(10);
      const count = getActiveHandStrokes().length;
      closePad();
      if (count > 0) showToast('已套用筆跡');
    });

    elClearHandQuickBtn.addEventListener('click', () => {
      haptic(6);
      if (state.pcDir === 'vert') state.handStrokesVert = [];
      else state.handStrokesHoriz = [];
      redrawHandPadCanvas();
      scheduleRender(false);
      showToast('已清除筆跡');
    });

    elHandUndoBtn.addEventListener('click', () => {
      haptic(5);
      getActiveHandStrokes().pop();
      redrawHandPadCanvas();
    });

    elHandClearBtn.addEventListener('click', () => {
      haptic(6);
      if (state.handPadOrient === 'vert') state.handStrokesVert = [];
      else state.handStrokesHoriz = [];
      redrawHandPadCanvas();
    });

    document.querySelectorAll('.seg-btn[data-hdir]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(6);
        setHandPadOrientation(btn.dataset.hdir);
      });
    });

    document.querySelectorAll('.seg-btn[data-penw]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(5);
        document.querySelectorAll('.seg-btn[data-penw]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.handPenWidth = btn.dataset.penw;
      });
    });

    const getNormPt = (e) => {
      const rect = elHandPadCanvas.getBoundingClientRect();
      return {
        x: clamp((e.clientX - rect.left) / Math.max(1, rect.width), 0, 1),
        y: clamp((e.clientY - rect.top) / Math.max(1, rect.height), 0, 1)
      };
    };

    const penFactor = () => state.handPenWidth === 'bold' ? 1.85 : state.handPenWidth === 'med' ? 1.3 : 0.85;

    elHandPadCanvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      elHandPadCanvas.setPointerCapture && elHandPadCanvas.setPointerCapture(e.pointerId);
      drawing = true;
      const pt = getNormPt(e);
      lastTime = performance.now();
      curStroke = { wFactor: penFactor(), pts: [{ x: pt.x, y: pt.y, p: 1.05 }] };
      getActiveHandStrokes().push(curStroke);
      redrawHandPadCanvas();
    });

    elHandPadCanvas.addEventListener('pointermove', (e) => {
      if (!drawing || !curStroke) return;
      e.preventDefault();
      const pt = getNormPt(e);
      const prev = curStroke.pts[curStroke.pts.length - 1];
      const dist = Math.hypot(pt.x - prev.x, pt.y - prev.y);
      if (dist < 0.0035) return;
      const now = performance.now();
      const dt = Math.max(6, now - lastTime);
      lastTime = now;
      const vel = dist / dt;
      const p = clamp(1.25 - vel * 110, 0.58, 1.25);
      curStroke.pts.push({ x: pt.x, y: pt.y, p });
      redrawHandPadCanvas();
    });

    const finishStroke = () => {
      drawing = false;
      curStroke = null;
    };
    elHandPadCanvas.addEventListener('pointerup', finishStroke);
    elHandPadCanvas.addEventListener('pointercancel', finishStroke);
  }

  // =========================================================
  // 4B. 手寫字明信片相紙（橫版郵戳 / 直排書信，等比不壓縮筆跡＋10款繁中字型）
  // =========================================================
  function drawMinimalPostmark(ctx, cx, cy, r, placeText, dateStr, inkColor) {
    ctx.save();
    ctx.strokeStyle = inkColor;
    ctx.fillStyle = inkColor;
    ctx.globalAlpha = 0.58;
    ctx.lineWidth = Math.max(1, r * 0.055);

    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.lineWidth = Math.max(0.8, r * 0.028);
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
    ctx.stroke();

    const barY1 = cy - r * 0.24;
    const barY2 = cy + r * 0.24;
    const chord = Math.sqrt(Math.max(0, r * r * 0.84 * 0.84 - r * r * 0.24 * 0.24));
    ctx.beginPath();
    ctx.moveTo(cx - chord, barY1);
    ctx.lineTo(cx + chord, barY1);
    ctx.moveTo(cx - chord, barY2);
    ctx.lineTo(cx + chord, barY2);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const topLabel = (placeText === undefined || placeText === null ? 'DARKROOM' : placeText).toUpperCase().slice(0, 10);
    const fTop = Math.max(7, Math.round(r * 0.24));
    const fMid = Math.max(7, Math.round(r * 0.26));

    ctx.font = makeFontStr(600, fTop, true);
    ctx.fillText(topLabel, cx, cy - r * 0.50, r * 1.25);

    ctx.font = makeFontStr(600, fMid, true);
    ctx.fillText(dateStr, cx, cy + r * 0.02, r * 1.45);

    ctx.font = makeFontStr(500, fTop * 0.85, true);
    ctx.fillText('POST', cx, cy + r * 0.52, r * 1.1);

    ctx.lineWidth = Math.max(0.8, r * 0.032);
    for (let k = -1; k <= 1; k++) {
      const wy = cy + k * r * 0.24;
      ctx.beginPath();
      ctx.moveTo(cx + r * 1.12, wy);
      ctx.quadraticCurveTo(cx + r * 1.38, wy - r * 0.09, cx + r * 1.62, wy);
      ctx.quadraticCurveTo(cx + r * 1.86, wy + r * 0.09, cx + r * 2.08, wy);
      ctx.stroke();
    }
    ctx.restore();
  }

  function wrapHandwrittenPostcard(photoCanvas, film) {
    const pw = photoCanvas.width;
    const ph = photoCanvas.height;
    const base = Math.min(pw, ph);
    const ink = getPostcardInk();
    const fMeta = getActiveFont();

    const msgBlank = isBlankOverride(state.pcMsg);
    const signBlank = isBlankOverride(state.pcSign);
    const rawMsg = state.pcMsg.trim();
    const msgLines = rawMsg ? rawMsg.split(/\s*\/\s*/).filter(Boolean).slice(0, 3) : [];
    const signTxt = resolveTextField(state.pcSign, '');
    const placeTxt = resolveTextField(state.pcPlace, film.code);
    const dateStr = formatPaperDate(state.dateText);

    if (state.pcDir === 'vert') {
      // 日系直排書信明信片：右側信箋寬度確保直寫手記與直排文字舒展不壓迫
      const pad = Math.round(base * 0.058);
      const colW = Math.round(Math.max(base * 0.42, ph * 0.34));
      const out = document.createElement('canvas');
      out.width = pw + pad * 2 + colW;
      out.height = ph + pad * 2;
      const ctx = out.getContext('2d');

      fillPaperTexture(ctx, out.width, out.height, '#f5f1e6', 6);
      ctx.drawImage(photoCanvas, pad, pad);
      maybeStampInRect(ctx, pad, pad, pw, ph);

      ctx.strokeStyle = 'rgba(28, 26, 22, 0.10)';
      ctx.lineWidth = Math.max(1, base * 0.0014);
      ctx.strokeRect(pad, pad, pw, ph);

      const zoneX = pad + pw + Math.round(pad * 0.68);
      const zoneW = out.width - zoneX - pad;
      const writeTop = pad + ph * 0.04;
      const writeH = ph * 0.72;

      // 極細直排信箋三欄隔線
      ctx.strokeStyle = ink.rule;
      ctx.lineWidth = Math.max(0.8, base * 0.001);
      const cols = 3;
      const colStep = zoneW / cols;
      for (let i = 0; i < cols; i++) {
        const lx = zoneX + colStep * i;
        ctx.beginPath();
        ctx.moveTo(lx, writeTop);
        ctx.lineTo(lx, writeTop + writeH);
        ctx.stroke();
      }

      // 寫入打字手記（直排從右向左）
      if (msgLines.length > 0) {
        const mSize = Math.max(13, Math.round(base * 0.026));
        ctx.fillStyle = ink.main;
        ctx.font = makeFontStr(fMeta.weightSub, mSize, false);
        msgLines.forEach((line, i) => {
          const cx = zoneX + zoneW - colStep * (i + 0.5);
          drawVerticalTextColumn(ctx, line, cx, writeTop + mSize * 0.9, mSize * 1.32, writeH * 0.92);
        });
      }

      // 疊入親筆手寫向量筆跡（優先直寫信箋筆跡，若僅有橫寫筆跡則等比不壓縮置於下方當簽名）
      if (state.handStrokesVert.length > 0) {
        const hasTyped = msgLines.length > 0;
        const hX = zoneX;
        const hY = hasTyped ? writeTop + writeH * 0.44 : writeTop;
        const hW = hasTyped ? zoneW * 0.66 : zoneW;
        const hH = hasTyped ? writeH * 0.56 : writeH;
        renderStrokesFit(ctx, state.handStrokesVert, HAND_DIMS.vert.w, HAND_DIMS.vert.h, hX, hY, hW, hH, ink.main, hasTyped ? 0 : 1, 0);
      } else if (state.handStrokesHoriz.length > 0) {
        // 橫寫筆跡在直排明信片中嚴格等比縮放，絕不壓扁！
        const sigY = writeTop + writeH * 0.66;
        const sigH = writeH * 0.34;
        renderStrokesFit(ctx, state.handStrokesHoriz, HAND_DIMS.horiz.w, HAND_DIMS.horiz.h, zoneX, sigY, zoneW, sigH, ink.main, 0.5, 0.5);
      }

      // 右下角極簡郵戳與落款
      const pmR = Math.round(base * 0.044);
      drawMinimalPostmark(ctx, zoneX + pmR * 1.08, pad + ph - pmR * 1.05, pmR, placeTxt, dateStr, ink.stamp);

      const metaSize = Math.max(9, Math.round(base * 0.016));
      ctx.textAlign = 'right';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = ink.main;
      ctx.font = makeFontStr(fMeta.weightTitle, metaSize * 1.15, false);
      drawSpacedText(ctx, signTxt || (signBlank ? '' : film.name), out.width - pad, pad + ph - metaSize * 1.5, metaSize * 0.08, zoneW * 0.65);

      ctx.fillStyle = ink.sub;
      ctx.font = makeFontStr(400, metaSize * 0.85, true);
      drawSpacedText(ctx, dateStr, out.width - pad, pad + ph, metaSize * 0.08, zoneW * 0.65);

      return {
        canvas: out,
        meta: { canvasW: out.width, canvasH: out.height, photoRect: { x: pad, y: pad, w: pw, h: ph }, collageRects: [] }
      };
    }

    // 橫版郵戳明信片
    const padSide = Math.round(base * 0.062);
    const padTop = padSide;
    const padBottom = Math.round(base * 0.34);

    const out = document.createElement('canvas');
    out.width = pw + padSide * 2;
    out.height = ph + padTop + padBottom;
    const ctx = out.getContext('2d');

    fillPaperTexture(ctx, out.width, out.height, '#f5f1e6', 6);
    ctx.drawImage(photoCanvas, padSide, padTop);
    maybeStampInRect(ctx, padSide, padTop, pw, ph);

    ctx.strokeStyle = 'rgba(28, 26, 22, 0.10)';
    ctx.lineWidth = Math.max(1, base * 0.0014);
    ctx.strokeRect(padSide, padTop, pw, ph);

    const areaTop = padTop + ph + Math.round(padBottom * 0.13);
    const areaH = padBottom - Math.round(padBottom * 0.24);
    const splitX = padSide + Math.round(pw * 0.67);

    // 左側三道極淡信箋行線（與橫寫手寫板 30% / 58% / 86% 對齊）
    const noteW = splitX - padSide - Math.round(base * 0.036);
    ctx.strokeStyle = ink.rule;
    ctx.lineWidth = Math.max(0.8, base * 0.0011);
    const lineYs = [
      areaTop + areaH * 0.30,
      areaTop + areaH * 0.58,
      areaTop + areaH * 0.86
    ];
    lineYs.forEach((ly) => {
      ctx.beginPath();
      ctx.moveTo(padSide, ly);
      ctx.lineTo(padSide + noteW, ly);
      ctx.stroke();
    });

    // 打字手寫留言
    const msgSize = Math.max(13, Math.round(base * 0.0255));
    ctx.fillStyle = ink.main;
    ctx.font = makeFontStr(fMeta.weightSub, msgSize, false);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';

    const hasAnyHand = state.handStrokesHoriz.length > 0 || state.handStrokesVert.length > 0;
    if (msgLines.length > 0) {
      msgLines.forEach((line, idx) => {
        drawSpacedText(ctx, line, padSide + 2, lineYs[idx] - Math.max(4, msgSize * 0.24), msgSize * 0.08, noteW - 4);
      });
    } else if (!hasAnyHand && !msgBlank) {
      ctx.fillStyle = ink.sub;
      drawSpacedText(ctx, film.name, padSide + 2, lineYs[0] - Math.max(4, msgSize * 0.24), msgSize * 0.10, noteW - 4);
    }

    // 親筆手寫向量筆跡（嚴格等比縮放，絕不拉扯壓扁！）
    if (state.handStrokesHoriz.length > 0) {
      const hasTyped = msgLines.length > 0;
      const hx = padSide;
      const hy = hasTyped ? areaTop + areaH * 0.38 : areaTop;
      const hw = noteW;
      const hh = hasTyped ? areaH * 0.60 : areaH;
      renderStrokesFit(ctx, state.handStrokesHoriz, HAND_DIMS.horiz.w, HAND_DIMS.horiz.h, hx, hy, hw, hh, ink.main, 0, 0.5);
    } else if (state.handStrokesVert.length > 0) {
      renderStrokesFit(ctx, state.handStrokesVert, HAND_DIMS.vert.w, HAND_DIMS.vert.h, padSide, areaTop, noteW, areaH, ink.main, 0.5, 0.5);
    }

    // 中央極細垂直分隔線
    ctx.strokeStyle = ink.rule;
    ctx.beginPath();
    ctx.moveTo(splitX, areaTop + areaH * 0.08);
    ctx.lineTo(splitX, areaTop + areaH * 0.92);
    ctx.stroke();

    // 右側極簡郵票框＋圓形郵戳＋署名
    const rightX = splitX + Math.round(base * 0.032);
    const rightW = out.width - padSide - rightX;
    const stampW = Math.min(Math.round(rightW * 0.38), Math.round(areaH * 0.46));
    const stampH = Math.round(stampW * 1.18);
    const stampX = out.width - padSide - stampW;
    const stampY = areaTop + Math.round(areaH * 0.04);

    ctx.save();
    ctx.strokeStyle = ink.sub;
    ctx.globalAlpha = 0.42;
    ctx.lineWidth = Math.max(0.9, base * 0.0012);
    ctx.setLineDash([Math.max(2.5, base * 0.004), Math.max(2.5, base * 0.004)]);
    ctx.strokeRect(stampX, stampY, stampW, stampH);
    ctx.restore();

    ctx.fillStyle = ink.sub;
    ctx.globalAlpha = 0.55;
    const stLbl = Math.max(7, Math.round(base * 0.011));
    ctx.font = makeFontStr(500, stLbl, true);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('35MM', stampX + stampW / 2, stampY + stampH * 0.42);
    ctx.fillText('AIR', stampX + stampW / 2, stampY + stampH * 0.62);
    ctx.globalAlpha = 1;

    const pmR = Math.min(Math.round(areaH * 0.25), Math.round(rightW * 0.22));
    drawMinimalPostmark(
      ctx,
      rightX + pmR * 1.05,
      stampY + stampH * 0.54,
      pmR,
      placeTxt,
      dateStr,
      ink.stamp
    );

    const signSize = Math.max(10, Math.round(base * 0.0185));
    const tinySize = Math.max(8, Math.round(base * 0.0125));
    ctx.textAlign = 'right';
    ctx.textBaseline = 'alphabetic';
    if (signTxt) {
      ctx.fillStyle = ink.main;
      ctx.font = makeFontStr(fMeta.weightTitle, signSize, false);
      drawSpacedText(ctx, `— ${signTxt}`, out.width - padSide, areaTop + areaH * 0.78, signSize * 0.08, rightW);
    }
    ctx.fillStyle = ink.sub;
    ctx.font = makeFontStr(400, tinySize, true);
    drawSpacedText(ctx, `${film.label} · ${dateStr}`, out.width - padSide, areaTop + areaH * 0.94, tinySize * 0.08, rightW);

    return {
      canvas: out,
      meta: { canvasW: out.width, canvasH: out.height, photoRect: { x: padSide, y: padTop, w: pw, h: ph }, collageRects: [] }
    };
  }

  function wrapCollageSheet(gradedMain, gradedSlots, film, isHighRes) {
    const isDark = state.collageBg === 'dark';
    const bgHex = isDark ? '#151716' : '#f3f0e8';
    const inkMain = isDark ? '#dedad0' : '#4a4740';
    const inkSub = isDark ? '#8e8a80' : '#7f7a70';
    const borderStroke = isDark ? 'rgba(255,255,255,0.09)' : 'rgba(28,26,22,0.10)';

    const unit = isHighRes ? 1800 : (state.isDraft ? 540 : 960);
    let outW, outH, slots;
    const pad = Math.round(unit * 0.055);
    const gap = Math.round(unit * 0.024);
    const footH = Math.round(unit * 0.095);

    if (state.collageLayout === '2up') {
      const cellW = Math.round(unit * 0.48);
      const cellH = Math.round(cellW * 1.25);
      outW = pad * 2 + cellW * 2 + gap;
      outH = pad + cellH + footH;
      slots = [
        { x: pad, y: pad, w: cellW, h: cellH, fx: 0.42, fy: 0.5, z: 1.0 },
        { x: pad + cellW + gap, y: pad, w: cellW, h: cellH, fx: 0.62, fy: 0.46, z: 1.38 }
      ];
    } else if (state.collageLayout === '3strip') {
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
      const slotMeta = state.slots[idx];
      const ownCanvas = gradedSlots[idx];
      if (ownCanvas) {
        const fx = slotMeta ? slotMeta.fx : 0.5;
        const fy = slotMeta ? slotMeta.fy : 0.5;
        drawCoverRect(ctx, ownCanvas, slot.x, slot.y, slot.w, slot.h, fx, fy, 1);
      } else if (slotMeta && slotMeta.isClone) {
        drawCoverRect(ctx, gradedMain, slot.x, slot.y, slot.w, slot.h, slotMeta.fx, slotMeta.fy, 1.15);
      } else {
        drawCoverRect(ctx, gradedMain, slot.x, slot.y, slot.w, slot.h, slot.fx, slot.fy, slot.z);
      }

      ctx.strokeStyle = borderStroke;
      ctx.lineWidth = Math.max(1, unit * 0.0014);
      ctx.strokeRect(slot.x, slot.y, slot.w, slot.h);

      if (idx === slots.length - 1) {
        maybeStampInRect(ctx, slot.x, slot.y, slot.w, slot.h);
      }

      if (state.collageLayout !== '3strip') {
        ctx.fillStyle = inkSub;
        ctx.font = makeFontStr(500, numSize, true);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'bottom';
        ctx.fillText(`0${idx + 1}`, slot.x, slot.y - Math.max(3, gap * 0.2));
      }
    });

    const fMeta = getActiveFont();
    const footSize = Math.max(11, Math.round(unit * 0.0185));
    const footY = outH - footH * 0.46;
    ctx.textBaseline = 'middle';

    const leftTxt = resolveTextField(state.collageTitle, film.label);
    const rightTxt = `${film.code}  ·  ${formatPaperDate(state.dateText)}`;

    ctx.fillStyle = inkMain;
    ctx.font = makeFontStr(fMeta.weightTitle, footSize, false);
    ctx.textAlign = 'left';
    drawSpacedText(ctx, leftTxt, pad, footY, footSize * fMeta.trackTitle, (outW - pad * 2) * 0.56);

    ctx.fillStyle = inkSub;
    ctx.font = makeFontStr(fMeta.weightSub, footSize * 0.92, true);
    ctx.textAlign = 'right';
    drawSpacedText(ctx, rightTxt, outW - pad, footY, footSize * 0.09, (outW - pad * 2) * 0.42);

    return {
      canvas: out,
      meta: { canvasW: outW, canvasH: outH, photoRect: slots[0], collageRects: slots }
    };
  }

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
    maybeStampInRect(ctx, padX, photoY, pw, ph);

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

    const fromTxt = resolveTextField(state.ticketFrom, 'TPE').toUpperCase();
    const toTxt = resolveTextField(state.ticketTo, 'KIX').toUpperCase();
    const noTxt = resolveTextField(state.ticketNo, 'CI 156').toUpperCase();
    const noteTxt = resolveTextField(state.ticketNote, film.code).toUpperCase();
    const routeTxt = (fromTxt && toTxt) ? `${fromTxt}  →  ${toTxt}` : (fromTxt || toTxt);
    const dateStr = formatPaperDate(state.dateText);

    const routeY = perfY + stubH * 0.34;
    const bigSize = Math.max(18, Math.round(base * 0.048));
    const lblSize = Math.max(8, Math.round(base * 0.013));
    const valSize = Math.max(10, Math.round(base * 0.0175));

    ctx.fillStyle = '#1d1e1c';
    ctx.font = makeFontStr(fMeta.weightTitle, bigSize, false);
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    drawSpacedText(ctx, routeTxt, padX, routeY, bigSize * fMeta.trackTitle, pw * 0.68);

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

    return {
      canvas: out,
      meta: { canvasW: out.width, canvasH: out.height, photoRect: { x: padX, y: photoY, w: pw, h: ph }, collageRects: [] }
    };
  }

  function wrapTicketHorizontal(photoCanvas, film) {
    const pw = photoCanvas.width;
    const ph = photoCanvas.height;
    const base = Math.max(640, Math.min(Math.max(pw, ph), 1600));
    const fMeta = getActiveFont();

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

    ctx.fillStyle = '#0b5d44';
    ctx.fillRect(0, 0, outW, headH);

    const headSize = Math.max(10, Math.round(outH * 0.036));
    ctx.font = makeFontStr(600, headSize, true);
    ctx.fillStyle = '#eae6dc';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    drawSpacedText(ctx, 'BOARDING PASS  /  35MM', pad, headH * 0.52, headSize * 0.14, splitX - pad * 2);
    drawSpacedText(ctx, `STUB  NO.${String(state.frameCount).padStart(3, '0')}`, splitX + pad * 0.85, headH * 0.52, headSize * 0.10, outW - splitX - pad * 1.5);

    const photoX = pad;
    const photoY = headH + pad * 0.85;
    const photoW = splitX - pad * 1.9;
    const photoH = outH - headH - pad * 2.45;
    // 支援直拍或橫拍拖曳微調焦點，並於最終顯示框內壓印日期章
    drawCoverRect(ctx, photoCanvas, photoX, photoY, photoW, photoH, state.mainFx, state.mainFy, 1);
    maybeStampInRect(ctx, photoX, photoY, photoW, photoH);

    ctx.strokeStyle = 'rgba(25, 24, 21, 0.14)';
    ctx.lineWidth = Math.max(1, outH * 0.0022);
    ctx.strokeRect(photoX, photoY, photoW, photoH);

    const capSize = Math.max(9, Math.round(outH * 0.025));
    const capY = photoY + photoH + pad * 0.8;
    ctx.font = makeFontStr(500, capSize, true);
    ctx.fillStyle = '#7b766c';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    drawSpacedText(ctx, film.label, photoX, capY, capSize * 0.12, photoW * 0.6);
    ctx.textAlign = 'right';
    drawSpacedText(ctx, formatPaperDate(state.dateText), photoX + photoW, capY, capSize * 0.10, photoW * 0.38);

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

    const fromTxt = resolveTextField(state.ticketFrom, 'TPE').toUpperCase();
    const toTxt = resolveTextField(state.ticketTo, 'KIX').toUpperCase();
    const noTxt = resolveTextField(state.ticketNo, 'CI 156').toUpperCase();
    const noteTxt = resolveTextField(state.ticketNote, film.code).toUpperCase();
    const routeTxt = (fromTxt && toTxt) ? `${fromTxt}  →  ${toTxt}` : (fromTxt || toTxt);
    const dateStr = formatPaperDate(state.dateText);

    const stubX = splitX + pad * 0.85;
    const stubW = outW - stubX - pad * 0.85;

    const codeSize = Math.max(18, Math.round(outH * 0.088));
    const lblSize = Math.max(8, Math.round(outH * 0.024));
    const valSize = Math.max(11, Math.round(outH * 0.036));

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';

    ctx.fillStyle = '#1d1e1c';
    ctx.font = makeFontStr(fMeta.weightTitle, codeSize, false);
    drawSpacedText(ctx, (fromTxt && toTxt) ? `${fromTxt} → ${toTxt}` : (fromTxt || toTxt), stubX, headH + outH * 0.145, codeSize * fMeta.trackTitle * 0.7, stubW);

    const sepY = headH + outH * 0.245;
    ctx.strokeStyle = 'rgba(35, 33, 29, 0.14)';
    ctx.lineWidth = Math.max(1, outH * 0.002);
    ctx.beginPath();
    ctx.moveTo(stubX, sepY);
    ctx.lineTo(stubX + stubW, sepY);
    ctx.stroke();

    const r1Y = sepY + outH * 0.075;
    const r2Y = sepY + outH * 0.225;

    ctx.fillStyle = '#858075';
    ctx.font = makeFontStr(500, lblSize, true);
    drawSpacedText(ctx, 'TRANSIT', stubX, r1Y, lblSize * 0.12);
    drawSpacedText(ctx, 'DATE', stubX + stubW * 0.52, r1Y, lblSize * 0.12);

    ctx.fillStyle = '#252522';
    ctx.font = makeFontStr(fMeta.weightSub, valSize, false);
    drawSpacedText(ctx, noTxt, stubX, r1Y + valSize * 1.15, valSize * 0.06, stubW * 0.48);
    drawSpacedText(ctx, dateStr, stubX + stubW * 0.52, r1Y + valSize * 1.15, valSize * 0.04, stubW * 0.48);

    ctx.fillStyle = '#858075';
    ctx.font = makeFontStr(500, lblSize, true);
    drawSpacedText(ctx, 'SEAT / NOTE', stubX, r2Y, lblSize * 0.12);

    ctx.fillStyle = '#252522';
    ctx.font = makeFontStr(fMeta.weightSub, valSize, false);
    drawSpacedText(ctx, noteTxt, stubX, r2Y + valSize * 1.15, valSize * 0.08, stubW);

    const bcH = Math.round(outH * 0.16);
    const bcY = outH - pad * 0.9 - bcH;
    drawMinimalBarcode(ctx, `${fromTxt}${toTxt}${noTxt}${dateStr}`, stubX, bcY, stubW, bcH);

    return {
      canvas: out,
      meta: { canvasW: outW, canvasH: outH, photoRect: { x: photoX, y: photoY, w: photoW, h: photoH }, collageRects: [] }
    };
  }


  // =========================================================
  // 7. 電影票根相紙（復古米紙／深夜影廳 × 直式票根／橫式戲票）
  // =========================================================
  function getCinemaPalette() {
    if (state.cinemaTheme === 'dark') {
      return {
        bg: '#18191b',
        ink: '#ebe5d6',
        sub: '#9b9485',
        accent: '#c9a45c',
        rule: 'rgba(201, 164, 92, 0.30)',
        photoBorder: 'rgba(235, 229, 214, 0.16)',
        notch: '#101211'
      };
    }
    return {
      bg: '#efe8d8',
      ink: '#24201c',
      sub: '#766d61',
      accent: '#9c2d25',
      rule: 'rgba(36, 32, 28, 0.22)',
      photoBorder: 'rgba(36, 32, 28, 0.18)',
      notch: '#171918'
    };
  }

  function wrapCinemaVertical(photoCanvas, film) {
    const pw = photoCanvas.width;
    const ph = photoCanvas.height;
    const base = Math.min(pw, ph);
    const pal = getCinemaPalette();
    const fMeta = getActiveFont();

    const padX = Math.round(base * 0.062);
    const topH = Math.round(base * 0.088);
    const gapY = Math.round(base * 0.044);
    const stubH = Math.round(base * 0.30);

    const out = document.createElement('canvas');
    out.width = pw + padX * 2;
    out.height = topH + ph + gapY + stubH;
    const ctx = out.getContext('2d');

    fillPaperTexture(ctx, out.width, out.height, pal.bg, state.cinemaTheme === 'dark' ? 4 : 6);

    // 外框雙細線（名畫座電影票質感）
    const frameInset = Math.round(base * 0.018);
    ctx.strokeStyle = pal.rule;
    ctx.lineWidth = Math.max(1, base * 0.0016);
    ctx.strokeRect(frameInset, frameInset, out.width - frameInset * 2, out.height - frameInset * 2);

    // 頂部劇院識別列：ADMIT ONE 與流水票號
    const headSize = Math.max(10, Math.round(base * 0.0175));
    const headY = topH * 0.54;
    ctx.textBaseline = 'middle';
    ctx.font = makeFontStr(600, headSize, true);
    ctx.fillStyle = pal.accent;
    ctx.textAlign = 'left';
    drawSpacedText(ctx, 'ADMIT ONE  ·  CINEMA', padX, headY, headSize * 0.14, pw * 0.68);

    ctx.fillStyle = pal.sub;
    ctx.font = makeFontStr(500, headSize * 0.92, true);
    ctx.textAlign = 'right';
    drawSpacedText(ctx, `NO.${String(state.frameCount).padStart(4, '0')}`, out.width - padX, headY, headSize * 0.10, pw * 0.30);

    // 頂部細分隔線
    ctx.strokeStyle = pal.rule;
    ctx.beginPath();
    ctx.moveTo(padX, topH - Math.round(base * 0.014));
    ctx.lineTo(out.width - padX, topH - Math.round(base * 0.014));
    ctx.stroke();

    // 中央劇照
    const photoY = topH;
    ctx.drawImage(photoCanvas, padX, photoY);
    maybeStampInRect(ctx, padX, photoY, pw, ph);
    ctx.strokeStyle = pal.photoBorder;
    ctx.lineWidth = Math.max(1, base * 0.0015);
    ctx.strokeRect(padX, photoY, pw, ph);

    // 撕線與兩側圓形打孔缺口
    const perfY = photoY + ph + gapY;
    const notchR = Math.round(base * 0.025);
    ctx.save();
    ctx.strokeStyle = pal.rule;
    ctx.lineWidth = Math.max(1, base * 0.0018);
    ctx.setLineDash([Math.max(4, base * 0.010), Math.max(4, base * 0.008)]);
    ctx.beginPath();
    ctx.moveTo(notchR * 1.4, perfY);
    ctx.lineTo(out.width - notchR * 1.4, perfY);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = pal.notch;
    ctx.beginPath();
    ctx.arc(0, perfY, notchR, -Math.PI / 2, Math.PI / 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(out.width, perfY, notchR, Math.PI / 2, Math.PI * 1.5);
    ctx.fill();

    // 下半部戲票資訊
    const titleTxt = resolveTextField(state.cinemaTitle, film.name);
    const hallTxt = resolveTextField(state.cinemaHall, 'HALL 01').toUpperCase();
    const seatTxt = resolveTextField(state.cinemaSeat, 'G-12').toUpperCase();
    const timeTxt = resolveTextField(state.cinemaTime, '21:30').toUpperCase();
    const dateStr = formatPaperDate(state.dateText);

    const titleSize = Math.max(15, Math.round(base * 0.035));
    const lblSize = Math.max(8, Math.round(base * 0.0125));
    const valSize = Math.max(10, Math.round(base * 0.0185));

    ctx.textBaseline = 'middle';
    if (titleTxt) {
      ctx.fillStyle = pal.ink;
      ctx.font = makeFontStr(fMeta.weightTitle, titleSize, false);
      ctx.textAlign = 'left';
      drawSpacedText(ctx, titleTxt, padX, perfY + stubH * 0.27, titleSize * fMeta.trackTitle, pw * 0.96);
    }

    // 細分隔線
    const midLineY = perfY + stubH * 0.48;
    ctx.strokeStyle = pal.rule;
    ctx.lineWidth = Math.max(1, base * 0.0012);
    ctx.beginPath();
    ctx.moveTo(padX, midLineY);
    ctx.lineTo(out.width - padX, midLineY);
    ctx.stroke();

    // 四欄戲票規格（THEATER / SEAT / TIME / DATE）
    const metaY = perfY + stubH * 0.62;
    const cols = [
      { label: 'THEATER', value: hallTxt, x: padX, w: pw * 0.28 },
      { label: 'SEAT', value: seatTxt, x: padX + pw * 0.30, w: pw * 0.20 },
      { label: 'SHOWTIME', value: timeTxt, x: padX + pw * 0.52, w: pw * 0.22 },
      { label: 'DATE', value: dateStr, x: padX + pw * 0.76, w: pw * 0.24 }
    ];

    cols.forEach((col) => {
      ctx.textAlign = 'left';
      ctx.fillStyle = pal.sub;
      ctx.font = makeFontStr(500, lblSize, true);
      drawSpacedText(ctx, col.label, col.x, metaY, lblSize * 0.12);

      if (col.value) {
        ctx.fillStyle = pal.ink;
        ctx.font = makeFontStr(fMeta.weightSub, valSize, false);
        drawSpacedText(ctx, col.value, col.x, metaY + valSize * 1.28, valSize * 0.06, col.w);
      }
    });

    return {
      canvas: out,
      meta: { canvasW: out.width, canvasH: out.height, photoRect: { x: padX, y: photoY, w: pw, h: ph }, collageRects: [] }
    };
  }

  function wrapCinemaHorizontal(photoCanvas, film) {
    const pw = photoCanvas.width;
    const ph = photoCanvas.height;
    const base = Math.max(640, Math.min(Math.max(pw, ph), 1600));
    const pal = getCinemaPalette();
    const fMeta = getActiveFont();

    const outW = Math.round(base * 1.48);
    const outH = Math.round(outW / 2.12);
    const pad = Math.round(outH * 0.072);
    const splitX = Math.round(outW * 0.675);

    const out = document.createElement('canvas');
    out.width = outW;
    out.height = outH;
    const ctx = out.getContext('2d');

    fillPaperTexture(ctx, outW, outH, pal.bg, state.cinemaTheme === 'dark' ? 4 : 6);

    // 戲票外框雙細線
    const inset = Math.round(outH * 0.028);
    ctx.strokeStyle = pal.rule;
    ctx.lineWidth = Math.max(1, outH * 0.0024);
    ctx.strokeRect(inset, inset, outW - inset * 2, outH - inset * 2);

    // 左側主票頂部標記
    const topSize = Math.max(9, Math.round(outH * 0.027));
    const topY = inset + pad * 0.56;
    ctx.textBaseline = 'middle';
    ctx.font = makeFontStr(600, topSize, true);
    ctx.fillStyle = pal.accent;
    ctx.textAlign = 'left';
    drawSpacedText(ctx, 'ADMIT ONE  ·  35MM CINEMA', pad, topY, topSize * 0.14, splitX - pad * 2);

    // 左側寬銀幕劇照（可拖曳平移構圖）
    const photoX = pad;
    const photoY = topY + pad * 0.55;
    const photoW = splitX - pad * 1.9;
    const photoH = outH - photoY - pad * 1.32;
    drawCoverRect(ctx, photoCanvas, photoX, photoY, photoW, photoH, state.mainFx, state.mainFy, 1);
    maybeStampInRect(ctx, photoX, photoY, photoW, photoH);

    ctx.strokeStyle = pal.photoBorder;
    ctx.lineWidth = Math.max(1, outH * 0.0022);
    ctx.strokeRect(photoX, photoY, photoW, photoH);

    // 劇照下緣極細底片與日期
    const capSize = Math.max(8, Math.round(outH * 0.022));
    const capY = photoY + photoH + pad * 0.62;
    ctx.font = makeFontStr(500, capSize, true);
    ctx.fillStyle = pal.sub;
    ctx.textAlign = 'left';
    drawSpacedText(ctx, film.label, photoX, capY, capSize * 0.10, photoW * 0.62);
    ctx.textAlign = 'right';
    drawSpacedText(ctx, formatPaperDate(state.dateText), photoX + photoW, capY, capSize * 0.08, photoW * 0.36);

    // 垂直撕線與上下半圓打孔
    const notchR = Math.round(outH * 0.044);
    ctx.save();
    ctx.strokeStyle = pal.rule;
    ctx.lineWidth = Math.max(1, outH * 0.0028);
    ctx.setLineDash([Math.max(4, outH * 0.018), Math.max(4, outH * 0.015)]);
    ctx.beginPath();
    ctx.moveTo(splitX, notchR * 1.15);
    ctx.lineTo(splitX, outH - notchR * 1.15);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = pal.notch;
    ctx.beginPath();
    ctx.arc(splitX, 0, notchR, 0, Math.PI);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(splitX, outH, notchR, Math.PI, Math.PI * 2);
    ctx.fill();

    // 右側票根存根聯
    const stubX = splitX + pad * 0.85;
    const stubW = outW - stubX - pad * 0.92;
    const titleTxt = resolveTextField(state.cinemaTitle, film.name);
    const hallTxt = resolveTextField(state.cinemaHall, 'HALL 01').toUpperCase();
    const seatTxt = resolveTextField(state.cinemaSeat, 'G-12').toUpperCase();
    const timeTxt = resolveTextField(state.cinemaTime, '21:30').toUpperCase();
    const dateStr = formatPaperDate(state.dateText);

    const lblSize = Math.max(8, Math.round(outH * 0.022));
    const titleSize = Math.max(14, Math.round(outH * 0.056));
    const valSize = Math.max(11, Math.round(outH * 0.036));

    // 右側頂部票號
    ctx.textAlign = 'left';
    ctx.fillStyle = pal.sub;
    ctx.font = makeFontStr(500, lblSize, true);
    drawSpacedText(ctx, `TICKET NO.${String(state.frameCount).padStart(4, '0')}`, stubX, topY, lblSize * 0.12, stubW);

    // 片名
    if (titleTxt) {
      ctx.fillStyle = pal.ink;
      ctx.font = makeFontStr(fMeta.weightTitle, titleSize, false);
      drawSpacedText(ctx, titleTxt, stubX, outH * 0.27, titleSize * fMeta.trackTitle * 0.8, stubW);
    }

    // 分隔線
    const sepY = outH * 0.37;
    ctx.strokeStyle = pal.rule;
    ctx.lineWidth = Math.max(1, outH * 0.002);
    ctx.beginPath();
    ctx.moveTo(stubX, sepY);
    ctx.lineTo(stubX + stubW, sepY);
    ctx.stroke();

    // 兩列票務資訊
    const r1Y = outH * 0.46;
    const r2Y = outH * 0.65;

    ctx.fillStyle = pal.sub;
    ctx.font = makeFontStr(500, lblSize, true);
    drawSpacedText(ctx, 'THEATER', stubX, r1Y, lblSize * 0.12);
    drawSpacedText(ctx, 'SEAT', stubX + stubW * 0.58, r1Y, lblSize * 0.12);

    ctx.fillStyle = pal.ink;
    ctx.font = makeFontStr(fMeta.weightSub, valSize, false);
    if (hallTxt) drawSpacedText(ctx, hallTxt, stubX, r1Y + valSize * 1.18, valSize * 0.06, stubW * 0.54);
    if (seatTxt) drawSpacedText(ctx, seatTxt, stubX + stubW * 0.58, r1Y + valSize * 1.18, valSize * 0.06, stubW * 0.42);

    ctx.fillStyle = pal.sub;
    ctx.font = makeFontStr(500, lblSize, true);
    drawSpacedText(ctx, 'SHOWTIME', stubX, r2Y, lblSize * 0.12);
    drawSpacedText(ctx, 'DATE', stubX + stubW * 0.52, r2Y, lblSize * 0.12);

    ctx.fillStyle = pal.ink;
    ctx.font = makeFontStr(fMeta.weightSub, valSize, false);
    if (timeTxt) drawSpacedText(ctx, timeTxt, stubX, r2Y + valSize * 1.18, valSize * 0.06, stubW * 0.48);
    drawSpacedText(ctx, dateStr, stubX + stubW * 0.52, r2Y + valSize * 1.18, valSize * 0.04, stubW * 0.48);

    // 底部細雙線＋極簡戲票條碼
    const bcH = Math.round(outH * 0.11);
    const bcY = outH - inset - pad * 0.42 - bcH;
    drawMinimalBarcodeColored(ctx, `${titleTxt}${hallTxt}${seatTxt}${dateStr}`, stubX, bcY, stubW, bcH, pal.ink);

    return {
      canvas: out,
      meta: { canvasW: outW, canvasH: outH, photoRect: { x: photoX, y: photoY, w: photoW, h: photoH }, collageRects: [] }
    };
  }

  function drawMinimalBarcodeColored(ctx, seedStr, x, y, w, h, color) {
    let hash = 2166136261;
    for (let i = 0; i < seedStr.length; i++) {
      hash ^= seedStr.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    ctx.save();
    ctx.fillStyle = color || '#222320';
    ctx.globalAlpha = 0.78;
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
    ctx.restore();
  }


  // =========================================================
  // 8. 海報風留白相紙（自動負空間偵測＋無跳動自由拖曳＋輔助線磁吸＋快取零卡頓）
  // =========================================================
  function analyzeNegativeSpace(photoCanvas) {
    const sw = 120;
    const sh = Math.max(40, Math.round((photoCanvas.height / Math.max(1, photoCanvas.width)) * sw));
    const tmp = document.createElement('canvas');
    tmp.width = sw;
    tmp.height = sh;
    const tctx = tmp.getContext('2d', { willReadFrequently: true });
    tctx.drawImage(photoCanvas, 0, 0, sw, sh);
    const d = tctx.getImageData(0, 0, sw, sh).data;

    const lum = new Float32Array(sw * sh);
    for (let i = 0; i < sw * sh; i++) {
      lum[i] = 0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2];
    }
    tmp.width = 0;
    tmp.height = 0;

    const anchors = [
      { x: 0.24, y: 0.18, prior: 0.85, align: 'left' },
      { x: 0.50, y: 0.17, prior: 0.82, align: 'center' },
      { x: 0.76, y: 0.18, prior: 0.85, align: 'right' },
      { x: 0.22, y: 0.50, prior: 1.05, align: 'left' },
      { x: 0.78, y: 0.50, prior: 1.05, align: 'right' },
      { x: 0.24, y: 0.82, prior: 0.90, align: 'left' },
      { x: 0.50, y: 0.83, prior: 0.92, align: 'center' },
      { x: 0.76, y: 0.82, prior: 0.95, align: 'right' }
    ];

    const halfW = Math.max(8, Math.round(sw * 0.16));
    const halfH = Math.max(6, Math.round(sh * 0.13));

    let best = { x: 0.24, y: 0.18, lum: 220, score: Infinity, align: 'left', sw, sh, lumGrid: lum };

    anchors.forEach((a) => {
      const cx = Math.round(a.x * sw);
      const cy = Math.round(a.y * sh);
      const x0 = clamp(cx - halfW, 1, sw - 2);
      const x1 = clamp(cx + halfW, x0 + 1, sw - 1);
      const y0 = clamp(cy - halfH, 1, sh - 2);
      const y1 = clamp(cy + halfH, y0 + 1, sh - 1);

      let sum = 0, sumSq = 0, edgeSum = 0, cnt = 0;
      for (let y = y0; y < y1; y++) {
        const rowOff = y * sw;
        for (let x = x0; x < x1; x++) {
          const v = lum[rowOff + x];
          sum += v;
          sumSq += v * v;
          const gx = Math.abs(lum[rowOff + x + 1] - lum[rowOff + x - 1]);
          const gy = Math.abs(lum[(y + 1) * sw + x] - lum[(y - 1) * sw + x]);
          edgeSum += (gx + gy) * 0.5;
          cnt++;
        }
      }
      if (!cnt) return;
      const mean = sum / cnt;
      const variance = Math.max(0, sumSq / cnt - mean * mean);
      const std = Math.sqrt(variance);
      const edgeMean = edgeSum / cnt;
      const score = (std * 0.65 + edgeMean * 1.45) * a.prior;
      if (score < best.score) {
        best = { x: a.x, y: a.y, lum: mean, score, align: a.align, sw, sh, lumGrid: lum };
      }
    });

    return best;
  }

  // 直接從快取的 120px 亮度表取樣，零 getImageData 延遲、舊機拖曳滿幀順滑
  function sampleLocalLuminanceFast(cache, nx, ny) {
    if (!cache || !cache.lumGrid) return 128;
    const sw = cache.sw;
    const sh = cache.sh;
    const grid = cache.lumGrid;
    const cx = Math.round(clamp(nx, 0.04, 0.96) * (sw - 1));
    const cy = Math.round(clamp(ny, 0.04, 0.96) * (sh - 1));
    const rx = Math.max(4, Math.round(sw * 0.08));
    const ry = Math.max(4, Math.round(sh * 0.08));
    const x0 = clamp(cx - rx, 0, sw - 1);
    const x1 = clamp(cx + rx, x0, sw - 1);
    const y0 = clamp(cy - ry, 0, sh - 1);
    const y1 = clamp(cy + ry, y0, sh - 1);
    let sum = 0, cnt = 0;
    for (let y = y0; y <= y1; y += 2) {
      const off = y * sw;
      for (let x = x0; x <= x1; x += 2) {
        sum += grid[off + x];
        cnt++;
      }
    }
    return cnt ? sum / cnt : 128;
  }

  function measureSpacedTextWidth(ctx, str, spacing, maxWidth) {
    if (!str) return 0;
    const chars = Array.from(str);
    const widths = chars.map((c) => ctx.measureText(c).width);
    const sp = spacing || 0;
    let total = widths.reduce((a, b) => a + b, 0) + sp * Math.max(0, chars.length - 1);
    if (maxWidth && total > maxWidth) total = maxWidth;
    return total;
  }

  function wrapPosterNegativeSpace(photoCanvas, film) {
    const pw = photoCanvas.width;
    const ph = photoCanvas.height;
    const base = Math.min(pw, ph);
    const fMeta = getActiveFont();

    const border = Math.round(base * 0.032);
    const out = document.createElement('canvas');
    out.width = pw + border * 2;
    out.height = ph + border * 2;
    const ctx = out.getContext('2d');

    fillPaperTexture(ctx, out.width, out.height, '#f4f1e9', 4);
    ctx.drawImage(photoCanvas, border, border);
    maybeStampInRect(ctx, border, border, pw, ph);

    ctx.strokeStyle = 'rgba(26, 24, 20, 0.10)';
    ctx.lineWidth = Math.max(1, base * 0.0012);
    ctx.strokeRect(border, border, pw, ph);

    const autoKey = `${state.photoVersion}|${state.crop}|${state.straighten}`;
    if (!state.posterAutoCache || state.posterAutoCache.key !== autoKey) {
      const det = analyzeNegativeSpace(photoCanvas);
      state.posterAutoCache = {
        key: autoKey,
        x: det.x,
        y: det.y,
        lum: det.lum,
        align: det.align,
        sw: det.sw,
        sh: det.sh,
        lumGrid: det.lumGrid
      };
      // 若尚未手動指定座標，順勢同步推薦對齊方向
      if (state.posterX === null && det.align) {
        state.posterAlign = det.align;
        document.querySelectorAll('.seg-btn[data-palign]').forEach((b) => {
          b.classList.toggle('active', b.dataset.palign === state.posterAlign);
        });
      }
    }

    const anchorX = state.posterX !== null ? state.posterX : state.posterAutoCache.x;
    const anchorY = state.posterY !== null ? state.posterY : state.posterAutoCache.y;

    const localLum = sampleLocalLuminanceFast(state.posterAutoCache, anchorX, anchorY);
    const useDarkInk = state.posterTone === 'dark'
      ? true
      : state.posterTone === 'light'
        ? false
        : localLum > 148;

    const inkMain = useDarkInk ? 'rgba(22, 23, 22, 0.92)' : 'rgba(248, 245, 238, 0.94)';
    const inkSub = useDarkInk ? 'rgba(38, 40, 38, 0.78)' : 'rgba(242, 238, 228, 0.80)';
    const inkFine = useDarkInk ? 'rgba(54, 56, 54, 0.68)' : 'rgba(236, 232, 222, 0.72)';
    const shadowCol = useDarkInk ? 'rgba(255, 255, 255, 0.32)' : 'rgba(10, 12, 14, 0.42)';

    const scaleMult = state.posterSize === 'lg' ? 1.32 : state.posterSize === 'sm' ? 0.78 : 1.0;
    const titleSize = Math.max(18, Math.round(base * 0.056 * scaleMult));
    const subSize = Math.max(11, Math.round(base * 0.025 * scaleMult));
    const noteSize = Math.max(9, Math.round(base * 0.0155 * scaleMult));

    const titleTxt = resolveTextField(state.posterTitle, film.name);
    const subTxt = resolveTextField(state.posterSub, film.label);
    const noteTxt = resolveTextField(state.posterNote, formatPaperDate(state.dateText));

    const safePadX = Math.round(pw * 0.055);
    const safePadY = Math.round(ph * 0.055);
    let posterTextRect = null;

    ctx.save();
    ctx.beginPath();
    ctx.rect(border, border, pw, ph);
    ctx.clip();

    ctx.shadowColor = shadowCol;
    ctx.shadowBlur = Math.max(4, base * 0.012);
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = Math.max(1, base * 0.002);

    if (state.posterDir === 'vert') {
      // 直排海報：精準量測整體直排欄寬與高度，以真實視覺中心自由拖曳（全畫面零死區）
      const maxColH = ph * 0.84;
      const cols = [];
      if (titleTxt) cols.push({ txt: titleTxt, size: titleSize, weight: fMeta.weightTitle, color: inkMain, mono: false, step: 1.18 });
      if (subTxt) cols.push({ txt: subTxt, size: subSize, weight: fMeta.weightSub, color: inkSub, mono: false, step: 1.24 });
      if (noteTxt) cols.push({ txt: noteTxt, size: noteSize, weight: 500, color: inkFine, mono: isMostlyLatin(noteTxt), step: 1.26 });

      if (cols.length > 0) {
        let blockW = 0;
        let blockH = 0;
        cols.forEach((col, idx) => {
          ctx.font = makeFontStr(col.weight, col.size, col.mono);
          const colH = isMostlyLatin(col.txt)
            ? measureSpacedTextWidth(ctx, col.txt, col.size * 0.12, maxColH)
            : Math.min(maxColH, Array.from(col.txt).length * col.size * col.step);
          col.measuredH = Math.max(col.size, colH);
          if (col.measuredH > blockH) blockH = col.measuredH;
          blockW += col.size * (idx < cols.length - 1 ? 1.42 : 1.0);
        });

        const minBoxX = border + safePadX;
        const maxBoxX = Math.max(minBoxX, border + pw - safePadX - blockW);
        const minBoxY = border + safePadY;
        const maxBoxY = Math.max(minBoxY, border + ph - safePadY - blockH);

        const boxX = clamp(border + pw * anchorX - blockW / 2, minBoxX, maxBoxX);
        const boxY = clamp(border + ph * anchorY - blockH / 2, minBoxY, maxBoxY);

        let curX = boxX + blockW - cols[0].size * 0.5;
        cols.forEach((col) => {
          ctx.fillStyle = col.color;
          ctx.font = makeFontStr(col.weight, col.size, col.mono);
          if (isMostlyLatin(col.txt)) {
            ctx.save();
            ctx.translate(curX, boxY);
            ctx.rotate(Math.PI / 2);
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            drawSpacedText(ctx, col.txt, 0, 0, col.size * 0.12, maxColH);
            ctx.restore();
          } else {
            drawVerticalTextColumn(ctx, col.txt, curX, boxY + col.size * 0.5, col.size * col.step, maxColH);
          }
          curX -= col.size * 1.42;
        });

        posterTextRect = {
          x: boxX,
          y: boxY,
          w: blockW,
          h: blockH,
          anchorX: clamp((boxX + blockW / 2 - border) / pw, 0.04, 0.96),
          anchorY: clamp((boxY + blockH / 2 - border) / ph, 0.04, 0.96)
        };
      }
    } else {
      // 橫排海報：量測實際文字寬高並以「視覺中心點」定位，徹底消除跳躍與邊界裁切
      const maxRowW = pw - safePadX * 2;
      const rows = [];
      if (titleTxt) rows.push({ txt: titleTxt, size: titleSize, weight: fMeta.weightTitle, color: inkMain, track: fMeta.trackTitle, mono: false, gap: titleSize * 0.86 });
      if (subTxt) rows.push({ txt: subTxt, size: subSize, weight: fMeta.weightSub, color: inkSub, track: fMeta.trackSub, mono: false, gap: subSize * 1.15 });
      if (noteTxt) rows.push({ txt: noteTxt, size: noteSize, weight: 500, color: inkFine, track: 0.14, mono: isMostlyLatin(noteTxt), gap: noteSize * 1.1 });

      if (rows.length > 0) {
        let blockW = 0;
        let blockH = 0;
        rows.forEach((row, i) => {
          ctx.font = makeFontStr(row.weight, row.size, row.mono);
          const rw = measureSpacedTextWidth(ctx, row.txt, row.size * row.track, maxRowW);
          row.measuredW = rw;
          if (rw > blockW) blockW = rw;
          blockH += row.size + (i < rows.length - 1 ? row.gap * 0.55 : 0);
        });
        blockW = clamp(blockW, base * 0.12, maxRowW);

        const minBoxX = border + safePadX;
        const maxBoxX = Math.max(minBoxX, border + pw - safePadX - blockW);
        const minBoxY = border + safePadY;
        const maxBoxY = Math.max(minBoxY, border + ph - safePadY - blockH);

        const boxX = clamp(border + pw * anchorX - blockW / 2, minBoxX, maxBoxX);
        const boxY = clamp(border + ph * anchorY - blockH / 2, minBoxY, maxBoxY);

        const align = state.posterAlign || 'center';
        const drawX = align === 'left'
          ? boxX
          : align === 'right'
            ? boxX + blockW
            : boxX + blockW / 2;

        ctx.textAlign = align;
        ctx.textBaseline = 'middle';

        let curY = boxY;
        rows.forEach((row, i) => {
          ctx.fillStyle = row.color;
          ctx.font = makeFontStr(row.weight, row.size, row.mono);
          drawSpacedText(ctx, row.txt, drawX, curY + row.size * 0.5, row.size * row.track, maxRowW);
          if (i === 0 && rows.length > 1) {
            const lineW = Math.min(blockW * 0.42, base * 0.12);
            const lx0 = align === 'left' ? drawX : align === 'right' ? drawX - lineW : drawX - lineW / 2;
            const ly = curY + row.size + row.gap * 0.24;
            ctx.save();
            ctx.shadowBlur = 0;
            ctx.strokeStyle = inkFine;
            ctx.lineWidth = Math.max(1, base * 0.0018);
            ctx.beginPath();
            ctx.moveTo(lx0, ly);
            ctx.lineTo(lx0 + lineW, ly);
            ctx.stroke();
            ctx.restore();
          }
          curY += row.size + row.gap * 0.55;
        });

        posterTextRect = {
          x: boxX,
          y: boxY,
          w: blockW,
          h: blockH,
          anchorX: clamp((boxX + blockW / 2 - border) / pw, 0.04, 0.96),
          anchorY: clamp((boxY + blockH / 2 - border) / ph, 0.04, 0.96)
        };
      }
    }

    ctx.restore();

    return {
      canvas: out,
      meta: {
        canvasW: out.width,
        canvasH: out.height,
        photoRect: { x: border, y: border, w: pw, h: ph },
        collageRects: [],
        posterTextRect
      }
    };
  }

  // =========================================================
  // 9. Blue Note 雙色幾何爵士封套（致敬 Reid Miles 經典幾何版式）
  // =========================================================
  function wrapBlueNoteCover(photoCanvas, film) {
    const size = Math.max(640, Math.min(Math.min(photoCanvas.width, photoCanvas.height), 2200));
    const out = document.createElement('canvas');
    out.width = size;
    out.height = size;
    const ctx = out.getContext('2d');
    const fMeta = getActiveFont();

    const themes = {
      cobalt:  { bg: '#0c1d36', block: '#1b5da8', accent: '#eae3d2', ink: '#f2ede1', sub: '#89b4e0', tint: 'rgba(18, 76, 152, 0.38)' },
      ochre:   { bg: '#1b1411', block: '#b83c24', accent: '#ebd9b4', ink: '#f5efe2', sub: '#e29e76', tint: 'rgba(168, 48, 26, 0.34)' },
      emerald: { bg: '#0f1f1a', block: '#146e54', accent: '#e8dfc9', ink: '#f1ece0', sub: '#85c4ae', tint: 'rgba(18, 102, 76, 0.34)' }
    };
    const th = themes[state.bnTheme] || themes.cobalt;

    fillPaperTexture(ctx, size, size, th.bg, 5);

    const pad = Math.round(size * 0.056);
    const topBandH = Math.round(size * 0.295);

    // 右上幾何色塊裝飾（經典 Reid Miles 切割比例）
    const geoX = Math.round(size * 0.64);
    ctx.fillStyle = th.block;
    ctx.fillRect(geoX, 0, size - geoX, topBandH);

    // 細白幾何垂直分割條
    ctx.fillStyle = th.accent;
    ctx.fillRect(geoX - Math.round(size * 0.012), 0, Math.round(size * 0.006), topBandH);

    // 下方寬幅主相片（支援拖曳平移裁切，並輕覆一層雙色爵士冷暖濾膜）
    const photoX = pad;
    const photoY = topBandH + Math.round(size * 0.036);
    const photoW = size - pad * 2;
    const photoH = size - photoY - pad;

    drawCoverRect(ctx, photoCanvas, photoX, photoY, photoW, photoH, state.mainFx, state.mainFy, 1);

    // 輕微雙色印刷調和感（維持照片細節同時融入封套色調）
    ctx.save();
    ctx.globalCompositeOperation = 'color';
    ctx.fillStyle = th.tint;
    ctx.fillRect(photoX, photoY, photoW, photoH);
    ctx.restore();

    maybeStampInRect(ctx, photoX, photoY, photoW, photoH);

    ctx.strokeStyle = 'rgba(242, 237, 225, 0.16)';
    ctx.lineWidth = Math.max(1, size * 0.0014);
    ctx.strokeRect(photoX, photoY, photoW, photoH);

    // 頂部左側：標題與演出者
    const titleTxt = resolveTextField(state.bnTitle, film.name);
    const artistTxt = resolveTextField(state.bnArtist, film.label);
    const catTxt = resolveTextField(state.bnCat, 'BLP 4018').toUpperCase();

    const catSize = Math.max(9, Math.round(size * 0.0165));
    const artSize = Math.max(11, Math.round(size * 0.023));
    const titleSize = Math.max(20, Math.round(size * 0.054));

    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';

    if (artistTxt) {
      ctx.fillStyle = th.sub;
      ctx.font = makeFontStr(fMeta.weightSub, artSize, false);
      drawSpacedText(ctx, artistTxt.toUpperCase(), pad, size * 0.072, artSize * 0.12, geoX - pad * 1.6);
    }

    if (titleTxt) {
      ctx.fillStyle = th.ink;
      ctx.font = makeFontStr(fMeta.weightTitle, titleSize, false);
      drawSpacedText(ctx, titleTxt, pad, size * 0.185, titleSize * (fMeta.trackTitle * 0.8), geoX - pad * 1.5);
    }

    // 頂部右側色塊內：BLUE NOTE 幾何徽記＋編號＋年份
    const rightPadX = geoX + Math.round(size * 0.036);
    const rightMaxW = size - rightPadX - pad * 0.6;
    ctx.fillStyle = th.accent;
    ctx.font = makeFontStr(600, catSize, true);
    drawSpacedText(ctx, 'BLUE NOTE', rightPadX, size * 0.072, catSize * 0.18, rightMaxW);

    // 極簡雙橫線幾何標誌
    ctx.fillRect(rightPadX, size * 0.118, rightMaxW * 0.65, Math.max(2, size * 0.003));
    ctx.fillRect(rightPadX, size * 0.132, rightMaxW * 0.38, Math.max(1.5, size * 0.002));

    if (catTxt) {
      ctx.fillStyle = th.ink;
      ctx.font = makeFontStr(500, catSize * 1.05, true);
      drawSpacedText(ctx, catTxt, rightPadX, size * 0.195, catSize * 0.10, rightMaxW);
    }

    ctx.fillStyle = th.accent;
    ctx.globalAlpha = 0.75;
    ctx.font = makeFontStr(400, catSize * 0.85, true);
    drawSpacedText(ctx, `STEREO · ${formatPaperDate(state.dateText).slice(0, 4)}`, rightPadX, size * 0.245, catSize * 0.08, rightMaxW);
    ctx.globalAlpha = 1;

    return {
      canvas: out,
      meta: { canvasW: size, canvasH: size, photoRect: { x: photoX, y: photoY, w: photoW, h: photoH }, collageRects: [] }
    };
  }

  // =========================================================
  // 9B. 135 穿孔底片相紙（照片打黑孔／仿舊黑框）與萊卡 EXIF 相紙框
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

  // 繪製底片邊緣真實感 DX 光學條碼（帶微弱乳白暖暈，避免生硬純白）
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
      const by = y;
      ctx.fillRect(cx, by, bw, bh);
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
    const isPunch = state.sprocketMode !== 'dark';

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

    if (isPunch) {
      // 模式 A：照片打黑孔（穿孔全幅曝光，照片滿版延伸穿過齒孔）
      ctx.drawImage(photoCanvas, 0, 0);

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
      // 模式 B：仿舊黑框（真實炭黑膠捲片基＋微顆粒）
      fillPaperTexture(ctx, outW, outH, '#12100f', 7);
      ctx.drawImage(photoCanvas, sidePad, bandH);
      ctx.strokeStyle = 'rgba(220, 206, 182, 0.08)';
      ctx.lineWidth = Math.max(1, Math.min(pw, ph) * 0.0014);
      ctx.strokeRect(sidePad, bandH, pw, ph);
    }

    const holeH = Math.max(12, Math.round(bandH * 0.43));
    const holeW = Math.max(9, Math.round(holeH * 0.72));
    const pitch = Math.max(holeW + 10, Math.round(holeW * 2.28));
    const holeR = Math.max(2, Math.round(holeW * 0.24));

    const topHoleY = Math.round(bandH * 0.38);
    const botHoleY = outH - Math.round(bandH * 0.38) - holeH;

    if (state.sprocketRed !== 'off') {
      const redAlpha = state.sprocketRed === 'subtle' ? 0.30 : 0.62;
      const drawRedStreak = (centerY) => {
        const halfT = holeH * 0.42;
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const g = ctx.createLinearGradient(0, centerY - halfT, 0, centerY + halfT);
        g.addColorStop(0, 'rgba(255, 24, 72, 0)');
        g.addColorStop(0.32, `rgba(255, 32, 78, ${(redAlpha * 0.72).toFixed(3)})`);
        g.addColorStop(0.50, `rgba(255, 42, 88, ${redAlpha.toFixed(3)})`);
        g.addColorStop(0.68, `rgba(255, 32, 78, ${(redAlpha * 0.72).toFixed(3)})`);
        g.addColorStop(1, 'rgba(255, 24, 72, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, centerY - halfT, outW, halfT * 2);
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
          ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
          ctx.shadowBlur = Math.max(1.5, holeW * 0.09);
          ctx.fillStyle = '#070606';
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = 'rgba(25, 16, 14, 0.55)';
          ctx.lineWidth = Math.max(0.8, holeW * 0.04);
          ctx.stroke();
        } else {
          const hg = ctx.createRadialGradient(
            hx + holeW * 0.5, yPos + holeH * 0.48, holeW * 0.08,
            hx + holeW * 0.5, yPos + holeH * 0.5, holeH * 0.72
          );
          hg.addColorStop(0, '#dbd4c5');
          hg.addColorStop(0.68, '#ccc4b4');
          hg.addColorStop(1, '#b6ae9d');
          ctx.fillStyle = hg;
          ctx.fill();
          ctx.strokeStyle = 'rgba(28, 22, 18, 0.45)';
          ctx.lineWidth = Math.max(1, holeW * 0.055);
          ctx.stroke();
        }
        ctx.restore();
      }
    };
    drawHoleRow(topHoleY);
    drawHoleRow(botHoleY);

    const filmCodeRaw = resolveTextField(state.spCode, '');
    const filmCode = (filmCodeRaw || film.code.replace(/^IG\s+/i, '') || 'S-400').toUpperCase();
    const brandTxt = resolveTextField(state.spBrand, 'FUJI').toUpperCase();
    const frameRaw = resolveTextField(state.spFrame, '');
    const frameNum = parseInt(frameRaw, 10) || Math.max(2, state.frameCount || 34);
    const prevA = `${Math.max(1, frameNum - 1)}A`;
    const curN = String(frameNum);
    const curA = `${frameNum}A`;
    const tailTxt = resolveTextField(state.spTail, 'H68').toUpperCase();
    const bgmTxt = resolveTextField(state.spBgm, '');

    const inkWarm = 'rgba(232, 221, 198, 0.87)';
    const inkStrong = 'rgba(240, 232, 214, 0.92)';
    const glowWarm = 'rgba(228, 162, 82, 0.48)';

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

    const botZoneTop = botHoleY + holeH + Math.max(2, Math.round(bandH * 0.05));
    const botZoneH = Math.max(10, outH - botZoneTop - Math.max(2, Math.round(bandH * 0.05)));
    const botCenterY = botZoneTop + botZoneH * 0.52;

    if (state.spDxBarcode) {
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
    drawSpacedText(ctx, `→${prevA}`, outW * 0.222, botCenterY, fSmall * 0.05, outW * 0.11);

    ctx.fillStyle = inkStrong;
    ctx.font = makeFontStr(700, fBig, true);
    drawSpacedText(ctx, curN, outW * 0.515, botCenterY, fBig * 0.06, outW * 0.09);

    ctx.fillStyle = inkWarm;
    ctx.font = makeFontStr(600, fSmall, true);
    drawSpacedText(ctx, `→${curA}`, outW * 0.808, botCenterY, fSmall * 0.05, outW * 0.11);
    ctx.restore();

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

    const safeTop = bandH;
    const safeH = isPunch ? Math.max(1, outH - bandH * 2) : ph;
    maybeStampInRect(ctx, photoX, safeTop, pw, safeH);

    return {
      canvas: out,
      meta: { canvasW: outW, canvasH: outH, photoRect: { x: photoX, y: safeTop, w: pw, h: safeH }, collageRects: [] }
    };
  }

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
  // 10. 關西五站向量紀念章素材庫（舞鶴／伊根／天橋立／貴船／京都）
  // =========================================================
  const KANSAI_STAMPS = {
    maizuru:        { jp: '西舞鶴', sub: 'MAIZURU', color: '#8f2d24', shape: 'round', motif: 'anchor' },
    ine:            { jp: '伊根舟屋', sub: 'INE BAY', color: '#21486b', shape: 'round', motif: 'funaya' },
    amanohashidate: { jp: '天橋立', sub: 'TANGO',   color: '#1f5c47', shape: 'round', motif: 'pine' },
    kifune:         { jp: '貴船神社', sub: 'KIFUNE',  color: '#9e2a22', shape: 'square', motif: 'torii' },
    kyoto:          { jp: '京都古都', sub: 'KYOTO',   color: '#6b3342', shape: 'square', motif: 'pagoda' }
  };

  function applyKansaiStampIfAny(composedObj) {
    if (!state.kansaiStamp || state.kansaiStamp === 'none') return composedObj;
    const cfg = KANSAI_STAMPS[state.kansaiStamp];
    if (!cfg || !composedObj || !composedObj.canvas) return composedObj;

    const c = composedObj.canvas;
    const w = c.width;
    const h = c.height;
    const base = Math.min(w, h);
    const r = Math.max(24, Math.round(base * 0.056));
    const pr = composedObj.meta && composedObj.meta.photoRect ? composedObj.meta.photoRect : { x: 0, y: 0, w, h };

    // 智慧閃避日期章（右下）與側標（左側），找最自然角落蓋章
    let cx = pr.x + r * 1.45;
    let cy = pr.y + pr.h - r * 1.45;

    if (state.frame === 'paper' || state.frame === 'lyric' || state.frame === 'postcard') {
      cx = pr.x + r * 1.35;
      cy = pr.y + pr.h - r * 0.35;
    } else if (state.frame === 'ticket' || state.frame === 'cinema') {
      cx = pr.x + r * 1.4;
      cy = pr.y + r * 1.4;
    } else if (state.frame === 'album' || state.frame === 'bluenote') {
      cx = pr.x + pr.w - r * 1.35;
      cy = pr.y + r * 1.35;
    }

    drawKansaiStationStamp(c.getContext('2d'), cx, cy, r, cfg);
    return composedObj;
  }

  function drawKansaiStationStamp(ctx, cx, cy, r, cfg) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.10); // 真實手蓋微傾角
    ctx.strokeStyle = cfg.color;
    ctx.fillStyle = cfg.color;
    ctx.globalAlpha = 0.72;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const lw = Math.max(1.4, r * 0.055);
    const thin = Math.max(0.9, r * 0.028);

    if (cfg.shape === 'square') {
      const s = r * 1.82;
      const hs = s / 2;
      ctx.lineWidth = lw;
      ctx.strokeRect(-hs, -hs, s, s);
      ctx.lineWidth = thin;
      ctx.strokeRect(-hs + lw * 1.5, -hs + lw * 1.5, s - lw * 3, s - lw * 3);
    } else {
      ctx.lineWidth = lw;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = thin;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.86, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 中央專屬向量地標圖騰
    ctx.lineWidth = Math.max(1.1, r * 0.042);
    if (cfg.motif === 'anchor') {
      // 舞鶴港灣鐵錨＋紅磚波浪
      ctx.beginPath();
      ctx.arc(0, -r * 0.34, r * 0.09, 0, Math.PI * 2);
      ctx.moveTo(0, -r * 0.25);
      ctx.lineTo(0, r * 0.16);
      ctx.moveTo(-r * 0.20, -r * 0.12);
      ctx.lineTo(r * 0.20, -r * 0.12);
      ctx.moveTo(-r * 0.26, r * 0.02);
      ctx.quadraticCurveTo(0, r * 0.26, r * 0.26, r * 0.02);
      ctx.stroke();
    } else if (cfg.motif === 'funaya') {
      // 伊根舟屋山形屋頂＋海面雙波
      ctx.beginPath();
      ctx.moveTo(-r * 0.36, -r * 0.06);
      ctx.lineTo(-r * 0.14, -r * 0.30);
      ctx.lineTo(r * 0.08, -r * 0.06);
      ctx.moveTo(0, -r * 0.16);
      ctx.lineTo(r * 0.18, -r * 0.32);
      ctx.lineTo(r * 0.38, -r * 0.06);
      ctx.moveTo(-r * 0.30, -r * 0.06);
      ctx.lineTo(-r * 0.30, r * 0.08);
      ctx.moveTo(r * 0.30, -r * 0.06);
      ctx.lineTo(r * 0.30, r * 0.08);
      ctx.moveTo(-r * 0.38, r * 0.16);
      ctx.quadraticCurveTo(-r * 0.18, r * 0.08, 0, r * 0.16);
      ctx.quadraticCurveTo(r * 0.18, r * 0.24, r * 0.38, r * 0.16);
      ctx.stroke();
    } else if (cfg.motif === 'pine') {
      // 天橋立沙洲松樹弧線
      ctx.beginPath();
      ctx.moveTo(-r * 0.42, r * 0.14);
      ctx.quadraticCurveTo(0, -r * 0.04, r * 0.42, r * 0.12);
      ctx.moveTo(0, r * 0.04);
      ctx.lineTo(0, -r * 0.28);
      ctx.moveTo(-r * 0.20, -r * 0.10);
      ctx.lineTo(0, -r * 0.28);
      ctx.lineTo(r * 0.20, -r * 0.10);
      ctx.moveTo(-r * 0.14, -r * 0.22);
      ctx.lineTo(0, -r * 0.36);
      ctx.lineTo(r * 0.14, -r * 0.22);
      ctx.stroke();
    } else if (cfg.motif === 'torii') {
      // 貴船神社鳥居
      ctx.beginPath();
      ctx.moveTo(-r * 0.42, -r * 0.30);
      ctx.quadraticCurveTo(0, -r * 0.22, r * 0.42, -r * 0.30);
      ctx.moveTo(-r * 0.32, -r * 0.16);
      ctx.lineTo(r * 0.32, -r * 0.16);
      ctx.moveTo(-r * 0.20, -r * 0.24);
      ctx.lineTo(-r * 0.24, r * 0.16);
      ctx.moveTo(r * 0.20, -r * 0.24);
      ctx.lineTo(r * 0.24, r * 0.16);
      ctx.stroke();
    } else {
      // 京都五重塔剪影線條
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.44);
      ctx.lineTo(0, -r * 0.30);
      for (let tier = 0; tier < 3; tier++) {
        const ty = -r * 0.26 + tier * r * 0.14;
        const tw = r * (0.18 + tier * 0.09);
        ctx.moveTo(-tw, ty);
        ctx.lineTo(tw, ty);
      }
      ctx.moveTo(-r * 0.24, r * 0.16);
      ctx.lineTo(r * 0.24, r * 0.16);
      ctx.stroke();
    }

    // 站名與英文小字
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const jpSize = Math.max(8, Math.round(r * 0.27));
    const subSize = Math.max(6, Math.round(r * 0.17));
    ctx.font = `600 ${jpSize}px "Noto Serif TC", "Songti TC", serif`;
    ctx.fillText(cfg.jp, 0, r * 0.40, r * 1.45);

    ctx.font = makeFontStr(600, subSize, true);
    ctx.fillText(cfg.sub, 0, r * 0.65, r * 1.35);

    ctx.restore();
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
  // 高解析度沖印輸出 ＋ 手機原生分享選單
  // =========================================================
  function triggerBlobDownload(blob, fileName) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  // 無縫 2/3 格輪播切片匯出（純本機 Canvas 切片並立即釋放記憶體）
  async function exportSeamlessCarousel(fullCanvas, slides, film) {
    const sw = Math.round(fullCanvas.width / slides);
    const sh = fullCanvas.height;
    const stampClean = formatPaperDate(state.dateText).replace(/\./g, '');
    const items = [];
    for (let i = 0; i < slides; i++) {
      const sl = document.createElement('canvas');
      sl.width = sw;
      sl.height = sh;
      sl.getContext('2d').drawImage(fullCanvas, i * sw, 0, sw, sh, 0, 0, sw, sh);
      const blob = await new Promise((res) => sl.toBlob((b) => res(b), 'image/jpeg', 0.93));
      sl.width = 0; sl.height = 0;
      if (blob) {
        items.push({ blob, fileName: `Darkroom_${film.id}_slide${i + 1}of${slides}_${stampClean}.jpg` });
      }
    }
    return { items, sw, sh };
  }

  function exportHighRes() {
    if (!state.slots[0]) return;
    haptic([12, 24, 18]);
    elExportBtn.disabled = true;
    showToast('暗房沖印中…');

    setTimeout(() => {
      try {
        const isCollage = state.frame === 'collage';
        const effCrop = isCollage ? 'orig' : state.crop;
        const hiMainAuto = state.autoActive ? ensureSlotAutoAnalysis(state.slots[0]) : null;
        const hiMaxEdge = isCollage ? 1500 : (effCrop === 'pano3' ? 3240 : effCrop === 'pano2' ? 2160 : 2400);
        const hiMainBase = createResizedCanvas(state.slots[0].source, hiMaxEdge);
        const hiGradedMain = gradeSingleCanvas(hiMainBase, effCrop, state.mainFx, state.mainFy, true, hiMainAuto);
        hiMainBase.width = 0; hiMainBase.height = 0;

        const hiGradedSlots = [hiGradedMain, null, null, null];
        if (isCollage) {
          for (let i = 1; i < 4; i++) {
            const sl = state.slots[i];
            if (sl && !sl.isClone) {
              const slAuto = state.autoActive ? ensureSlotAutoAnalysis(sl) : null;
              const b = createResizedCanvas(sl.source, 1300);
              hiGradedSlots[i] = gradeSingleCanvas(b, 'orig', 0.5, 0.5, false, slAuto);
              b.width = 0; b.height = 0;
            }
          }
        }

        const prevDraft = state.isDraft;
        state.isDraft = false;
        const result = composeWithFrame(hiGradedMain, hiGradedSlots, true);
        state.isDraft = prevDraft;
        for (let i = 0; i < hiGradedSlots.length; i++) {
          if (hiGradedSlots[i] && hiGradedSlots[i] !== result.canvas) {
            hiGradedSlots[i].width = 0;
            hiGradedSlots[i].height = 0;
          }
        }

        if ((effCrop === 'pano2' || effCrop === 'pano3') && !isCollage) {
          const slides = effCrop === 'pano3' ? 3 : 2;
          const filmNow = getActiveFilm();
          exportSeamlessCarousel(result.canvas, slides, filmNow).then(({ items, sw, sh }) => {
            result.canvas.width = 0;
            result.canvas.height = 0;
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
              elExportMetaTitle.textContent = `無縫 ${slides} 格輪播（每格 ${sw}×${sh} · 共 ${kb} KB）`;
              elNativeShareBtn.classList.remove('hidden');
              elExportSheet.classList.remove('hidden');
              elExportSheet.setAttribute('aria-hidden', 'false');
            } else {
              items.forEach((it, idx) => setTimeout(() => triggerBlobDownload(it.blob, it.fileName), idx * 320));
              showToast(`沖印完成，已下載 ${slides} 張無縫輪播切片`);
            }
          });
          return;
        }

        const outW = result.canvas.width;
        const outH = result.canvas.height;
        result.canvas.toBlob((blob) => {
          result.canvas.width = 0;
          result.canvas.height = 0;
          elExportBtn.disabled = false;
          if (!blob) {
            showToast('匯出失敗，請再試一次');
            return;
          }
          const film = getActiveFilm();
          const stampClean = formatPaperDate(state.dateText).replace(/\./g, '');
          const fileName = `Darkroom_${film.id}_${state.frame}_${stampClean}.jpg`;

          state.frameCount = state.frameCount > 1 ? state.frameCount - 1 : 27;
          localStorage.setItem('kd_frame_counter', String(state.frameCount));
          elFrameCounter.textContent = String(state.frameCount).padStart(2, '0');

          pendingExport = { blob, fileName };

          // 若手機瀏覽器支援原生檔案分享（iOS / Android），展開二選一抽屜方便直接存相簿或傳送
          let canNativeShare = false;
          try {
            const testFile = new File([blob], fileName, { type: 'image/jpeg' });
            canNativeShare = !!(navigator.share && (!navigator.canShare || navigator.canShare({ files: [testFile] })));
          } catch (_) {
            canNativeShare = false;
          }

          if (canNativeShare) {
            const kb = Math.round(blob.size / 1024);
            elExportMetaTitle.textContent = `${outW}×${outH} · ${kb} KB`;
            elNativeShareBtn.classList.remove('hidden');
            elExportSheet.classList.remove('hidden');
            elExportSheet.setAttribute('aria-hidden', 'false');
          } else {
            triggerBlobDownload(blob, fileName);
            showToast('沖印完成，已下載至相簿／下載資料夾');
          }
        }, 'image/jpeg', 0.92);
      } catch (err) {
        console.error(err);
        elExportBtn.disabled = false;
        showToast('沖印發生錯誤');
      }
    }, 30);
  }

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  initUI();
})();
