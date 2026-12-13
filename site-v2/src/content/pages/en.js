export default {
  locale: "en_GB",
  skip: "Skip to content",
  navigation: "Main navigation",
  language: "Language",
  facts: "Service features",
  demo: "Illustration",
  insights: "Insights",
  details: "Details",
  home: "Home",
  process: "How an engagement works",
  compare: "Compare products",
  sample: "Read a sample analysis",
  use: {
    sealr: "For cold wallet holders and multisig teams. Review the direction, amount and transaction hash. Coverage varies by network.",
    merkleclaw: "For analysts. Start with a transaction or address and map related transfers for a second reviewer.",
    keylure: "For Web3 teams managing development and test environments. An alert records a request to a monitored endpoint. Its cause still needs review."
  },
  steps: [
    {
      title: "Initial assessment",
      body: "Outline the question, networks and time period. Start with a brief summary."
    },
    {
      title: "Agree on scope",
      body: "Agree in writing on authorization, data handling, deliverables and timing."
    },
    {
      title: "Technical analysis",
      body: "Document sources and methods, and flag assumptions that need testing."
    },
    {
      title: "Delivery and review",
      body: "Deliver the agreed findings with limitations and steps to reproduce them."
    }
  ],
  scope: "When to use this service",
  outputs: "Example deliverables",
  prepare: "What to include",
  limit: "The written engagement sets the scope, timing and deliverables.",
  services: {
    investigations: [
      "A counterparty questions where a transfer went, or a review requires a timeline across several addresses. We define the period and network, then reconstruct each transfer.",
      "A flow diagram, a timeline with transaction hashes and a list of unverified address links with supporting observations.",
      "Name the network, approximate date and route in question. You can omit addresses and counterparty names initially."
    ],
    "asset-security": [
      "Review signing, approval and monitoring procedures when changing a multisig setup, checking cold wallet access or investigating an unexpected transfer.",
      "A map of permissions and approvals, prioritized findings and a checklist for reviewing changes.",
      "Describe the wallet type, number of users and process in question. Omit keys, recovery phrases and login credentials."
    ],
    "digital-forensics": [
      "For legal and dispute teams documenting where records came from, when they were collected and how an analyst reached a conclusion.",
      "A material index, custody and handover records, and a technical report with review steps and limitations.",
      "Describe the intended use, questions and deadline. Agree on a handover method before sharing original files."
    ],
    "public-sector": [
      "Available exclusively to duly authorized agencies in the Hong Kong SAR and Mainland China. Training and technical assistance follow the authorized scope.",
      "Exercises with synthetic data, tool guides, technical questions and a summary of assistance provided.",
      "Use an official email address and indicate the jurisdiction, scope of authority and contact role. Exclude case materials from the first message."
    ]
  },
  topic: "Choose a topic",
  subject: "Email subject",
  compose: "Open email draft",
  copy: "Copy email address",
  copied: "Address copied",
  manual: "Select the email address above and copy it manually.",
  topics: {
    business: "Business inquiry",
    individual: "Individual inquiry",
    professional: "Law firms and professional services",
    product: "Product inquiry"
  },
  groups: [
    "Client type",
    "Services",
    "Products"
  ],
  safety: "Never include private keys, recovery phrases, passwords or verification codes. Start with a brief summary.",
  mailHint: "Edit the draft in your email app or copy the address to write your own message. You decide when to send it.",
  emergency: "This inbox is for general inquiries. For urgent incidents, existing clients should follow the contact procedures and response times in their agreement.",
  title: "What can a transfer prove?",
  intro: "A worked example separating recorded events from inferences and open questions. All records below are fictional.",
  illustrative: "Sample report · Fictional addresses and amounts",
  question: "Question",
  questionBody: "After address A sent 100 units, can we establish that 70 of those units reached C?",
  observed: "Observations",
  observedBody: "Two entries on the same network for the same asset show B receiving 100 units from A and sending 70 units to C four minutes later.",
  inference: "Conclusion and limits",
  inferenceBody: "The sequence is consistent with that route. B may have had a prior balance or other deposits. The two records alone cannot establish the source of the 70 units or identify who controls either address.",
  review: "Review checklist",
  reviewBody: "Check the network, asset identifier, transaction hashes, execution status and time zone. Reconcile the opening balance and all movements at B. Record sources, retrieval times and any gaps.",
  who: "How we work together",
  whoBody: "Our technical team organizes transaction records, reviews wallet workflows and prepares reports. Clients can check findings against the source index and analysis steps. Consult a lawyer for legal advice.",
  coverage: "Network coverage",
  coverageBody: "Sealr covers BTC, ETH, BNB Chain, Polygon, TRON and Solana. Asset and event support varies by network. We confirm coverage separately for each investigation."
};
