'use strict';
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// ──────────────────────────────────────────────────────────────────────────────
// Edit everything about your site here. All pages read from this file.
// ──────────────────────────────────────────────────────────────────────────────

const PROFILE = {
  name: "Kush Vyas",
  headline: "MSBA Candidate @ Boston University",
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

const SKILLS = [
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

const EXPERIENCE = [
  {
    role: "Marketing and Data Management Intern",
    org: "Global Futures Group · New York, NY",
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
    org: "Octos Global Solutions · Anaheim, CA",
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

const PROJECTS = [
  {
    title: "Data-Driven Attribution & Customer Value — Google Merchandise Store",
    blurb:
      "Rebuilt 714K real customer journeys from Google's Analytics 360 export in BigQuery and credited 10,022 purchases ($1.13M) with Markov-chain and Shapley models: last click misallocates ~$50K and 293 sales, half of revenue comes from multi-session journeys (5.7% vs 0.77% conversion), and Social brings 41% of new users but 0.2% of their 180-day value while Referral and Display users are worth ~$10 each.",
    href: "https://github.com/thekushvyas/marketing-attribution-channel-ltv",
    tags: ["BigQuery SQL", "Markov · Shapley", "Customer LTV"],
  },
  {
    title: "Service-Request Process & SLA Analysis — 2.4M Real NYC 311 Cases",
    blurb:
      "Process and SLA analysis of every 2019 NYC 311 request in BigQuery: 50% ended without a fix and 28.5% had no usable outcome code; slower responses halve the chance of action (30% → 15%); an intake SLA-risk model reaches AUC 0.82 (vs 0.71); and four intake fixes avoid 96K–159K cases a year — with as-is / to-be process maps, requirements and KPI targets.",
    href: "https://github.com/thekushvyas/service-request-process-sla-analysis",
    demo: "https://thekushvyas.github.io/service-request-process-sla-analysis/dashboard.html",
    tags: ["BigQuery SQL", "Process Analysis", "Python · ML"],
  },
  {
    title: "QuestDropp — A Live Car-Buying Advisor for 1,000+ Cars",
    blurb:
      "A live product I designed, built and keep improving, out of a lifelong love of cars. A chat-first Guide turns \"3 kids, a dog, around 45k\" or \"I make 70k and want to put all of it into something fun\" into an honest shortlist with fair prices, real used years and monthly payments; a three-tap Find-my-car picker updates photo cards live. It covers 1,000+ new, used and 2027 cars from 80+ brands, each with a Buy / Catch / Skip verdict that recalculates as you change income or down payment, live NHTSA recalls, out-the-door cost math, side-by-side Compare, a listing deal check (is this asking price fair?), a dealer-quote junk-fee checker and a market analytics page (multiple regression on resale value, log-scale Pareto value frontier, 5-year cost of ownership). Every car has a credited, free-licensed photo. I QA'd it with 100+ scripted chat scenarios, a fairness check (identity details never change results) and a brand-bias sweep across 162 searches.",
    live: "https://www.questdropp.com",
    tags: ["Product Analytics", "Conversational UX · QA", "JavaScript · Vercel"],
  },
  {
    title: "Website Conversion Funnel & Customer Journey — GA4",
    blurb:
      "Funnel and customer-journey analysis of 356,626 real sessions from the Google Merchandise Store GA4 export in BigQuery: session conversion is 1.36%, the biggest leak is product view → add to cart (80% drop), paid search converts 42% below referral (p < 0.001), and 53% of buyers needed more than one visit (conversion climbs from 0.5% at one visit to 29% at 10+). Sized a +10% view-to-cart fix at +$37.7K a quarter, wrote the A/B test plan (11.8K sessions per arm, 7.5% MDE), flagged two data-quality gaps and shipped an interactive dashboard.",
    href: "https://github.com/thekushvyas/ga4-website-funnel-customer-journey",
    tags: ["BigQuery SQL", "GA4 · Funnels", "A/B Test Design"],
  },
  {
    title: "Geo Incrementality Test — Synthetic Control",
    blurb:
      "Designed a power-based 3-market, 21-day geo holdout for paid social (MDE 1.7%) and read it with synthetic control and placebo tests: +8.2% incremental conversions (95% CI 7.3%–9.1%, placebo p = 0.026), ~3,590 incremental conversions, ~$222K revenue and an iROAS of 4.9. Validated the method over 200 simulated runs (bias +0.24 pp, all within 2 pp) on a 40-market panel with a planted lift.",
    href: "https://github.com/thekushvyas/geo-incrementality-test",
    tags: ["Python", "Causal Inference", "Marketing Measurement"],
  },
  {
    title: "Publisher Monetization Model — 19.1M Ad Impressions",
    blurb:
      "Modeled 19.1M real programmatic ad impressions ($39.6K revenue) across 10 sites, 130 ad units and 23 advertisers with a weighted fixed-effects regression: +10 pp viewability lifts eCPM 14.5% (95% CI 8%–21%). Sized a +9.5% (~$3,760/month) upside from 249 weak placements, with 10 units holding 55% of it; tested a price floor (cuts 10.8% of impressions for 1% of revenue) and flagged revenue concentration (one advertiser = 73%).",
    href: "https://github.com/thekushvyas/publisher-monetization-model",
    tags: ["Python · statsmodels", "Ad Tech", "Revenue"],
  },
  {
    title: "Commerce Intelligence Platform — Marketplace Analytics, End to End",
    blurb:
      "A full analytics stack on 99K Olist marketplace orders and 8K seller leads: a dbt + DuckDB star schema with 59 tests, cohort / RFM / CLV analysis, a delivery→review driver model (8+ days late = 19× the odds of a 1–2 star review), a checkout-time late-delivery risk model (AUC ≈ 0.74), seller-acquisition funnel economics, a forecast backtest and sized A/B tests — exported for Tableau and Power BI, with a live interactive dashboard.",
    href: "https://github.com/thekushvyas/commerce-intelligence-platform",
    demo: "https://thekushvyas.github.io/commerce-intelligence-platform/",
    tags: ["dbt · DuckDB · SQL", "Python · ML", "Tableau · Power BI"],
  },
  {
    title: "Marketing Mix Modeling — Where Should the Next Ad Dollar Go?",
    blurb:
      "Built a from-scratch MMM with adstock carry-over and Hill saturation across TV, Search, Social, Display and Email (2.4% holdout MAPE), then re-allocated the same budget with a constrained optimizer for +$460K/yr in modeled incremental sales — validated against ground truth.",
    href: "https://github.com/thekushvyas/marketing-mix-modeling",
    tags: ["Python", "Marketing Analytics", "Optimization"],
  },
  {
    title: "Marketplace Commercial Analytics — Olist",
    blurb:
      "Rebuilt a two-sided marketplace KPI layer in SQL (DuckDB) on ~99K orders: GMV +141% YoY, a 3.0% buyer repeat rate, top 10% of sellers = 67% of GMV, and late deliveries cutting review scores from 4.28 to 2.35 — condensed into a six-metric board view.",
    href: "https://github.com/thekushvyas/olist-marketplace-analytics",
    tags: ["SQL", "DuckDB", "Marketplace KPIs"],
  },
  {
    title: "Email Campaign Lift Test & Uplift Targeting",
    blurb:
      "Measured a randomized email test on 64K customers: +7.7 pp visits and +$0.77 spend per customer (1.7× ROI), planned sample sizes for the next test, and built an uplift model whose top 30% captures ~50% of incremental visits.",
    href: "https://github.com/thekushvyas/email-campaign-lift-measurement",
    tags: ["A/B Testing", "Power Analysis", "Uplift Modeling"],
  },
  {
    title: "Grocery Promo Post-Event Analysis & Price Audit",
    blurb:
      "Analysed 2,709 weekly-mailer events on dunnhumby Complete Journey data: +213% unit lift, ~10% pull-forward, no measurable cannibalization, category elasticities from −0.9 to −1.8, a keep/change/drop scorecard and a private-label price-gap audit.",
    href: "https://github.com/thekushvyas/grocery-promo-pricing-analytics",
    tags: ["Python", "Pricing", "Promotions"],
  },
  {
    title: "Demand Forecasting & Inventory Policy",
    blurb:
      "Backtested four weekly forecasting methods across the top 8 Olist categories (~26.5% WAPE), set safety stock and reorder points for a 95% service level, and showed that moving to 99% service needs 41% more stock.",
    href: "https://github.com/thekushvyas/demand-forecast-inventory-policy",
    tags: ["Forecasting", "Supply Chain", "Inventory"],
  },
  {
    title: "Retail Analytics Warehouse — dbt + DuckDB",
    blurb:
      "Built a star-schema warehouse (staging → dimensions → facts → KPI and retention marts) on 1.47M grocery transactions with 24 automated dbt data tests — which caught products missing from the product master.",
    href: "https://github.com/thekushvyas/retail-analytics-warehouse-dbt",
    tags: ["dbt", "SQL", "Data Engineering"],
  },
  {
    title: "Medicare Claims Data Onboarding",
    blurb:
      "Onboarded CMS synthetic Medicare claims (857K claims): auto-generated data dictionary, validation checks and a client issue log that caught corrupted claim IDs, then a cost and utilization report (PMPM, admits per 1,000, 23% readmissions).",
    href: "https://github.com/thekushvyas/medicare-claims-data-onboarding",
    tags: ["Healthcare", "Data Quality", "SQL"],
  },
  {
    title: "U.S. Hurricane Catastrophe Loss Model",
    blurb:
      "Frequency–severity cat model on NOAA HURDAT2 landfalls (1900–2025) with an Emanuel damage curve and 100,000 simulated years: AAL, OEP/AEP curves and 1-in-100 / 1-in-250 PMLs for an illustrative $100B portfolio, plus sensitivity tests.",
    href: "https://github.com/thekushvyas/hurricane-cat-loss-model",
    tags: ["Monte Carlo", "Insurance", "Risk"],
  },
  {
    title: "Used-Car Pricing vs. CarMax & Carvana — Alt-Data Note",
    blurb:
      "Research note combining the BLS used-car price index (FRED) with SEC XBRL filings: used prices still +29% vs 2019, and Carvana's quarterly revenue reaching ~102% of CarMax's at roughly twice the gross margin.",
    href: "https://github.com/thekushvyas/used-car-alt-data-research",
    tags: ["Equity Research", "Alt Data", "Python"],
  },
  {
    title: "Global Semiconductor Supply Chains — Trade Flows, Risks & Resilience",
    blurb:
      "Mapped global trade flows, regional dependencies, and supply-chain vulnerabilities across economies, identifying key chokepoints and market–finance linkages shaping resilience.",
    href: "https://github.com/thekushvyas/Global-Semiconductor-Supply-Chains---Trade-Flows-Risks-and-Resilience",
    tags: ["Python", "Jupyter", "Supply Chain"],
  },
  {
    title: "Beyond the Pitch — Quantifying Success in Modern Football",
    blurb:
      "Uncovers the key drivers of football club success by analyzing how financial power, squad structure, and on-field discipline shape season-level performance, integrating multiple global datasets.",
    href: "https://github.com/thekushvyas/Beyond-the-Pitch---Quantifying-Success-in-Modern-Football",
    tags: ["Python", "Jupyter", "Sports Analytics"],
  },
  {
    title: "Adaptive Trilemma Valuation Model (ATVM)",
    blurb:
      "A valuation model exploring trade-offs across growth, risk, and return, with scenario analysis to support investment decisions.",
    href: "https://github.com/thekushvyas/Adaptive-Trilemma-Valuation-Model-ATVM-",
    tags: ["Python", "Jupyter", "Finance"],
  },
  {
    title: "Boston Airbnb Analysis",
    blurb:
      "Exploratory analysis of Boston Airbnb listings — pricing patterns, neighborhood premiums, and host behavior.",
    href: "https://github.com/thekushvyas/Boston_Airbnb_Analyis",
    tags: ["Python", "Jupyter", "EDA"],
  },
  {
    title: "Number Guessing Game",
    blurb:
      "A small React app that challenges the user to guess a number — a quick interactive build.",
    href: "https://github.com/thekushvyas/Number-Guessing-Game",
    tags: ["React", "JavaScript"],
  },
];

const PUBLICATIONS = [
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

const EDUCATION = [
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
const NAV = [
  { href: "/", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/publications", label: "Publications" },
  { href: "/education", label: "Education" },
  { href: "/contact", label: "Contact" },
];

const STATS = [
  { label: "Outreach pipeline", v: "7,000+", text: "leads a week, from a tool I built at Octos — 80% less manual work." },
  { label: "Churn model", v: "$90K", text: "revenue protected by flagging at-risk accounts (75% accuracy)." },
  { label: "Data Decoders", v: "200+", text: "students mentored in the analytics community I founded." },
  { label: "Research", v: "3", text: "published papers on consumer analytics and data." },
];

$('#stats').innerHTML = STATS.map(s => `<li><b>${esc(s.v)}</b><small class="sc">${esc(s.label)}</small><span>${esc(s.text)}</span></li>`).join('');
$('#aboutText').textContent = PROFILE.about;
$('#skills').innerHTML = SKILLS.map(s => `<li>${esc(s)}</li>`).join('');
$('#timeline').innerHTML = EXPERIENCE.map(e => `<li><div class="when">${esc(e.period)}</div><div><h3>${esc(e.role)}</h3><div class="org">${esc(e.org)}</div>${e.bullets.length ? `<ul>${e.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}</div></li>`).join('');
$('#projects').innerHTML = PROJECTS.map((p, i) => {
  const links = [];
  if (p.live) links.push(`<a href="${esc(p.live)}">Visit the live site ›</a>`);
  if (p.demo) links.push(`<a href="${esc(p.demo)}">Open live dashboard ›</a>`);
  if (p.href) links.push(`<a href="${esc(p.href)}">View on GitHub ›</a>`);
  return `<li class="${i < 3 ? 'flag' : ''}"><p class="tags">${i < 3 ? '<span class="badge">Flagship</span>' : ''}${esc(p.tags.join(' · '))}</p><h3>${esc(p.title)}</h3><p class="blurb">${esc(p.blurb)}</p><p class="plinks">${links.join('')}</p></li>`;
}).join('');
$('#pubs').innerHTML = PUBLICATIONS.map(p => `<li><a href="${esc(p.href)}"><span class="yr">${esc(p.year)}</span><span><b>${esc(p.title)}</b><small>${esc(p.venue)}</small></span><span class="go">Read the paper ›</span></a></li>`).join('');
$('#edu').innerHTML = EDUCATION.map(e => `<li><div class="when">${esc(e.period)}</div><div><h3>${esc(e.degree)}</h3><div class="org">${esc(e.school)}</div><p class="detail">${esc(e.detail)}</p></div></li>`).join('');
$('#year').textContent = new Date().getFullYear();

const nav = $('#nav');
const onScroll = () => nav.classList.toggle('on', scrollY > 30 || document.body.dataset.page !== 'home');
addEventListener('scroll', onScroll, {passive:true});

/* ---------- pages, like the original site ---------- */
const TITLES = { home: 'Kush Vyas', experience: 'Experience — Kush Vyas', projects: 'Projects — Kush Vyas', publications: 'Publications — Kush Vyas', education: 'Education — Kush Vyas', contact: 'Contact — Kush Vyas' };
const menu = $('#menu');
function route() {
  let page = location.hash.replace(/^#\/?/, '') || location.pathname.replace(/^\/+|\/+$/g, '').replace(/\.html$/, '') || 'home';
  if (page === 'index') page = 'home';
  if (!TITLES[page]) page = 'home';
  document.body.dataset.page = page;
  document.querySelectorAll('[data-page]').forEach(s => { s.hidden = s.dataset.page !== page; });
  document.querySelectorAll('.links a').forEach(a => a.classList.toggle('cur', a.dataset.p === page));
  document.title = TITLES[page];
  document.body.classList.remove('menu-open'); menu.setAttribute('aria-expanded', 'false');
  window.scrollTo(0, 0);
  onScroll();
}
menu.addEventListener('click', () => { const o = document.body.classList.toggle('menu-open'); menu.setAttribute('aria-expanded', String(o)); });
addEventListener('hashchange', route);
route();

/* ---------- Boston at dusk: skyline, Charles River, brick rowhouses ---------- */
{
  const svg = $('#scene');
  let rnd = 7;
  const r = () => (rnd = (rnd * 9301 + 49297) % 233280) / 233280;
  const sky = `<defs>
    <linearGradient id="riv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9c97b0"/><stop offset="1" stop-color="#5f5872"/></linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b9bedb"/><stop offset="1" stop-color="#8d90b0"/></linearGradient>
    <radialGradient id="lamp"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".9"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/></radialGradient>
  </defs>`;
  // far skyline: filler towers plus a few Boston silhouettes
  let far = '';
  for (let x = 140; x < 1380; x += 26 + r() * 30) {
    const w = 24 + r() * 34, hgt = 30 + r() * 60;
    far += `<rect x="${x.toFixed(0)}" y="${(330 - hgt).toFixed(0)}" width="${w.toFixed(0)}" height="${hgt.toFixed(0)}"/>`;
  }
  const icons = `
    <rect x="560" y="196" width="56" height="134"/><rect x="584" y="170" width="6" height="28"/>
    <path d="M640 330 V178 L668 170 L688 176 V330 Z" fill="url(#glass)" opacity=".8"/>
    <rect x="930" y="212" width="40" height="118"/><path d="M930 212 L950 196 L970 212 Z"/>
    <rect x="1106" y="226" width="26" height="104"/><path d="M1102 226 L1119 198 L1136 226 Z"/><circle cx="1119" cy="238" r="4" fill="#d9cfd8"/>`;
  const farG = `<g fill="#a99fb6" opacity=".7">${far}${icons}</g>`;
  const river = `<rect x="0" y="328" width="1440" height="90" fill="url(#riv)"/>
    <g stroke="#f6d8b8" stroke-linecap="round" opacity=".35"><path d="M180 352 H300 M520 366 H600 M760 350 H900 M1080 372 H1180" stroke-width="2"/></g>`;
  // brick rowhouses in the foreground
  const bricks = ['#8f3f30', '#83392c', '#994634', '#7a3428', '#8a3d2f'];
  let row = '', x = -20;
  while (x < 1460) {
    const w = 118 + r() * 46, top = 392 + r() * 30, b = bricks[Math.floor(r() * bricks.length)];
    const h = 560 - top, bay = w * 0.44;
    row += `<g><rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${b}"/>`;
    row += `<rect x="${x}" y="${top + 14}" width="${bay}" height="${h - 50}" fill="#fff" opacity=".07"/>`;
    row += `<rect x="${x + w - 10}" y="${top}" width="10" height="${h}" fill="#000" opacity=".16"/>`;
    row += `<rect x="${x - 3}" y="${top - 8}" width="${w + 6}" height="12" fill="#3f2622"/>`;
    for (let f = 0; f < 3; f++) {
      const wy = top + 26 + f * 44;
      if (wy > 512) break;
      for (let c = 0; c < 3; c++) {
        const wx = x + 14 + c * ((w - 40) / 3 + 4);
        const lit = r() > 0.45;
        row += `<rect x="${wx.toFixed(1)}" y="${wy}" width="16" height="28" fill="${lit ? '#f4c98f' : '#3b3142'}" stroke="#efe4d2" stroke-width="1.6"/>`;
      }
    }
    row += `<rect x="${x + w - 40}" y="508" width="20" height="34" fill="#2a2030"/><path d="M${x + w - 46} 542 h32 v6 h-32z" fill="#cbb9a5"/></g>`;
    x += w;
  }
  let lamps = '';
  for (const lx of [80, 620, 1180]) {
    lamps += `<circle cx="${lx}" cy="474" r="34" fill="url(#lamp)"/><rect x="${lx - 2}" y="476" width="4" height="70" fill="#1d1824"/><rect x="${lx - 7}" y="462" width="14" height="16" rx="2" fill="#ffe3b5" stroke="#1d1824" stroke-width="2"/>`;
  }
  const street = `<linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#241d2b" stop-opacity="0"/><stop offset="1" stop-color="#241d2b" stop-opacity=".45"/></linearGradient><rect x="0" y="360" width="1440" height="200" fill="url(#dusk)"/><rect x="0" y="544" width="1440" height="16" fill="#2b2333"/>`;
  svg.innerHTML = sky + farG + river + row + lamps + street;
}
