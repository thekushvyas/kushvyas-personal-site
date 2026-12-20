// ──────────────────────────────────────────────────────────────────────────────
// Edit everything about your site here. All pages read from this file.
// ──────────────────────────────────────────────────────────────────────────────

export const PROFILE = {
  name: "Kush Vyas",
  headline: "M.S. Business Analytics · Boston University",
  subhead:
    "Marketing, data & business analyst · SQL (BigQuery) · Python · Power BI · Tableau · Experimentation",
  location: "Boston, MA",
  about:
    "Curious mind, strategic thinker, data translator. I’m pursuing my M.S. in Business Analytics at Boston University’s Questrom School of Business, where I work at the intersection of data and decision-making. With experience in CRM strategy, market research, and published work in consumer analytics, I help uncover the patterns that drive smarter business moves — whether that means building dashboards or framing insights for stakeholders. Outside class, I built QuestDropp (questdropp.com), a live car-buying advisor that brings my lifelong love of cars together with the analytics I use every day. I care about impact, not just output.",
  email: "kushvyas@bu.edu",
  github: "https://github.com/thekushvyas",
  linkedin: "https://www.linkedin.com/in/thekushvyas",
  // Place your photo at: public/profile.png  (or change the path below)
  photo: "/profile.png",
};

export const SKILLS = [
  "Python",
  "SQL",
  "BigQuery",
  "Power BI",
  "Tableau",
  "A/B & Incrementality Testing",
  "Multi-Touch Attribution",
  "Process Analysis",
  "Machine Learning",
  "Excel",
  "Web Scraping",
  "CRM Tools",
];

// Toolkit, grouped for the home page.
export const TOOLKIT: { group: string; items: string[] }[] = [
  { group: "Languages & data", items: ["SQL", "BigQuery", "Python", "dbt", "DuckDB", "Excel"] },
  { group: "BI & reporting", items: ["Power BI", "Tableau", "Dashboards", "KPI design"] },
  {
    group: "Methods",
    items: [
      "A/B & Incrementality Testing",
      "Multi-Touch Attribution",
      "Marketing Mix Modeling",
      "Forecasting",
      "Machine Learning",
      "Process Analysis",
    ],
  },
  { group: "Also", items: ["CRM Tools (HubSpot)", "Web Scraping", "Requirements & process maps"] },
];

// "Now" tiles on the home page. Keep these current.
export const NOW = {
  status: "Open to full-time analyst roles from early 2027",
  study: {
    label: "Studying",
    title: "M.S. in Business Analytics",
    detail: "Boston University, Questrom School of Business · graduating Jan 2027",
  },
  building: {
    label: "Building",
    title: "QuestDropp",
    detail: "A live car-buying advisor: chat Guide, verdicts, lease math and market analytics.",
    href: "https://www.questdropp.com",
  },
  recent: {
    label: "Just wrapped",
    title: "Marketing & Data Management Intern",
    detail: "Global Futures Group · Sep – Dec 2026",
  },
};

