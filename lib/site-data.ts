import {
  ShieldCheck,
  Calculator,
  Lightbulb,
  Handshake,
  AlertTriangle,
  BookOpen,
  type LucideIcon,
} from "lucide-react"

export const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Client stories", href: "/case-studies" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
]

export type Service = {
  slug: string
  title: string
  icon: LucideIcon
  summary: string
  description: string
  capabilities: string[]
}

export const services: Service[] = [
  {
    slug: "audit-assurance",
    title: "Audit & Assurance",
    icon: ShieldCheck,
    summary:
      "Independent assurance that strengthens confidence in your financial reporting and controls.",
    description:
      "We deliver rigorous, technology-enabled audits that give boards, investors and regulators confidence in the numbers. Our teams combine deep sector knowledge with a relentless focus on quality.",
    capabilities: [
      "Financial statement audits",
      "Internal controls & SOX readiness",
      "IFRS & US GAAP reporting",
      "ESG & sustainability assurance",
    ],
  },
  {
    slug: "tax-advisory",
    title: "Tax Advisory",
    icon: Calculator,
    summary:
      "Strategic tax planning and compliance that keeps you ahead of a shifting regulatory landscape.",
    description:
      "From corporate structuring to cross-border transactions, we help you manage tax risk and unlock value while staying fully compliant across every jurisdiction you operate in.",
    capabilities: [
      "Corporate & international tax",
      "Transfer pricing",
      "VAT & indirect tax",
      "Tax controversy & disputes",
    ],
  },
  {
    slug: "consulting-strategy",
    title: "Consulting & Strategy",
    icon: Lightbulb,
    summary:
      "Strategy, operations and technology consulting that turns ambition into measurable outcomes.",
    description:
      "We partner with leadership teams to set strategy, transform operating models and deploy technology that drives sustainable growth and resilience.",
    capabilities: [
      "Growth & corporate strategy",
      "Operating model design",
      "Digital & technology transformation",
      "Finance function modernization",
    ],
  },
  {
    slug: "deals-ma",
    title: "Deals / M&A",
    icon: Handshake,
    summary:
      "End-to-end deal advisory across the full transaction lifecycle, from origination to integration.",
    description:
      "Whether you are acquiring, divesting or raising capital, our deals specialists help you move with conviction and capture value at every stage of the transaction.",
    capabilities: [
      "Buy-side & sell-side due diligence",
      "Valuations & modelling",
      "Capital raising",
      "Post-merger integration",
    ],
  },
  {
    slug: "risk-compliance",
    title: "Risk & Compliance",
    icon: AlertTriangle,
    summary:
      "Frameworks that help you anticipate, manage and respond to risk with confidence.",
    description:
      "We help organizations build resilient risk and compliance programs that protect reputation, satisfy regulators and create a foundation for confident decision-making.",
    capabilities: [
      "Enterprise risk management",
      "Regulatory & financial crime compliance",
      "Cyber & data resilience",
      "Internal audit transformation",
    ],
  },
  {
    slug: "accounting-bookkeeping",
    title: "Accounting & Bookkeeping",
    icon: BookOpen,
    summary:
      "Reliable, scalable finance operations so you can focus on running and growing your business.",
    description:
      "Our managed accounting services give you accurate books, timely reporting and a finance backbone that scales with you, from start-up to enterprise.",
    capabilities: [
      "Bookkeeping & management accounts",
      "Payroll & statutory reporting",
      "Financial planning & analysis",
      "Outsourced finance function",
    ],
  },
]

export const industries = [
  {
    name: "Financial Services",
    description:
      "Banks, insurers and asset managers navigating regulation, risk and digital disruption.",
  },
  {
    name: "Technology, Media & Telecom",
    description:
      "High-growth and established players scaling products, platforms and global teams.",
  },
  {
    name: "Energy & Utilities",
    description:
      "Organizations balancing the energy transition with operational and financial performance.",
  },
  {
    name: "Healthcare & Life Sciences",
    description:
      "Providers and innovators delivering outcomes under intense cost and compliance pressure.",
  },
  {
    name: "Consumer & Retail",
    description:
      "Brands reimagining supply chains, channels and customer experience.",
  },
  {
    name: "Real Estate & Construction",
    description:
      "Developers and investors managing capital-intensive, long-horizon assets.",
  },
  {
    name: "Public Sector",
    description:
      "Government and not-for-profit entities driving accountability and impact.",
  },
  {
    name: "Industrial Manufacturing",
    description:
      "Manufacturers optimizing operations, resilience and sustainable growth.",
  },
]

