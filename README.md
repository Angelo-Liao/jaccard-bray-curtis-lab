# 生態群落分析公式互動指南（晨傑的大四專題方法學導讀）

專為大四專題讀者打造的互動式靜態網站（零外部依賴、離線與 GitHub Pages 皆可流暢開啟），透過即時互動圖表、逐步公式帶入與原始論文脈絡，深入淺出講解比較 **公民科學（iNaturalist 觀察筆數）** 與 **專家調查（樣區植物累積覆蓋度）** 時所採用的核心統計指標：

- **01 Jaccard 相似度與相異度**（J, D_J）— 動態文氏圖與 a, b, c 滑桿
- **02 Beta 多樣性拆解：替換 vs. 巢狀**（β_jac = β_jtu + β_jne）— 互動式物種有無矩陣與 Baselga (2012) 等豐富度虛線框圖解
- **03 Bray–Curtis 相對組成**（BC_s, BC_d）— 相對比例標準化與重疊面積長條圖
- **04 Spearman 等級相關**（ρ_common vs. ρ_union）— 名次斜率連線圖與聯集補 0 效應對比
- **05 綜合指標對照表、情境速查與 R 實作邏輯**
- **06 完整原始論文文獻庫**（含主題篩選與一鍵複製引用）

## 本地預覽

直接雙擊 `index.html` 在瀏覽器中開啟即可使用。

## 部署至 GitHub Pages

1. 在終端機將此資料夾連到你的 GitHub 儲存庫並推送：

```bash
git remote add origin <你的 GitHub 專案網址>
git push -u origin main
```

2. 前往 GitHub 儲存庫的 **Settings → Pages**：
   - **Source** 選擇 **Deploy from a branch**
   - **Branch** 選擇 `main` 與 `/ (root)`，按下 **Save**。
3. 等待約 1 分鐘，GitHub Pages 就會自動上線。
