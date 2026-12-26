================================================================
旅拍輕暗房｜QuickSnap Darkroom v5.5（GitHub Pages PWA 完整覆蓋包）
================================================================

【如何更新到 GitHub（kansai-darkroom-main）】
1. 保留儲存庫裡原本的 `app.js`（49 捲底片核心）、`style.css`、`manifest.webmanifest`、`icons/` 完全不動。
2. 將本包這 4 個檔案放進 `kansai-darkroom-main` 根目錄覆蓋上傳（commit & push）：
   - index.html
   - sw.js（已升版至 kansai-darkroom-v5.5.0）
   - ig2026-addon.js
   - ig2026-addon.css
3. GitHub Pages 部署後，手機重新整理一次即生效（離線模式完整可用）。

【v5.5 把三塊 IG 2026 完整收進原版 PWA（49 + 8 = 57 捲底片、11 + 2 = 13 款相紙）】
1. 底片捲 → 點橘框「IG 2026」分類，展開 8 款 2026 IG 主流濾鏡：
   - 奶油日常 Cream Soft、韓系清透 Berry Clean、2000s 復古 CCD、Dazz 懷舊 CPM35、
     富士負片 Classic Neg、CineStill 800T 夜拍（真實紅橙光暈 Halation）、
     冬日港町 Portra Cold、暗黑電影 Noir。
   - 附 4 支微調拉桿（濃度、光暈、顆粒、色溫）；切回其他分類自動退回原本 49 捲不互打。
2. 相紙 → 點「萊卡 EXIF 框」或「135 齒孔黑框」（可自由搭原本 49 捲或新 8 捲 IG 濾鏡）：
   - 內建地點、焦段日期、Spotify 曲名條欄位，以及 4:5／3:4／原比例即時切換。
3. 暗房 → 裁切水平 →「2026 IG 格線」可開 3:4 個人頁裁切安全線與 2/3 格輪播切線；
   出片抽屜內可直接輸出 IG 4:5 (1080×1350)、IG 3:4 滿版 (1080×1440)、無縫 2 格與無縫 3 格輪播。