export type Insight = {
  slug: string
  category: string
  title: string
  excerpt: string
  date: string
  readTime: string
  author?: string
  authorRole?: string
  body?: string[]
  keyTakeaways?: string[]
}

export const insights: Insight[] = [
  {
    slug: "global-tax-outlook-2026",
    category: "Tax",
    title: "Global Tax Outlook 2026: navigating the new minimum tax era",
    excerpt:
      "As Pillar Two rules take hold worldwide, finance leaders must rethink structures, data and compliance to stay ahead.",
    date: "May 2026",
    readTime: "8 min read",
    author: "Khalid Al Otaibi",
    authorRole: "Partner, Tax Advisory",
    keyTakeaways: [
      "Pillar Two is now in force in more than 35 jurisdictions; GCC groups with international footprints can no longer treat it as optional planning.",
      "Effective tax rate by entity, not by group, is the new compliance unit — and most finance systems were not built to report it.",
      "The window to redesign holding structures and intercompany arrangements before the first top-up tax filings is closing fast.",
    ],
    body: [
      "The OECD's global minimum tax framework, known as Pillar Two, was once a distant policy debate. In 2026 it is a live compliance obligation for any group with consolidated revenue above EUR 750 million — and the practical implications are now landing on the desks of CFOs across the GCC.",
      "For regional groups that have historically operated under low or zero-rate regimes, the central change is conceptual. Tax is no longer a question of statutory rate. It is a question of jurisdictional effective tax rate calculated under a new, prescribed set of rules, with top-up tax payable wherever that rate falls below 15 per cent. Many groups that believed they were comfortably compliant are discovering, on first modelling, that they are not.",
      "Three workstreams are now consuming most of the energy in finance functions we work with. First, data: the Pillar Two calculation requires GloBE income, covered taxes and a handful of permanent adjustments at the entity level, and very few ERP and consolidation systems were configured to produce them. Second, structure: legacy holding arrangements that made sense in a pre-Pillar Two world can amplify top-up exposure rather than reduce it. Third, governance: the calculation needs to be controlled, auditable and signed off in the same way as any other material number in the financial statements.",
      "The groups we see managing this best have stopped treating Pillar Two as a tax-team problem. They have built a cross-functional programme that pulls in finance, tax, technology and legal, with a clear executive sponsor. They have run a first-pass model on prior-year data to understand where the exposure actually sits — and, critically, they have done it early enough that there is still time to act on the result.",
      "For groups that have not yet started, the most useful first step is the smallest one: a half-day workshop that maps your legal entity footprint against the Pillar Two thresholds and produces a directional view of where top-up tax could arise. From there, the path forward becomes much clearer.",
    ],
  },
  {
    slug: "ai-in-the-finance-function",
    category: "Consulting",
    title: "AI in the finance function: from pilots to production",
    excerpt:
      "CFOs are moving beyond experimentation. We examine what separates the organisations capturing real value.",
    date: "April 2026",
    readTime: "6 min read",
    author: "Yasmin Haddad",
    authorRole: "Partner, Consulting & Strategy",
    keyTakeaways: [
      "Most finance AI pilots stall not because the technology fails, but because no one owns the operating-model change required to deploy it at scale.",
      "The teams capturing value are starting with the close, forecasting and controls — not with novelty use cases.",
      "Governance is a feature, not a tax: clear ownership, model risk controls and audit trails are what make finance AI investable.",
    ],
    body: [
      "Two years ago, the question in CFO offices was whether to experiment with generative AI. Today it is why so many of those experiments have failed to escape the proof-of-concept stage. The technology is not the bottleneck. The operating model is.",
      "The pattern is familiar. A finance team builds a promising use case — automated commentary on management accounts, anomaly detection over the general ledger, an analyst co-pilot grounded in policy documents. The demo lands well. And then nothing happens. The pilot does not have an owner with budget. The data feeding it is not on a maintained pipeline. The output has not been validated against the controls regime. The auditors have questions no one has answered.",
      "Finance leaders who have moved beyond this pattern share a small set of habits. They start with workflows where the value is measurable in close days, error rates or analyst hours, not in vanity metrics. They invest as much in the data plumbing and model governance as in the model itself. And they treat AI deployment as a change programme, not a software install — with clear ownership, training and a path from pilot to production agreed before the first prompt is written.",
      "The opportunity for finance functions is real and, in our view, larger than the early-cycle hype suggested. But it accrues to organisations that treat AI as a discipline, not as a demo.",
    ],
  },
  {
    slug: "esg-assurance-mandate",
    category: "Audit",
    title: "The ESG assurance mandate: getting reporting-ready",
    excerpt:
      "New disclosure regimes are turning sustainability data into audited information. Here is how to prepare.",
    date: "April 2026",
    readTime: "7 min read",
    author: "Noura Al Saadi",
    authorRole: "Partner, Audit & Assurance",
    keyTakeaways: [
      "Sustainability disclosures are moving from voluntary narrative to audited financial-grade information, on a tight regulatory timeline.",
      "The single biggest readiness gap is data lineage — most sustainability metrics cannot today be traced to a controlled source system.",
      "Limited assurance is the on-ramp; reasonable assurance is the destination, and the controls work to get there is multi-year.",
    ],
    body: [
      "Sustainability reporting has, for most of its history, sat outside the perimeter of the financial statement audit. That is changing quickly. Across the EU, the UK and increasingly the GCC, the same disclosure frameworks that define what gets reported also now define how it gets assured — and by whom.",
      "The implication for preparers is significant. A metric that previously could be estimated, approximated and footnoted now needs to be calculable, traceable and defensible. Auditors will ask the same questions of an emissions figure as they would of a revenue figure: where does this number come from, who controls the inputs, and how do you know it is right?",
      "In our work with first-time reporters, the pattern is consistent. The technical accounting under the standards is rarely the binding constraint. The binding constraint is data: source systems that were never designed to feed a reporting process, manual workarounds with no controls, and a quiet acceptance that 'good enough' was enough. Under assurance, it is not.",
      "The good news is that the regulators have, in most jurisdictions, sequenced the transition through a limited-assurance phase before moving to reasonable assurance. That sequencing is a gift to preparers — but only if the time is used to build the underlying control environment, not just to survive the first cycle.",
    ],
  },
  {
    slug: "mid-market-ma-momentum",
    category: "Deals",
    title: "Mid-market M&A momentum: where dealmakers are looking next",
    excerpt:
      "Despite macro uncertainty, mid-market activity is accelerating. We map the sectors drawing the most capital.",
    date: "March 2026",
    readTime: "5 min read",
    author: "Omar Al Thani",
    authorRole: "Partner, Deals",
  },
  {
    slug: "operational-resilience-2026",
    category: "Risk",
    title: "Building operational resilience for an uncertain decade",
    excerpt:
      "Resilience is now a board-level priority. We outline a practical framework for managing concentrated risk.",
    date: "March 2026",
    readTime: "6 min read",
    author: "Leila Farah",
    authorRole: "Partner, Risk & Compliance",
  },
  {
    slug: "cfo-agenda-growth",
    category: "Strategy",
    title: "The 2026 CFO agenda: balancing growth and discipline",
    excerpt:
      "Our annual survey reveals how finance leaders are reallocating capital toward durable growth.",
    date: "February 2026",
    readTime: "9 min read",
    author: "Yasmin Haddad",
    authorRole: "Partner, Consulting & Strategy",
  },
]

