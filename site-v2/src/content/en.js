export default {
  lang: 'en',
  htmlLang: 'en',
  path: '/en/',
  meta: {
    title: 'ZEROVECTOR — Virtual Asset RegTech, Hong Kong | Blockchain Analytics · Asset Security · Digital Forensics',
    description:
      'ZEROVECTOR is a Hong Kong–based virtual asset RegTech company providing blockchain analytics and investigations, wallet and asset security solutions, and digital forensics with expert reporting for legal proceedings.',
  },
  nav: {
    services: 'Services',
    products: 'Products',
    technology: 'Methodology',
    about: 'About',
    cta: 'Request a Consultation',
    menuLabel: 'Open menu',
  },
  hero: {
    eyebrow: 'Hong Kong · Virtual Asset RegTech',
    h1: ['Built to stand up', 'to scrutiny.'],
    lead: 'ZEROVECTOR delivers blockchain analytics, asset security and digital forensics — built to evidentiary standards — for enterprises, individuals and public institutions.',
    cta1: 'Request an Assessment',
    cta2: 'Explore Our Services',
    ticker: ['tracing 0x4f3a…9e2c', 'hop 3 · bridge transfer', 'cluster attributed ✓'],
    chip: 'ATTRIBUTED ✓',
  },
  trust: [
    { num: '100+', label: 'Chains & assets covered' },
    { num: 'Court-grade', label: 'Forensic reporting standard' },
    { num: '24/7', label: 'Incident response' },
    { num: 'Verifiable', label: 'Reproducible methodology' },
  ],
  services: {
    title: 'Core Services',
    sub: 'From on-chain analytics and asset security to digital forensics — delivered with reproducible methodology.',
    items: [
      {
        icon: 'graph',
        title: 'On-chain Analytics & Investigations',
        desc: 'Transaction-graph analytics, fund-flow tracing and risk attribution supporting due diligence, incident response and dispute resolution.',
      },
      {
        icon: 'lock',
        title: 'Wallet & Asset Security',
        desc: 'Security assessment, incident response and long-term monitoring for hardware-wallet vulnerabilities, signing and key-management risks — for individual holders and corporate treasuries.',
      },
      {
        icon: 'doc',
        title: 'Digital Forensics & Expert Reporting',
        desc: 'Evidence preservation, on-chain forensics, and expert reports and witness support suitable for legal proceedings.',
      },
      {
        icon: 'gov',
        title: 'Public Sector Solutions',
        desc: 'Capability building, analytics tooling and case support for duly authorized agencies in the Hong Kong SAR and Mainland China.',
      },
    ],
  },
  products: {
    title: 'Products',
    sub: 'Our products help teams monitor assets, analyze on-chain activity and detect possible credential exposure.',
    items: [
      {
        name: 'Sealr',
        logo: { type: 'img', src: '/brand/products/sealr.png', fill: true },
        status: 'Live on the iOS App Store · Android coming soon',
        live: true,
        desc: 'Non-custodial wallet monitoring: zero private keys, read-only architecture, alerts after chain confirmation. Delivery depends on the network, iOS and notification settings. Time Sensitive alerts may be delivered during Focus when permitted in your settings. Built for cold-wallet holders, corporate treasuries and multisig operators.',
        chains: 'BTC · ETH · BNB · Polygon · TRON · SOL',
        link: { text: 'Visit sealr.io', href: 'https://sealr.io' },
      },
      {
        name: 'MerkleClaw',
        logo: { type: 'img', src: '/brand/products/merkleclaw.svg' },
        desc: 'AI-powered on-chain intelligence engine: transaction-graph construction, clustering attribution and behavioral modeling for enterprise and institutional analyst teams.',
        link: { text: 'Visit merkleclaw.com', href: 'https://merkleclaw.com' },
      },
      {
        id: 'keylure',
        name: 'KeyLure',
        logo: { type: 'img', src: '/brand/products/keylure.svg', fill: true },
        desc: 'Web3 teams can place decoy credentials, such as simulated API keys or wallet recovery phrases, in environments they are authorized to monitor. When someone contacts the associated monitoring endpoint, KeyLure alerts the team and records which decoy triggered the alert for review.',
        link: { text: 'Ask about KeyLure', href: '#contact' },
      },
    ],
  },
  tech: {
    title: 'Technology & Methodology',
    sub: 'One reproducible analysis pipeline — every step leaves a defined output and an audit trail.',
    stages: [
      { title: 'Data Ingestion', desc: 'Full-node and multi-source collection — cleaned, validated and normalized.', tag: 'Output: raw on-chain dataset' },
      { title: 'Graph Construction', desc: 'Address clustering and transaction modeling into a queryable fund-flow graph.', tag: 'Output: transaction graph' },
      { title: 'Attribution Analysis', desc: 'Behavioral modeling and cross-chain tracing with reproducible findings.', tag: 'Output: attribution findings' },
      { title: 'Evidence Output', desc: 'Preservation and chain of custody — reports built for legal proceedings.', tag: 'Output: court-grade report' },
    ],
    note: 'Our work follows reproducibility principles — transparent methods, documented process, verifiable findings — with reports prepared to the standards required by legal proceedings where needed.',
  },
  about: {
    title: 'About ZEROVECTOR',
    body: [
      'ZEROVECTOR is a RegTech company dedicated to virtual asset security, built on on-chain analytics, asset security and court-grade digital forensics. Decentralization brings freedom — and risk. In an on-chain world where anonymity and transparency coexist, we support enterprises, individuals and public institutions across the full cycle: defense beforehand, response in the moment, forensics afterwards.',
      'From Hong Kong, an international financial centre, we serve the Asia-Pacific region and clients worldwide. A "zero vector" is the origin of a coordinate system — we aim to be the neutral, verifiable reference frame of the virtual asset world.',
    ],
    quote: '"Technology as our eyes, evidence as our measure — rebuilding accountable trust in an anonymous world."',
  },
  contact: {
    title: 'Talk to Our Team',
    desc: 'Whether you are an enterprise, an individual, or a public institution, contact us for an initial assessment.',
    emailLabel: 'Email',
    email: 'support@zerovector.hk',
    cta: 'Send an Inquiry',
    responseNote: 'We typically respond within 1–2 business days',
  },
  footer: {
    tagline: 'A Hong Kong–based virtual asset RegTech company: blockchain analytics · asset security · digital forensics.',
    cols: [
      {
        title: 'Services',
        links: [
          { text: 'On-chain Analytics & Investigations', href: '#services' },
          { text: 'Wallet & Asset Security', href: '#services' },
          { text: 'Digital Forensics & Expert Reporting', href: '#services' },
          { text: 'Public Sector Solutions', href: '#services' },
        ],
      },
      {
        title: 'Products',
        links: [
          { text: 'Sealr', href: 'https://sealr.io' },
          { text: 'MerkleClaw', href: 'https://merkleclaw.com' },
          { text: 'KeyLure', href: '#keylure' },
        ],
      },
      {
        title: 'Company',
        links: [
          { text: 'About', href: '#about' },
          { text: 'Contact', href: '#contact' },
        ],
      },
    ],
    complianceNote: 'Compliance note: ZEROVECTOR does not operate a virtual-asset trading platform and does not provide trade matching, exchange, token issuance, custody or investment advice — activities that require licensing in Hong Kong or are prohibited in Mainland China. Nothing on this site constitutes investment advice or solicitation.',
    legal: [
      { text: 'Legal Notice', href: '/en/legal.html' },
      { text: 'Privacy Policy', href: '/en/privacy.html' },
      { text: 'Terms of Service', href: '/en/terms.html' },
    ],
    copyright: 'ZEROVECTOR LIMITED · Hong Kong · All rights reserved',
  },
};
