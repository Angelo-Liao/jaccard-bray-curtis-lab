# 群落有多像：Jaccard × Bray–Curtis

繁體中文互動教學網站。以合成植物資料比較二元 Jaccard 與非負量資料的 Bray–Curtis；包含公式拆解、資料轉換、空樣本處理、原始論文與代表性教科書的教學脈絡，以及獨立內容／數值查核。

## 使用

直接開啟 `dist/index.html`，或執行 `python3 -m http.server 8000 --directory dist`。純 HTML/CSS/JavaScript，無 API key、無後端、無資料上傳。

## 開發與驗證

Node.js + `npm install` 後執行 `npm test`。

- `dist/math.js`：純計算函數，可供測試直接引用。
- `tests/cases.json`：8 組合成示例。
- `tests/independent-qa.cjs`：獨立差額公式及性質查核。
- `tests/ui.cjs`：DOM 操作、輸入、顯示、連結與本機素材驗證。
- `docs/REVIEW.md`：已驗證、修正與未驗證範圍。
- `docs/SOURCES.md`：書目、閱讀深度與內容歸屬。

所有數據都是合成示例，不是真實植物調查。圖解為本站重繪，手繪樣框插圖由 AI 生成，並不提供計算株數或物種鑑定依據。使用者提供的風格參考圖未納入 repo。

## 明確限制

- 雙空樣本原式為 0/0，本站顯示無法比較。SciPy 對空集合 Jaccard 距離採 0 慣例，並非本站政策。
- Bray–Curtis 一律限非負、同量綱且可比較的資料；相對比例轉換不會自動修正調查偏差。
- Jaccard 固定為二元版本；二元 Bray–Curtis 對應 Sørensen–Dice，不等於 Jaccard。
- 本版已完成數值、DOM、來源審查。實際瀏覽器排版驗證受執行環境限制，未列為通過；見查核報告。
- 公開程式碼不代表原始論文或教科書另獲重製授權；repo 僅提供原創摘要與來源連結，不附全文掃描。