export const EXPERIENCE: {
  role: string;
  org: string;
  period: string;
  bullets: string[];
}[] = [
  {
    role: "Marketing and Data Management Intern",
    org: "Global Futures Group · Boston, MA",
    period: "Sep 2026 — Dec 2026",
    bullets: [
      "Merged and validated five lead lists into one de-duplicated 1,000+ account database in HubSpot, segmented by buyer group for targeting.",
      "Sized a ~$384K/yr opportunity for a new data product and wrote its phased 12-month rollout plan.",
      "Defined and reported KPIs (reach, engagement, conversion) for a 12-post LinkedIn campaign and recommended next steps to leadership.",
    ],
  },
  {
    role: "Admissions Ambassador",
    org: "Questrom School of Business, Boston University · Boston, MA",
    period: "Oct 2025 — Present",
    bullets: [],
  },
  {
    role: "Summer Analyst Intern (Data & Business Analytics)",
    org: "Octos Global Solutions · Los Angeles, CA",
    period: "Jun 2026 — Aug 2026",
    bullets: [
      "Built an end-to-end lead generation and outreach automation tool from scratch, integrating the Apollo API with AI-drafted personalized outreach — generating 7,000+ leads/week and cutting manual outreach time by 80%.",
      "Conducted competitive and market analysis for 15+ clients, delivering 3 Power BI dashboards and 4 pitch decks that helped secure 2 new client partnerships.",
      "Developed a churn prediction model (75% accuracy) that flagged 120 at-risk accounts, helping retain 45 of them and protect ~$90K in revenue.",
      "Ran pricing and elasticity analysis across 140+ client accounts, designing tiered pricing structures that lifted client revenue by 12%.",
    ],
  },
  {
    role: "Mentor",
    org: "Data Decoders",
    period: "Jun 2025 — Nov 2025",
    bullets: [
      "Mentored 200+ students in an analytics and start-up community through curated workshops, portfolio reviews, and project-based learning.",
      "Spearheaded partnerships with 8 startups and 10+ professionals to deliver real-world case challenges.",
      "Oversaw event planning and coordination, boosting active participation and helping increase placement success by 30%.",
    ],
  },
  {
    role: "Founder & President",
    org: "Data Decoders · Pune, India",
    period: "Jul 2024 — Jun 2025",
    bullets: [
      "Founded and led a community of 200+ students focused on data analytics and industry collaboration.",
      "Ran mentorship programs, workshops, and events with 10+ industry partners.",
      "Led a team of 20+ members across project coordination, content, and events.",
      "Managed operations and finances, implementing growth strategies that increased membership and participation by 40%.",
    ],
  },
  {
    role: "University Joint Secretary, Alumni Relations",
    org: "MIT World Peace University · Pune, India",
    period: "Oct 2024 — Jun 2025",
    bullets: [
      "Initiated alumni-led webinars, career talks, and networking events, driving a 40% increase in alumni-student engagement across two semesters.",
      "Coordinated with 20+ alumni, faculty, and student teams to deliver career counseling sessions.",
      "Supported the pilot of a structured mentorship program and applied opportunity analysis to close collaboration gaps.",
    ],
  },
  {
    role: "Company Relations Manager",
    org: "The Venture, MIT-WPU · Pune, India",
    period: "Jan 2025 — May 2025",
    bullets: [
      "Built partnerships with 10+ startups, founders, and industry professionals for speaker sessions, panels, and pitch events.",
      "Acted as liaison between external partners and internal event teams, and secured sponsorships to grow the club's industry network.",
    ],
  },
  {
    role: "Head of Marketing",
    org: "The Venture, MIT-WPU · Pune, India",
    period: "Aug 2024 — Apr 2025",
    bullets: [
      "Led content and communications for a student startup council, reaching 1,000+ students through targeted social media campaigns.",
      "Managed content calendars, event branding, and outreach for pitch competitions, speaker events, and startup showcases.",
      "Strengthened the club's digital presence by aligning messaging with its mission to promote innovation, student engagement, and entrepreneurial thinking.",
    ],
  },
  {
    role: "Marketing Team",
    org: "The Venture, MIT-WPU · Pune, India",
    period: "2024 — Aug 2024",
    bullets: [
      "Spearheaded marketing strategy for a student-led entrepreneurial council, driving a 40% increase in event participation through targeted social media campaigns and campus outreach.",
      "Oversaw content planning and brand positioning across digital channels, enhancing visibility among 1,500+ students and early-stage campus startups.",
    ],
  },
  {
    role: "Brand Management Intern",
    org: "Microsoft (GroupMe) · Pune, India",
    period: "Jan 2025 — May 2025",
    bullets: [
      "Promoted GroupMe on campus through engagement initiatives, awareness drives, and partnerships with student clubs.",
      "Launched mini digital campaigns and interactive demos that improved app visibility and user acquisition.",
      "Shared student usage insights with the GroupMe team to refine positioning for college audiences.",
    ],
  },
  {
    role: "Member, Student Alumni Relations Society",
    org: "MIT World Peace University · Pune, India",
    period: "Aug 2024 — Oct 2024",
    bullets: [
      "Supported planning and coordination of alumni-student engagement initiatives, including webinar logistics, outreach communications, and guest confirmations.",
      "Helped organize career counseling sessions and networking forums with senior team members.",
      "Contributed to content drafting and data collection for alumni events.",
    ],
  },
  {
    role: "Data Analyst Intern",
    org: "Octos Global Solutions · Remote (USA)",
    period: "Jun 2024 — Aug 2024",
    bullets: [
      "Conducted business analysis for mobile app development, translating user requirements into actionable insights.",
      "Coordinated timelines and documentation for 2 key app projects, improving delivery speed by 15%.",
      "Supported market research and competitor benchmarking to shape pricing strategy and feature recommendations.",
    ],
  },
  {
    role: "Data Analyst Intern",
    org: "Kunj Services Pvt. Ltd. · Ahmedabad, India",
    period: "Jun 2023 — Jul 2023",
    bullets: [
      "Ran process analysis for a regional tile installation service to identify inefficiencies in service delivery.",
      "Streamlined customer onboarding and communication workflows, cutting average response time by 20%.",
      "Supported market research and competitor analysis in Excel and Google Sheets to inform business development.",
    ],
  },
];

