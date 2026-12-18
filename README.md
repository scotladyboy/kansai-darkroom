# 旅拍輕暗房｜QuickSnap Darkroom v3.5

純前端離線口袋底片暗房 PWA（32 捲底片、10 款繁體中文簡約與類手寫字型、等比不壓縮橫／直寫手寫明信片）。

## v3.5 重點修正與升級
1. **徹底修正親筆手寫壓縮變形**：
   - 改採嚴格等比縮放渲染（`Math.min(rw/srcW, rh/srcH)`），筆跡座標與筆尖粗細均依原始畫板比例等比適配，無論橫拍、直拍或套用橫版／直排明信片都完全不壓扁。
2. **手寫板新增「直寫信箋」模式**：
   - 親筆手寫板支援一鍵切換 `橫寫信紙（640×280）` 與 `直寫信箋（360×520，三欄直排格線）`，並與明信片的 `橫版郵戳 / 直排書信` 自動聯動，兩種方向筆跡獨立保存。
3. **新增 10 款繁體中文特色字型（按需載入＋SW 永久離線快取）**：
   - **簡約印刷 6 款**：極簡黑體（Noto Sans TC）、古典黑體（Chocolate Classical Sans）、細明宋體（Noto Serif TC）、傳承宋體（Cactus Classical Serif）、台灣粉圓（Huninn）、機械等寬（LXGW WenKai Mono TC）。
   - **類手寫體 4 款**：霞鶩文楷（LXGW WenKai TC）、芫荽硬筆（Iansui）、細字鋼筆（Zen Kurenaido）、隨性麥克筆（LXGW Marker Gothic）。
   - 首次選字僅透過 Google Fonts unicode-range 下載畫面實際用到的字集（數十 KB），並由新版 `sw.js` (`v3.5.0`) 永久快取，後續完全離線也能正常印出。