export type Leader = {
  slug: string
  name: string
  role: string
  area: string
  bio: string
  location: string
  initials: string
  image?: string
}

export const leadership: Leader[] = [
  {
    slug: "naeem-jamshed",
    name: "Naeem Jamshed",
    role: "Managing Partner",
    area: "Firm leadership",
    bio: "Naeem leads Fintrax. A Certified Internal Auditor (CIA), Certified Fraud Examiner (CFE), PIPFA member and MBA, he brings more than two decades of experience designing and implementing internal audit functions, internal controls and governance frameworks for Pakistan's leading industrial conglomerates.",
    location: "Islamabad",
    initials: "NJ",
    image: "/naeem.jpg",
  },
  {
    slug: "yousuf",
    name: "Yousuf",
    role: "Assurance & Risk Advisory",
    area: "Assurance & Risk Advisory",
    bio: "Yousuf is a Chartered Accountant (ICAP) with over five years of assurance and advisory experience built at PwC and KPMG across Saudi Arabia and Pakistan, spanning oil & gas, manufacturing, telecommunications and consumer sectors. He currently serves in our Energy practice in Dhahran, combining technical rigour with a focus on client outcomes.",
    location: "Dhahran",
    initials: "Y",
    image: "/yousuf.png",
  },
  {
    slug: "arsam-shahzad-malik",
    name: "Arsam Shahzad Malik",
    role: "Deals & Transaction Advisory",
    area: "Deals & Transaction Advisory",
    bio: "Arsam is a Chartered Accountant (ICAP) with over six years of experience across deals, transaction advisory and assurance, built at KPMG in Pakistan, Qatar and Saudi Arabia. He currently sits within the finance function of a leading UAE real estate group, pairing technical rigour with commercial insight on buy-side and sell-side engagements.",
    location: "Abu Dhabi",
    initials: "AM",
    image: "/arsam.jpg",
  },
  {
    slug: "shukran",
    name: "Shukran",
    role: "Audit & Business Advisory",
    area: "Audit & Business Advisory",
    bio: "Shukran is a CA (Pakistan) with over five years of experience across audit and advisory built at KPMG in Qatar, Pakistan and the UAE. His engagements span statutory audits, due diligence, diagnostic assessments and bookkeeping, with a focus on financial reporting, risk assessment and business process improvement.",
    location: "Pakistan / UAE",
    initials: "S",
    image: "/shukran.jpg",
  },
  {
    slug: "faizan-sethi",
    name: "Faizan Sethi",
    role: "Audit & Assurance",
    area: "Audit & Assurance",
    bio: "Faizan is a Chartered Accountant (Pakistan) with extensive audit and assurance experience built across the KPMG network in Pakistan, Saudi Arabia and the UAE. He has delivered statutory audits, reviews and a broad range of assurance engagements for listed and non-listed organisations of varying scale and complexity.",
    location: "Pakistan / UAE",
    initials: "FS",
    image: "/faizan.jpg",
  },
  {
    slug: "soban",
    name: "Soban",
    role: "Audit & Assurance",
    area: "Audit & Assurance",
    bio: "Soban is a Chartered Accountant (Pakistan) with audit and assurance experience built across the KPMG network in Pakistan, Oman and the Channel Islands. He works across energy, services, e-commerce and real estate sectors, and currently serves as an Assistant Manager with KPMG Pakistan.",
    location: "Islamabad",
    initials: "SB",
    image: "/soban.jpg",
  },
]