export const PROJECTS: {
  title: string;
  blurb: string;
  href?: string;
  demo?: string;
  live?: string;
  tags: string[];
  /** Flagship projects get a large card and headline numbers. */
  featured?: boolean;
  metrics?: { value: string; label: string }[];
  category: "Marketing" | "Business & Process" | "Product" | "Data Engineering" | "Finance & Risk" | "Research";
}[] = [
  {
    title: "Data-Driven Attribution & Customer Value — Google Merchandise Store",
    blurb:
      "Rebuilt 714K real customer journeys from Google's Analytics 360 export in BigQuery and credited 10,022 purchases ($1.13M) with Markov-chain and Shapley models: last click misallocates ~$50K and 293 sales, half of revenue comes from multi-session journeys (5.7% vs 0.77% conversion), and Social brings 41% of new users but 0.2% of their 180-day value while Referral and Display users are worth ~$10 each.",
    href: "https://github.com/thekushvyas/marketing-attribution-channel-ltv",
    tags: ["BigQuery SQL", "Markov · Shapley", "Customer LTV"],
    category: "Marketing",
    featured: true,
    metrics: [{ value: "714K", label: "customer journeys" }, { value: "$1.13M", label: "revenue credited" }, { value: "~$50K", label: "misallocated by last click" }],
  },
  {
    title: "Service-Request Process & SLA Analysis — 2.4M Real NYC 311 Cases",
    blurb:
      "Process and SLA analysis of every 2019 NYC 311 request in BigQuery: 50% ended without a fix and 28.5% had no usable outcome code; slower responses halve the chance of action (30% → 15%); an intake SLA-risk model reaches AUC 0.82 (vs 0.71); and four intake fixes avoid 96K–159K cases a year — with as-is / to-be process maps, requirements and KPI targets.",
    href: "https://github.com/thekushvyas/service-request-process-sla-analysis",
    demo: "https://thekushvyas.github.io/service-request-process-sla-analysis/dashboard.html",
    tags: ["BigQuery SQL", "Process Analysis", "Python · ML"],
    category: "Business & Process",
    featured: true,
    metrics: [{ value: "2.4M", label: "real 311 cases" }, { value: "0.82", label: "SLA-risk model AUC" }, { value: "96K–159K", label: "cases avoided a year" }],
  },
  {
    title: "QuestDropp — A Live Car-Buying Advisor for 700+ Cars",
    blurb:
      "A live product I designed, built and keep improving, out of a lifelong love of cars. A chat-first Guide turns \"3 kids, a dog, around 45k\" or \"I make 70k and want to put all of it into something fun\" into an honest shortlist with fair prices, real used years and monthly payments; a three-tap Find-my-car picker updates photo cards live. It covers 700+ new, used and 2027 cars from 80+ brands, each with a Buy / Catch / Skip verdict that recalculates as you change income or down payment, live NHTSA recalls, out-the-door cost math, side-by-side Compare, a listing deal check (is this asking price fair?), a dealer-quote junk-fee checker and a market analytics page (multiple regression on resale value, log-scale Pareto value frontier, 5-year cost of ownership). Every car has a credited, free-licensed photo. I QA'd it with 100+ scripted chat scenarios, a fairness check (identity details never change results) and a brand-bias sweep across 162 searches.",
    live: "https://www.questdropp.com",
    tags: ["Product Analytics", "Conversational UX · QA", "JavaScript · Vercel"],
    category: "Product",
    featured: true,
    metrics: [{ value: "700+", label: "new and used cars" }, { value: "80+", label: "brands" }, { value: "100+", label: "scripted QA scenarios" }],
  },
  {
    title: "Website Conversion Funnel & Customer Journey — GA4",
    blurb:
      "Funnel and customer-journey analysis of 356,626 real sessions from the Google Merchandise Store GA4 export in BigQuery: session conversion is 1.36%, the biggest leak is product view → add to cart (80% drop), paid search converts 42% below referral (p < 0.001), and 53% of buyers needed more than one visit (conversion climbs from 0.5% at one visit to 29% at 10+). Sized a +10% view-to-cart fix at +$37.7K a quarter, wrote the A/B test plan (11.8K sessions per arm, 7.5% MDE), flagged two data-quality gaps and shipped an interactive dashboard.",
    href: "https://github.com/thekushvyas/ga4-website-funnel-customer-journey",
    tags: ["BigQuery SQL", "GA4 · Funnels", "A/B Test Design"],
    category: "Marketing",
  },
  {
    title: "Geo Incrementality Test — Synthetic Control",
    blurb:
      "Designed a power-based 3-market, 21-day geo holdout for paid social (MDE 1.7%) and read it with synthetic control and placebo tests: +8.2% incremental conversions (95% CI 7.3%–9.1%, placebo p = 0.026), ~3,590 incremental conversions, ~$222K revenue and an iROAS of 4.9. Validated the method over 200 simulated runs (bias +0.24 pp, all within 2 pp) on a 40-market panel with a planted lift.",
    href: "https://github.com/thekushvyas/geo-incrementality-test",
    tags: ["Python", "Causal Inference", "Marketing Measurement"],
    category: "Marketing",
  },
  {
    title: "Publisher Monetization Model — 19.1M Ad Impressions",
    blurb:
      "Modeled 19.1M real programmatic ad impressions ($39.6K revenue) across 10 sites, 130 ad units and 23 advertisers with a weighted fixed-effects regression: +10 pp viewability lifts eCPM 14.5% (95% CI 8%–21%). Sized a +9.5% (~$3,760/month) upside from 249 weak placements, with 10 units holding 55% of it; tested a price floor (cuts 10.8% of impressions for 1% of revenue) and flagged revenue concentration (one advertiser = 73%).",
    href: "https://github.com/thekushvyas/publisher-monetization-model",
    tags: ["Python · statsmodels", "Ad Tech", "Revenue"],
    category: "Marketing",
  },
  {
    title: "Commerce Intelligence Platform — Marketplace Analytics, End to End",
    blurb:
      "A full analytics stack on 99K Olist marketplace orders and 8K seller leads: a dbt + DuckDB star schema with 59 tests, cohort / RFM / CLV analysis, a delivery→review driver model (8+ days late = 19× the odds of a 1–2 star review), a checkout-time late-delivery risk model (AUC ≈ 0.74), seller-acquisition funnel economics, a forecast backtest and sized A/B tests — exported for Tableau and Power BI, with a live interactive dashboard.",
    href: "https://github.com/thekushvyas/commerce-intelligence-platform",
    demo: "https://thekushvyas.github.io/commerce-intelligence-platform/",
    tags: ["dbt · DuckDB · SQL", "Python · ML", "Tableau · Power BI"],
    category: "Data Engineering",
  },
  {
    title: "Marketing Mix Modeling — Where Should the Next Ad Dollar Go?",
    blurb:
      "Built a from-scratch MMM with adstock carry-over and Hill saturation across TV, Search, Social, Display and Email (2.4% holdout MAPE), then re-allocated the same budget with a constrained optimizer for +$460K/yr in modeled incremental sales — validated against ground truth.",
    href: "https://github.com/thekushvyas/marketing-mix-modeling",
    tags: ["Python", "Marketing Analytics", "Optimization"],
    category: "Marketing",
  },
  {
    title: "Marketplace Commercial Analytics — Olist",
    blurb:
      "Rebuilt a two-sided marketplace KPI layer in SQL (DuckDB) on ~99K orders: GMV +141% YoY, a 3.0% buyer repeat rate, top 10% of sellers = 67% of GMV, and late deliveries cutting review scores from 4.28 to 2.35 — condensed into a six-metric board view.",
    href: "https://github.com/thekushvyas/olist-marketplace-analytics",
    tags: ["SQL", "DuckDB", "Marketplace KPIs"],
    category: "Business & Process",
  },
  {
    title: "Email Campaign Lift Test & Uplift Targeting",
    blurb:
      "Measured a randomized email test on 64K customers: +7.7 pp visits and +$0.77 spend per customer (1.7× ROI), planned sample sizes for the next test, and built an uplift model whose top 30% captures ~50% of incremental visits.",
    href: "https://github.com/thekushvyas/email-campaign-lift-measurement",
    tags: ["A/B Testing", "Power Analysis", "Uplift Modeling"],
    category: "Marketing",
  },
  {
    title: "Grocery Promo Post-Event Analysis & Price Audit",
    blurb:
      "Analysed 2,709 weekly-mailer events on dunnhumby Complete Journey data: +213% unit lift, ~10% pull-forward, no measurable cannibalization, category elasticities from −0.9 to −1.8, a keep/change/drop scorecard and a private-label price-gap audit.",
    href: "https://github.com/thekushvyas/grocery-promo-pricing-analytics",
    tags: ["Python", "Pricing", "Promotions"],
    category: "Business & Process",
  },
  {
    title: "Demand Forecasting & Inventory Policy",
    blurb:
      "Backtested four weekly forecasting methods across the top 8 Olist categories (~26.5% WAPE), set safety stock and reorder points for a 95% service level, and showed that moving to 99% service needs 41% more stock.",
    href: "https://github.com/thekushvyas/demand-forecast-inventory-policy",
    tags: ["Forecasting", "Supply Chain", "Inventory"],
    category: "Business & Process",
  },
  {
    title: "Retail Analytics Warehouse — dbt + DuckDB",
    blurb:
      "Built a star-schema warehouse (staging → dimensions → facts → KPI and retention marts) on 1.47M grocery transactions with 24 automated dbt data tests — which caught products missing from the product master.",
    href: "https://github.com/thekushvyas/retail-analytics-warehouse-dbt",
    tags: ["dbt", "SQL", "Data Engineering"],
    category: "Data Engineering",
  },
  {
    title: "Medicare Claims Data Onboarding",
    blurb:
      "Onboarded CMS synthetic Medicare claims (857K claims): auto-generated data dictionary, validation checks and a client issue log that caught corrupted claim IDs, then a cost and utilization report (PMPM, admits per 1,000, 23% readmissions).",
    href: "https://github.com/thekushvyas/medicare-claims-data-onboarding",
    tags: ["Healthcare", "Data Quality", "SQL"],
    category: "Data Engineering",
  },
  {
    title: "U.S. Hurricane Catastrophe Loss Model",
    blurb:
      "Frequency–severity cat model on NOAA HURDAT2 landfalls (1900–2025) with an Emanuel damage curve and 100,000 simulated years: AAL, OEP/AEP curves and 1-in-100 / 1-in-250 PMLs for an illustrative $100B portfolio, plus sensitivity tests.",
    href: "https://github.com/thekushvyas/hurricane-cat-loss-model",
    tags: ["Monte Carlo", "Insurance", "Risk"],
    category: "Finance & Risk",
  },
  {
    title: "Used-Car Pricing vs. CarMax & Carvana — Alt-Data Note",
    blurb:
      "Research note combining the BLS used-car price index (FRED) with SEC XBRL filings: used prices still +29% vs 2019, and Carvana's quarterly revenue reaching ~102% of CarMax's at roughly twice the gross margin.",
    href: "https://github.com/thekushvyas/used-car-alt-data-research",
    tags: ["Equity Research", "Alt Data", "Python"],
    category: "Finance & Risk",
  },
  {
    title: "Global Semiconductor Supply Chains — Trade Flows, Risks & Resilience",
    blurb:
      "Mapped global trade flows, regional dependencies, and supply-chain vulnerabilities across economies, identifying key chokepoints and market–finance linkages shaping resilience.",
    href: "https://github.com/thekushvyas/Global-Semiconductor-Supply-Chains---Trade-Flows-Risks-and-Resilience",
    tags: ["Python", "Jupyter", "Supply Chain"],
    category: "Research",
  },
  {
    title: "Beyond the Pitch — Quantifying Success in Modern Football",
    blurb:
      "Uncovers the key drivers of football club success by analyzing how financial power, squad structure, and on-field discipline shape season-level performance, integrating multiple global datasets.",
    href: "https://github.com/thekushvyas/Beyond-the-Pitch---Quantifying-Success-in-Modern-Football",
    tags: ["Python", "Jupyter", "Sports Analytics"],
    category: "Research",
  },
  {
    title: "Adaptive Trilemma Valuation Model (ATVM)",
    blurb:
      "A valuation model exploring trade-offs across growth, risk, and return, with scenario analysis to support investment decisions.",
    href: "https://github.com/thekushvyas/Adaptive-Trilemma-Valuation-Model-ATVM-",
    tags: ["Python", "Jupyter", "Finance"],
    category: "Finance & Risk",
  },
  {
    title: "Boston Airbnb Analysis",
    blurb:
      "Exploratory analysis of Boston Airbnb listings — pricing patterns, neighborhood premiums, and host behavior.",
    href: "https://github.com/thekushvyas/Boston_Airbnb_Analyis",
    tags: ["Python", "Jupyter", "EDA"],
    category: "Research",
  },
  {
    title: "Number Guessing Game",
    blurb:
      "A small React app that challenges the user to guess a number — a quick interactive build.",
    href: "https://github.com/thekushvyas/Number-Guessing-Game",
    tags: ["React", "JavaScript"],
    category: "Product",
  },
];

