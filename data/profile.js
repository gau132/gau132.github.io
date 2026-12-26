/**
 * GAU'S WORKS Personal Profile & Site Copy
 * Keep Page 1 quiet and concept-first.
 */

export const SITE_COPY = {
  zh: {
    brand: 'GAU'S WORKS',
    nav: {
      works: '作品',
      about: '關於',
    },
    hero: {
      title: '高浩哲',
      subtitle:
        '陽明交大資工碩士生，成大工業設計與工程科學雙主修。專注於平行運算、Edge AI、網路系統與軟硬體互動設計。',
      cta: '作品索引 →',
    },
    works: {
      title: '作品索引',
      viewLabel: '開啟專案 →',
      filters: [
        { id: 'all', label: '全部' },
        { id: 'os-memory', label: 'OS 與記憶體' },
        { id: 'parallel', label: '平行運算' },
        { id: 'networking', label: '網路系統' },
        { id: 'iot', label: 'IoT' },
        { id: 'ai-hci', label: 'AI 與 HCI' },
        { id: 'design', label: '設計與硬體' },
      ],
    },
    about: {
      title: '關於與經歷',
      educationTitle: '學歷',
      honorsTitle: '獲獎與計畫',
    },
    projectPage: {
      back: '返回作品',
      whatBuilt: '這個作品在做什麼',
      pao: {
        problem: '01 / PROBLEM · 問題',
        approach: '02 / APPROACH · 解法',
        outcome: '03 / OUTCOME · 結果',
      },
      roleAndCaps: '個人負責與運用能力',
      bottleneckLabel: 'BOTTLENECK',
      decisionLabel: 'DECISION',
      pipelineTitle: '系統資料流管線',
      methodsTitle: '實作工具與方法',
      methodCols: {
        layer: '面向',
        tech: '工具與技術',
        detail: '實作方式與成果',
      },
      galleryTitle: '實機與細節記錄',
      demoLink: '觀看展示影片',
      activeNote: '持續更新中，之後將補上新版後端與實測結果',
      prev: '上一個作品',
      next: '下一個作品',
    },
    footer: {
      left: '高浩哲 Hau-Je Gau',
      right: 'NYCU CS · NCKU ID × ES',
    },
  },
  en: {
    brand: 'GAU'S WORKS',
    nav: {
      works: 'Works',
      about: 'About',
    },
    hero: {
      title: 'Hau-Je Gau',
      subtitle:
        'NYCU CS Master student with NCKU Industrial Design and Engineering Science double major. Working across parallel computing, Edge AI, networked systems, and hardware-software HCI.',
      cta: 'Project index →',
    },
    works: {
      title: 'Project index',
      viewLabel: 'Open project →',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'os-memory', label: 'OS & Memory' },
        { id: 'parallel', label: 'Parallel' },
        { id: 'networking', label: 'Networking' },
        { id: 'iot', label: 'IoT' },
        { id: 'ai-hci', label: 'AI & HCI' },
        { id: 'design', label: 'Design & HW' },
      ],
    },
    about: {
      title: 'About & background',
      educationTitle: 'Education',
      honorsTitle: 'Honors',
    },
    projectPage: {
      back: 'All works',
      whatBuilt: 'What this project does',
      pao: {
        problem: '01 / PROBLEM',
        approach: '02 / APPROACH',
        outcome: '03 / OUTCOME',
      },
      roleAndCaps: 'Role & applied capabilities',
      bottleneckLabel: 'BOTTLENECK',
      decisionLabel: 'DECISION',
      pipelineTitle: 'System pipeline flow',
      methodsTitle: 'Tools & implementation',
      methodCols: {
        layer: 'Layer',
        tech: 'Tools & stack',
        detail: 'How it produced the result',
      },
      galleryTitle: 'Hardware & interface details',
      demoLink: 'Watch demo video',
      activeNote: 'In active development; updated backend data will be added soon',
      prev: 'Previous work',
      next: 'Next work',
    },
    footer: {
      left: 'Hau-Je Gau',
      right: 'NYCU CS · NCKU ID × ES',
    },
  },
};