export type CaseStudy = {
  slug: string
  client: string
  sector: string
  service: string
  title: string
  summary: string
  outcomes: { value: string; label: string }[]
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "regional-bank-ifrs-9",
    client: "A regional commercial bank",
    sector: "Financial Services",
    service: "Audit & Assurance",
    title: "Re-baselining IFRS 9 expected credit loss across a five-country footprint",
    summary:
      "We helped a leading GCC bank harmonise its ECL models, rebuild governance and meet regulator expectations after a heightened-risk review.",
    outcomes: [
      { value: "5", label: "Countries aligned" },
      { value: "40%", label: "Reduction in model exceptions" },
      { value: "0", label: "Regulator findings at re-review" },
    ],
  },
  {
    slug: "family-group-pillar-two",
    client: "A multi-generational family group",
    sector: "Industrial Manufacturing",
    service: "Tax Advisory",
    title: "Preparing a GCC family group for the new global minimum tax",
    summary:
      "Ahead of Pillar Two adoption, we modelled top-up tax exposure across 12 entities, redesigned the holding structure and stood up compliance reporting.",
    outcomes: [
      { value: "12", label: "Entities modelled" },
      { value: "18 months", label: "Lead time before first filing" },
      { value: "US$9m", label: "Top-up exposure mitigated" },
    ],
  },
  {
    slug: "fintech-series-c-diligence",
    client: "A regional payments fintech",
    sector: "Technology",
    service: "Deals / M&A",
    title: "Sell-side diligence for a Series C round led by a global investor",
    summary:
      "We acted as financial diligence advisor for a fast-growing payments business, surfacing revenue-quality issues early and supporting a clean close.",
    outcomes: [
      { value: "US$120m", label: "Round size closed" },
      { value: "6 weeks", label: "From kick-off to signing" },
      { value: "3", label: "Material issues resolved pre-close" },
    ],
  },
]