export const PUBLICATIONS: {
  title: string;
  venue?: string;
  year?: string;
  href?: string;
}[] = [
  {
    title:
      "Profit Powerhouse: Driving ROI Through Cutting-Edge Business Analytics",
    venue: "International Journal of Scientific Research in Multidisciplinary Studies",
    year: "2025",
    href: "https://www.researchgate.net/publication/393228768_Profit_Powerhouse_Driving_ROI_through_Cutting-Edge_Business_Analytics",
  },
  {
    title:
      "The Age of Screens: Smartphone Usage, Social Media Influence, and Consumer Spending Patterns",
    venue: "International Journal of Scientific Research in Multidisciplinary Studies",
    year: "2024",
    href: "https://www.researchgate.net/publication/381062144_The_Age_of_Screens_Smartphone_Usage_Social_Media_Influence_and_Consumer_Spending_Patterns",
  },
  {
    title:
      "Revolutionizing Data Warehousing: How AI and Robotics Are Transforming the Future of Data Management?",
    venue: "International Journal of Humanities Engineering Science and Management",
    year: "2023",
    href: "https://www.researchgate.net/publication/374615685_Revolutionizing_Data_Warehousing_How_AI_and_Robotics_Are_Transforming_the_Future_of_Data_Management",
  },
];

