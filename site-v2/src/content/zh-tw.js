export default {
  lang: 'zh-TW',
  htmlLang: 'zh-TW',
  path: '/',
  meta: {
    title: 'ZEROVECTOR — 香港虛擬資產監管科技 | 區塊鏈分析 · 資產安全 · 數字取證',
    description:
      'ZEROVECTOR 是總部位於香港的虛擬資產監管科技（RegTech）企業，提供區塊鏈分析與調查、錢包與資產安全方案，以及可供司法程序使用的數字取證與專家報告。',
  },
  nav: {
    services: '服務',
    products: '產品',
    technology: '技術與方法',
    about: '關於',
    cta: '委託諮詢',
    menuLabel: '開啟選單',
  },
  hero: {
    eyebrow: '香港 · 虛擬資產監管科技',
    h1: ['讓虛擬資產，', '經得起審視。'],
    lead: 'ZEROVECTOR 以區塊鏈分析、資產安全與數字取證三大能力，為企業、個人與公共機構提供以證據標準構建的專業技術服務。',
    cta1: '預約諮詢評估',
    cta2: '了解我們的服務',
    ticker: ['正在追蹤 0x4f3a…9e2c', '第 3 跳 · 跨鏈橋轉移', '聚類歸因完成 ✓'],
    chip: '已歸因 ✓',
  },
  trust: [
    { num: '100+', label: '公鏈與資產覆蓋' },
    { num: '法庭級', label: '取證報告標準' },
    { num: '7×24', label: '安全事件響應' },
    { num: '可複核', label: '分析方法論' },
  ],
  services: {
    title: '核心服務',
    sub: '從鏈上分析、資產安全到數字取證，以可複核的專業方法交付。',
    items: [
      {
        icon: 'graph',
        title: '鏈上分析與調查',
        desc: '交易圖譜分析、資金流向研判與風險歸因，以可複核的方法論支持盡職調查、事件響應與爭議處理。',
      },
      {
        icon: 'lock',
        title: '錢包與資產安全',
        desc: '針對硬件錢包漏洞、簽名機制與私鑰管理風險，提供安全評估、應急響應與長期監控方案，覆蓋個人持有者與企業金庫。',
      },
      {
        icon: 'doc',
        title: '數字取證與專家報告',
        desc: '證據保全、鏈上取證分析與可供司法程序使用的專家報告及證人支持。',
      },
      {
        icon: 'gov',
        title: '公共部門技術支持',
        desc: '為香港特別行政區與中國內地的依法授權機構，提供技術能力建設、分析工具與案件協查支持。',
      },
    ],
  },
  products: {
    title: '產品',
    sub: '三款產品分別用於資產監控、鏈上情報分析及憑證外洩預警。',
    items: [
      {
        name: 'Sealr',
        logo: { type: 'img', src: '/brand/products/sealr.png', fill: true },
        status: 'iOS 已上線 App Store · Android 即將推出',
        live: true,
        desc: '非託管錢包監控應用：零私鑰、只讀架構，鏈上確認後發送異動提醒。送達受網絡、iOS 和通知設定影響；允許「時效性通知」後，提醒可能在專注模式下送達。面向冷錢包持有人、企業金庫與多簽管理者。',
        chains: 'BTC · ETH · BNB · Polygon · TRON · SOL',
        link: { text: '造訪 sealr.io', href: 'https://sealr.io' },
      },
      {
        name: 'MerkleClaw',
        logo: { type: 'img', src: '/brand/products/merkleclaw.svg' },
        desc: 'AI 驅動的鏈上情報引擎：交易圖譜構建、聚類歸因與行為建模，面向企業與機構分析團隊的桌面級分析平台。',
        link: { text: '造訪 merkleclaw.com', href: 'https://merkleclaw.com' },
      },
      {
        id: 'keylure',
        name: 'KeyLure',
        logo: { type: 'img', src: '/brand/products/keylure.svg', fill: true },
        desc: 'KeyLure 讓 Web3 團隊在獲授權的環境中放置誘餌憑證，例如模擬 API 金鑰或錢包復原詞。當有人存取誘餌對應的監測端點，團隊便可收到告警，查明觸發的是哪一份誘餌，並覆核事件紀錄。',
        link: { text: '查詢 KeyLure', href: '#contact' },
      },
    ],
  },
  tech: {
    title: '技術與方法',
    sub: '一條可複核的分析管線：每一步都有明確的產出與留痕。',
    stages: [
      { title: '數據接入', desc: '全節點與多源鏈上數據採集，統一清洗、校驗與標準化。', tag: '產出：鏈上原始數據集' },
      { title: '圖譜構建', desc: '地址聚類與交易關係建模，構建可查詢的資金流圖譜。', tag: '產出：交易關係圖譜' },
      { title: '歸因分析', desc: '行為建模與跨鏈追蹤，形成可複核的歸因結論。', tag: '產出：歸因分析結論' },
      { title: '證據輸出', desc: '證據保全與鏈式保管，產出符合司法程序要求的報告。', tag: '產出：法庭級取證報告' },
    ],
    note: '我們的分析遵循可複核原則：方法透明、過程留痕、結論可驗證，並可依需要出具符合司法程序要求的報告。',
  },
  about: {
    title: '關於 ZEROVECTOR',
    body: [
      'ZEROVECTOR 是一家專注於虛擬資產安全的監管科技（RegTech）企業，以鏈上分析、資產安全與司法級數字取證為核心能力。我們深知去中心化帶來自由，也帶來風險——在這個匿名與透明並存的鏈上世界，我們為企業、個人與公共機構提供從事前防禦、事中響應到事後取證的全周期技術支持。',
      '憑藉香港國際金融中心的戰略位置，我們深耕亞太並服務全球客戶。「零向量」是坐標系的原點——我們致力於成為虛擬資產世界中立、可驗證的專業參照系。',
    ],
    quote: '「技術為眼，證據為尺——在匿名世界重建可追責的信任。」',
  },
  contact: {
    title: '與我們的團隊交流',
    desc: '無論您是企業、個人，還是公共機構，歡迎聯繫我們進行初步諮詢評估。',
    emailLabel: '諮詢郵箱',
    email: 'support@zerovector.hk',
    cta: '發送諮詢郵件',
    responseNote: '一般於 1–2 個工作日內回覆',
  },
  footer: {
    tagline: '總部位於香港的虛擬資產監管科技企業：區塊鏈分析 · 資產安全 · 數字取證。',
    cols: [
      {
        title: '服務',
        links: [
          { text: '鏈上分析與調查', href: '#services' },
          { text: '錢包與資產安全', href: '#services' },
          { text: '數字取證與專家報告', href: '#services' },
          { text: '公共部門技術支持', href: '#services' },
        ],
      },
      {
        title: '產品',
        links: [
          { text: 'Sealr', href: 'https://sealr.io' },
          { text: 'MerkleClaw', href: 'https://merkleclaw.com' },
          { text: 'KeyLure', href: '#keylure' },
        ],
      },
      {
        title: '公司',
        links: [
          { text: '關於我們', href: '#about' },
          { text: '委託諮詢', href: '#contact' },
        ],
      },
    ],
    complianceNote: '合規提示：本公司不經營虛擬資產交易平台，不提供交易撮合、兌換、代幣發行融資、託管或投資建議等於香港須持牌或於中國內地被法律禁止之服務。本網站內容不構成任何投資建議或投資邀約。',
    legal: [
      { text: '法律聲明', href: '/legal.html' },
      { text: '私隱政策', href: '/privacy.html' },
      { text: '服務條款', href: '/terms.html' },
    ],
    copyright: 'ZEROVECTOR LIMITED · 香港 · 版權所有',
  },
};
