import more from './pages/zh-cn.js';

export default {
  more,
  lang: 'zh-CN',
  htmlLang: 'zh-CN',
  path: '/cn/',
  meta: {
    title: 'ZEROVECTOR — 香港虚拟资产监管科技 | 区块链分析 · 资产安全 · 数字取证',
    description:
      'ZEROVECTOR 是总部位于香港的虚拟资产监管科技（RegTech）企业，提供区块链分析与调查、钱包与资产安全方案，以及可供司法程序使用的数字取证与专家报告。',
  },
  nav: {
    services: '服务',
    products: '产品',
    technology: '技术与方法',
    about: '关于',
    cta: '委托咨询',
    menuLabel: '菜单',
  },
  hero: {
    eyebrow: '香港 · 虚拟资产监管科技',
    h1: ['让虚拟资产，', '经得起审视。'],
    lead: 'ZEROVECTOR 以区块链分析、资产安全与数字取证三大能力，为企业、个人与公共机构提供以证据标准构建的专业技术服务。',
    cta1: '发起咨询',
    cta2: '了解我们的服务',
    ticker: ['正在追踪 0x4f3a…9e2c', '第 3 跳 · 跨链桥转移', '聚类归因完成 ✓'],
    chip: '已归因 ✓',
  },
  trust: [
    { num: '多链', label: '交易路径分析' },
    { num: '可追溯', label: '证据来源' },
    { num: '事件响应', label: '按委托范围提供支持' },
    { num: '可复核', label: '分析方法与结论' },
  ],
  services: {
    title: '核心服务',
    sub: '从链上分析、资产安全到数字取证，以可复核的专业方法交付。',
    items: [
      {
        slug: 'investigations',
        icon: 'graph',
        title: '链上分析与调查',
        desc: '交易图谱分析、资金流向研判与风险归因，以可复核的方法论支持尽职调查、事件响应与争议处理。',
      },
      {
        slug: 'asset-security',
        icon: 'lock',
        title: '钱包与资产安全',
        desc: '针对硬件钱包漏洞、签名机制与私钥管理风险，提供安全评估、应急响应与长期监控方案，覆盖个人持有者与企业金库。',
      },
      {
        slug: 'digital-forensics',
        icon: 'doc',
        title: '数字取证与专家报告',
        desc: '证据保全、链上取证分析与可供司法程序使用的专家报告及证人支持。',
      },
      {
        slug: 'public-sector',
        icon: 'gov',
        title: '公共部门技术支持',
        desc: '仅为香港特别行政区及中国内地的依法授权机构提供技术能力建设、分析工具与案件协查支持。',
      },
    ],
  },
  products: {
    title: '产品',
    sub: '三款产品分别用于资产监控、链上情报分析和凭证泄露预警。',
    items: [
      {
        id: 'sealr',
        name: 'Sealr',
        logo: { type: 'img', src: '/brand/products/sealr.png', fill: true },
        status: 'iOS · App Store',
        desc: '用公开地址监控钱包动态，无需提供私钥。链上确认后发送转账提醒，送达时间受网络和通知设置影响。',
        chains: ['BTC', 'ETH', 'BNB', 'Polygon', 'TRON', 'SOL'],
        action: { text: 'App Store', href: 'https://apps.apple.com/app/id6798583130' },
        link: { text: '访问 sealr.io', href: 'https://sealr.io' },
      },
      {
        id: 'merkleclaw',
        name: 'MerkleClaw',
        logo: { type: 'img', src: '/brand/products/merkleclaw.svg' },
        status: 'macOS · Windows',
        action: { text: '下载', href: 'https://merkleclaw.com/download/' },
        desc: 'AI 驱动的链上情报引擎：交易图谱构建、聚类归因与行为建模，面向企业与机构分析团队的桌面级分析平台。',
        link: { text: '访问 merkleclaw.com', href: 'https://merkleclaw.com' },
      },
      {
        id: 'keylure',
        name: 'KeyLure',
        logo: { type: 'img', src: '/brand/products/keylure.svg', fill: true },
        status: '团队咨询',
        desc: '在获授权的环境中部署诱饵凭证。当监测端点收到请求，团队可收到告警，追查触发来源并复核记录。',
        action: { text: '咨询演示', href: 'contact/?topic=keylure' },
        link: { text: more.details, href: 'products/#keylure' },
      },
    ],
  },
  tech: {
    title: '技术与方法',
    sub: '一条可复核的分析管线：每一步都有明确的产出与留痕。',
    stages: [
      { title: '数据接入', desc: '全节点与多源链上数据采集，统一清洗、校验与标准化。', tag: '产出：链上原始数据集' },
      { title: '图谱构建', desc: '地址聚类与交易关系建模，构建可查询的资金流图谱。', tag: '产出：交易关系图谱' },
      { title: '归因分析', desc: '行为建模与跨链追踪，形成可复核的归因结论。', tag: '产出：归因分析结论' },
      { title: '证据输出', desc: '证据保全与链式保管，产出符合司法程序要求的报告。', tag: '产出：数字取证报告' },
    ],
    note: '我们的分析遵循可复核原则：方法透明、过程留痕、结论可验证，并可依需要出具符合司法程序要求的报告。',
  },
  about: {
    title: '关于 ZEROVECTOR',
    body: [
      'ZEROVECTOR 是一家专注于虚拟资产安全的监管科技（RegTech）企业，以链上分析、资产安全与数字取证为核心能力。我们深知去中心化带来自由，也带来风险——在这个匿名与透明并存的链上世界，我们为企业、个人与公共机构提供从事前防御、事中响应到事后取证的全周期技术支持。',
      '凭借香港国际金融中心的战略位置，我们深耕亚太并服务全球客户。“零向量”是坐标系的原点——我们致力于成为虚拟资产世界中立、可验证的专业参照系。',
    ],
    quote: '“技术为眼，证据为尺——在匿名世界重建可追责的信任。”',
  },
  contact: {
    title: '与我们的团队交流',
    desc: '无论您是企业、个人，还是公共机构，欢迎联系我们进行初步咨询评估。',
    emailLabel: '咨询邮箱',
    email: 'support@zerovector.hk',
    cta: '发送咨询邮件',
    responseNote: '普通咨询一般于 1–2 个工作日内回复',
  },
  footer: {
    tagline: '总部位于香港的虚拟资产监管科技企业：区块链分析 · 资产安全 · 数字取证。',
    cols: [
      {
        title: '服务',
        links: [
          { text: '链上分析与调查', href: 'services/investigations/' },
          { text: '钱包与资产安全', href: 'services/asset-security/' },
          { text: '数字取证与专家报告', href: 'services/digital-forensics/' },
          { text: '公共部门技术支持', href: 'services/public-sector/' },
        ],
      },
      {
        title: '产品',
        links: [
          { text: 'Sealr', href: 'https://sealr.io' },
          { text: 'MerkleClaw', href: 'https://merkleclaw.com' },
          { text: 'KeyLure', href: 'products/#keylure' },
        ],
      },
      {
        title: '公司',
        links: [
          { text: more.insights, href: 'insights/' },
          { text: '关于我们', href: 'about/' },
          { text: '委托咨询', href: 'contact/' },
        ],
      },
    ],
    complianceNote: '合规提示：本公司不经营虚拟资产交易平台，不提供交易撮合、兑换、代币发行融资、托管或投资建议等在香港须持牌或在中国内地被法律禁止的服务。本网站内容不构成任何投资建议或投资邀约。',
    legal: [
      { text: '法律声明', href: '/cn/legal.html' },
      { text: '隐私政策', href: '/cn/privacy.html' },
      { text: '服务条款', href: '/cn/terms.html' },
    ],
    copyright: 'ZEROVECTOR LIMITED · 香港 · 版权所有',
  },
};