export const PROFILE = {
  /**
   * Optional Hero Media Slot.
   * Set to null until you choose what visual/photo/video to display on Page 1.
   * Example:
   *   heroMedia: { type: 'image', src: './assets/my-hero.jpg', alt: 'Hero visual' }
   */
  heroMedia: {
    type: 'studio-object',
    projectId: 'muscimi-senior-game',
    src: './assets/projects/clean/muscimi-exploded-hero.png',
    alt: 'MuscIMI exploded wireless controller',
    callouts: [
      {
        pos: 'left-top',
        code: '01 // 9-AXIS IMU',
        desc: { zh: '人體工學握把姿態感測', en: 'Ergonomic gesture shell' },
      },
      {
        pos: 'right-mid',
        code: '02 // nRF24L01 → HID',
        desc: { zh: '低延遲無線橋接', en: 'Zero-drop RF bridge' },
      },
      {
        pos: 'left-bottom',
        code: '03 // DUAL HAPTICS',
        desc: { zh: '震動馬達與 RGB 回饋', en: 'Tactile & LED matrix' },
      },
    ],
  },
  name: {
    zh: '高浩哲',
    en: 'Hau-Je Gau',
  },
  affiliation: {
    zh: '國立陽明交通大學 資訊科學與工程研究所 碩士班',
    en: 'M.S. Student, Computer Science & Engineering, NYCU',
  },
  portrait: './assets/projects/clean/portrait.png',
  bio: {
    zh: [
      '就讀於國立陽明交通大學資訊科學與工程研究所，研究領域為人機互動（HCI）；大學畢業於國立成功大學工業設計系，並雙主修工程科學系。',
      '作品橫跨 CUDA 與 SIMD 平行加速、Edge AI 推論優化、C++ 非同步網路系統、GIS 資料庫應用，以及嵌入式硬體原型與工業設計機構開發。',
    ],
    en: [
      'Master student in Computer Science at NYCU focusing on Human-Computer Interaction, holding a double-major Bachelor degree from NCKU in Industrial Design and Engineering Science.',
      'My work bridges CUDA and SIMD acceleration, Edge AI optimization, C++ asynchronous networking, GIS web systems, embedded hardware prototyping, and industrial design.',
    ],
  },
  cv: {
    label: { zh: '下載 CV', en: 'Download CV' },
    href: './assets/Hau-Je_Gau_CV.pdf',
  },
  links: [
    { label: 'GitHub (@gau132)', href: 'https://github.com/gau132' },
    { label: 'a136575658@gmail.com', href: 'mailto:a136575658@gmail.com' },
  ],
  education: [
    {
      period: '2025.09–Present',
      institution: {
        zh: '國立陽明交通大學 (NYCU)',
        en: 'National Yang Ming Chiao Tung University',
      },
      detail: {
        zh: '資訊科學與工程研究所 碩士班',
        en: 'M.S. in Computer Science and Engineering',
      },
    },
    {
      period: '2020.09–2025.06',
      institution: {
        zh: '國立成功大學 (NCKU)',
        en: 'National Cheng Kung University',
      },
      detail: {
        zh: '工業設計系 主修 · 工程科學系 雙主修',
        en: 'B.S. Industrial Design (Major) & Engineering Science (Double Major)',
      },
    },
  ],
  honors: [
    {
      period: '2024',
      title: {
        zh: '最佳創意獎',
        en: 'Best Creative Award',
      },
      detail: {
        zh: '成大工業設計系 113 級畢業設計展 · 繪繪好手 FLEXI-ART',
        en: 'NCKU ID 113 Graduation Exhibition · FLEXI-ART',
      },
    },
    {
      period: '2023',
      title: {
        zh: '成大第 13 屆職業生涯教練計畫 瑞儀光電組',
        en: '13th NCKU Career Coaching Program (Radiant Opto-Electronics)',
      },
      detail: {
        zh: '產學合作培育計畫結業',
        en: 'Industry mentorship program',
      },
    },
    {
      period: '2022',
      title: {
        zh: 'Best of the Best 與 Silver Award',
        en: 'Best of the Best & Silver Award',
      },
      detail: {
        zh: '成大工業設計系期末展 · 肌促MI',
        en: 'NCKU ID Winter Exhibition · MuscIMI',
      },
    },
  ],
};
