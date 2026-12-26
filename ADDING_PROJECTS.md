# 如何擴充新作品 (How to Add or Update Projects)

本網站採用**完全資料驅動、零建置步驟（Zero-Build）**架構，所有設計規範集中在 `styles/tokens.css`，所有作品資料集中在 `data/projects.js`。日後從另一台電腦同步新作品（例如更新後的 `test_seach_server`、未來的 HCI 論文系統或其他專案）時，不需要改寫版面 HTML 或 CSS，即可維持 100% 統一視覺風格。

## 步驟〇：之後決定首頁主視覺時（1 行設定）

目前首頁已移除 AI 鏡頭圖，並預留獨立的 `PROFILE.heroMedia` 主視覺槽位。未來決定好要放的照片、3D CAD 渲染圖或展示影片時，只要打開 `data/profile.js` 修改這一行：

```js
heroMedia: {
  type: 'image', // 或 'video'
  src: './assets/my-hero.jpg',
  alt: '主視覺說明',
},
```

系統就會自動在首頁標題與精選產品列表之間插入 16:7 全幅主視覺區塊；若維持 `null` 則完全隱藏、不留空白框。

## 步驟一：放入圖片素材（選填）

將新作品的截圖、成品照或架構圖放到 `assets/projects/`（建議寬度 1200–1600px，JPG 或 PNG）。

## 步驟二：在 `data/projects.js` 新增一筆物件

打開 `data/projects.js`，在 `PROJECTS` 陣列中貼入以下範本並填入內容：

```js
{
  id: 'my-new-project',                 // 唯一識別碼，會自動產生分享網址 #project/my-new-project
  category: 'systems',                  // 'systems' | 'hci' | 'design'
  featured: false,                      // true 會以跨欄重點版型顯示於上方
  status: 'published',                  // 'published' 或 'active'（顯示持續迭代中提示）
  year: '2026',
  domainLabel: { zh: '系統領域', en: 'Domain Label' },
  title: { zh: '中文作品標題', en: 'English Project Title' },
  summary: { zh: '兩句話講清楚做了什麼與核心結果。', en: 'Two-sentence concise summary.' },
  headlineOutcome: { zh: '關鍵量化成果', en: 'Key verified metric' },
  roleShort: { zh: '個人負責項目一句話摘要', en: 'Concise personal role summary' },
  metrics: [
    { label: { zh: '指標一', en: 'Metric 1' }, value: '12.4x', accent: true },
    { label: { zh: '指標二', en: 'Metric 2' }, value: '95.2%' },
  ],
  whatBuilt: {
    zh: '清楚說明這個專案要解決什麼問題、實際做出了什麼成品。',
    en: 'Explain the problem context and concrete artifact built.',
  },
  myRole: {
    zh: [
      '第一項個人負責與運用的能力。',
      '第二項關鍵工程難點與解法。',
    ],
    en: [
      'First key responsibility and capability.',
      'Second engineering challenge and solution.',
    ],
  },
  methods: [
    {
      layer: { zh: '架構層級', en: 'Layer' },
      tech: 'Tool A, Framework B',
      detail: { zh: '如何運用這項工具做出成果。', en: 'How this tool produced the outcome.' },
    },
  ],
  coverImage: './assets/projects/my-new-project.jpg',
  gallery: [
    {
      src: './assets/projects/my-new-project.jpg',
      caption: { zh: '圖片說明', en: 'Figure caption' },
    },
  ],
}
```

## 步驟三：連動能力矩陣（選填）

打開 `data/profile.js`，將新專案的 `id` 加入 `CAPABILITY_MATRIX` 對應的能力列 `projectIds` 陣列中，能力總表與專案數條形圖就會自動更新。

## 步驟四：部署到 GitHub Pages

本專案根目錄即為靜態網站入口（`index.html`），所有路徑均採相對路徑（`./...`）：

1. 將變更提交並推送至 `https://github.com/gau132/personal_page` 的 `main` 分支。
2. 於 GitHub Repository 進入 **Settings → Pages → Build and deployment**。
3. Source 選擇 **Deploy from a branch**，Branch 選擇 **`main` / `/ (root)`** 並儲存，即可透過 `https://gau132.github.io/personal_page/` 瀏覽。
