旅拍輕暗房｜Kansai Darkroom v1.0 MVP（超輕量離線 PWA 行動修圖與跨界排版工具）
================================================================================

【3 分鐘免費上架手機桌面 App（GitHub Pages 零成本教學）】
1. 登入 GitHub 建立一個新的公開儲存庫（例如 kansai-darkroom）。
2. 將本資料夾內的所有檔案（index.html、style.css、app.js、manifest.webmanifest、sw.js 與 icons/ 資料夾）上傳到該儲存庫根目錄。
3. 到儲存庫 Settings → Pages → Source 選擇 Deploy from a branch（main / root）並存檔。
4. 等約 1 分鐘出現 https://<你的帳號>.github.io/kansai-darkroom/ 網址後，用手機 Chrome 開啟一次。
5. 點 Chrome 右上選單「加到主畫面 / 安裝應用程式」，之後即使在舞鶴海邊、貴船山谷或飛航模式都能 100% 離線秒開全螢幕修圖！

【核心規格亮點】
- 核心網頁碼（HTML + CSS + JS + SW + Manifest）未壓縮總計不到 45 KB，極省手機空間。
- 雙軌防閃退引擎：即時滑桿僅跑 800px 代理畫布，存檔才用 1600px / 2048px 完整算圖並立刻釋放記憶體，專防舊款 Android 閃退。
- 內建 8 款冬旅底片預設（含 1/8 降採樣 CineStill 800T 紅暈與貴船雪紅保護）、預烘烤 256×256 無縫單色底片顆粒、64-bin RGB 直方圖＋雪地／朱紅雙色過曝斑馬紋、長按原圖對比。
- 內建 5 套跨界平面排版（黑膠側標真直書、1930s 鐵道硬券＋車站紀念章、80s 卡帶 J-Card、EXIF 極簡白框含免套件 APP1 讀取、古寺御朱印框）＋ MMCQ 自動吸色與 WCAG 對比校驗 ＋ 2026 IG 3:4／4:5 畫幅。
- 零額外 API 費用 Gemini Pro 提示詞接力器：一鍵複製防變形鎖定指令並呼叫 Android 原生分享面板直丟 Gemini App。