export const EDUCATION: {
  degree: string;
  school: string;
  detail: string;
  period: string;
}[] = [
  {
    degree: "M.S. in Business Analytics",
    school: "Boston University, Questrom School of Business",
    detail: "Boston, MA · GPA 3.50",
    period: "Expected Jan 2027",
  },
  {
    degree: "B.B.A. in Business Analytics",
    school: "MIT World Peace University",
    detail: "Pune, India · GPA 8.50",
    period: "Jul 2022 — May 2025",
  },
  {
    degree: "National Academic Immersion Program — Business Administration, Management & Entrepreneurship",
    school: "Mahindra University",
    detail: "Hyderabad, India",
    period: "Feb 2024 — Mar 2024",
  },
  {
    degree: "Higher Secondary (Grade 12) — Commerce",
    school: "Anand Niketan Satellite Campus",
    detail: "Ahmedabad, India · ISC Board",
    period: "2022",
  },
  {
    degree: "Secondary School (Grade 10) — Science",
    school: "Anand Niketan Satellite Campus",
    detail: "Ahmedabad, India · ICSE Board",
    period: "2020",
  },
];

// Navigation order across the site.
export const NAV = [
  { href: "/", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/publications", label: "Publications" },
  { href: "/education", label: "Education" },
  { href: "/contact", label: "Contact" },
];
