const PROJECTS = [
  {
    id: 'replyassist',
    title: 'ReplyAssist Cloud',
    category: 'ai',
    categoryLabel: 'GrokBot & AI',
    status: 'Production · 83 Tests Passing',
    featured: false,
    impact: 'Scans eBay messages every 5 min with policy-guarded AI replies',
    summary: 'Serverless human-in-the-loop AI customer-service platform on Netlify and encrypted PostgreSQL.',
    details: [
      'Scheduled Netlify Functions scan incoming eBay buyer messages every 5 minutes with bounded execution and HMAC-signed background jobs.',
      'Drafts evidence-checked extractive AI responses using Claude and OpenAI APIs for human approval, backed by an encrypted send ledger and CSRF-protected admin dashboard.',
      'Routes owner notifications via a durable Gmail OAuth outbox. Validated with 83 offline tests.'
    ],
    stack: ['JavaScript', 'Netlify Functions', 'PostgreSQL', 'Claude API', 'OpenAI API', 'Gmail OAuth'],
    links: [{ label: 'View Repo ↗', url: 'https://github.com/ana-2511/replyassist-cloud' }]
  },
  {
    id: 'promo-tool',
    title: 'Promotion Price Analysis Tool',
    category: 'extensions',
    categoryLabel: 'Chrome & Web Apps',
    status: 'Live Production',
    featured: true,
    impact: 'Instant TBP, break-even & Buy Box check for any Amazon marketplace',
    summary: 'Netlify web app linking Metabase, Synccentric & Amazon SP-API with custom Excel/CSV export.',
    details: [
      'Users upload vendor promo sheets to compute new TBP, break-even price, selling price, and Buy Box win/discount checks for any Amazon marketplace.',
      'Password-protected Admin panel securely connects Metabase, Synccentric, and Amazon SP-API (backup Buy Box source) via Netlify env vars.'
    ],
    stack: ['JavaScript', 'Netlify Serverless', 'Metabase', 'Amazon SP-API', 'Synccentric'],
    links: [
      { label: 'Live Tool ↗', url: 'https://promotion.ergode.com' },
      { label: 'GitHub Repo ↗', url: 'https://github.com/ana-2511/Promotion-analysis-tool' }
    ]
  },
  {
    id: 'mcp-listing',
    title: 'MCP Marketplace Listing Generator',
    category: 'ai',
    categoryLabel: 'GrokBot & AI',
    status: 'Live & Connected',
    featured: false,
    impact: 'Saves 1–2 hrs per run & cuts listing rejections',
    summary: 'Automated marketplace-specific listing file generation powered by Model Context Protocol (MCP).',
    details: [
      'Retrieves structured product data from Mercato using MCP tool integrations.',
      'Maps required attributes into ready-to-upload marketplace listing templates, eliminating repetitive manual formatting.'
    ],
    stack: ['MCP', 'GrokBot', 'Python', 'Marketplace Feeds'],
    links: []
  },
  {
    id: 'mathis-bot',
    title: 'Mathis Changes-Required Bot',
    category: 'marketplace',
    categoryLabel: 'Marketplace Bots',
    status: 'Production Rollout',
    featured: true,
    impact: '10,542 SKUs audited across 12 templates · Batch 1: 182/185 passed',
    summary: 'Diagnoses rejected Mathis Marketplace SKUs, fixes category templates, and reuploads for publishing.',
    details: [
      'Audits SKUs stuck in "Changes required" against 12 distinct category template rules and reviewer instructions.',
      'In Batch 1 (185 SKUs across 5 templates), 182 of 185 passed file validation automatically and entered integration while isolating exact missing-image exceptions.'
    ],
    stack: ['Python', 'GrokBot', 'Template Validation', 'Mathis Marketplace'],
    links: [{ label: 'MATHIS-PNQ-APP ↗', url: 'https://github.com/ana-2511/MATHIS-PNQ-APP' }]
  },
  {
    id: 'ebay-handling',
    title: 'eBay Bulk Handling-Time Bot',
    category: 'marketplace',
    categoryLabel: 'Marketplace Bots',
    status: 'Completed · Dec 2026',
    featured: false,
    impact: '3,177 active listings updated in one run with 0 errors',
    summary: 'Bulk edits Seller Hub handling time, shipping policy, quantity, and item specifics by SKU prefix.',
    details: [
      'Replaces manual 200-listing-at-a-time edits in eBay Seller Hub with rule-based bulk updates.',
      'Verified by shipping-policy counts and manual spot-checks on reopened listings (~1–2 hrs saved per 3,000-listing batch).'
    ],
    stack: ['Playwright', 'eBay Seller Hub', 'Python', 'Automation'],
    links: []
  },
  {
    id: 'ebay-pnq',
    title: 'eBay P&Q Sync Updater',
    category: 'marketplace',
    categoryLabel: 'Marketplace Bots',
    status: 'Active Bot',
    featured: false,
    impact: '312 / 312 listings synced (0 failed) · ~7 hrs saved per sheet',
    summary: 'Catches SKUs that miss API sync and revises eBay price and quantity directly in Seller Hub.',
    details: [
      'Cross-checks daily system sheets against live eBay listings to catch mismatched price and quantity values.',
      'Updates each failed SKU inside Seller Hub, confirms the update, and emails a verified results report.'
    ],
    stack: ['Playwright', 'Python', 'eBay Seller Hub', 'Reporting'],
    links: [{ label: 'View Repo ↗', url: 'https://github.com/ana-2511/ebay-pnq' }]
  },
  {
    id: 'amazon-uae',
    title: 'Amazon UAE Pricing & Listing Audit Bot',
    category: 'marketplace',
    categoryLabel: 'Marketplace Bots',
    status: 'Active Bot',
    featured: false,
    impact: '3,515 active SKUs audited · ~5–8 hrs/week saved',
    summary: 'Reconciles Amazon UAE active listings against cost sheets, VAT, commission, and removal causes.',
    details: [
      'Checks every active SKU against the pricing formula (verifying 5% VAT and 15% commission tiers, catching 9 discounted-fee exceptions).',
      'Pinpoints why listings were flagged or removed, feeding directly into the turnaround that grew Amazon UAE from $0 to $18K in 2 months.'
    ],
    stack: ['Python', 'Amazon Seller Central', 'SQL', 'Google Sheets'],
    links: []
  },
  {
    id: 'etsy-uploader',
    title: 'Etsy Bulk Listing Draft Uploader',
    category: 'marketplace',
    categoryLabel: 'Marketplace Bots',
    status: 'Active Rollout',
    featured: false,
    impact: '1,180 verified SKUs batched · 533 drafts ready (Home Depot scoped)',
    summary: 'Shortlists in-stock Metabase SKUs, deduplicates existing listings, and creates Etsy drafts in bulk.',
    details: [
      'Pulls active, in-stock SKUs across vendors from Metabase while excluding SKUs already listed (active or inactive) on Etsy.',
      'Uploads drafts in controlled batches through the Etsy drafts app; architecture scoped to expand to Home Depot.'
    ],
    stack: ['Python', 'Metabase', 'Etsy', 'Batch Automation'],
    links: [{ label: 'View Repo ↗', url: 'https://github.com/ana-2511/etsy-automated-listing_uploader' }]
  },
  {
    id: 'walmart-map',
    title: 'Walmart MAP Compliance Suite',
    category: 'marketplace',
    categoryLabel: 'Marketplace Bots',
    status: 'Live Production · 4 Iterations',
    featured: true,
    impact: '2 hrs manual → ~5 min operator time · 100% MAP coverage (248-item run)',
    summary: 'Two-tool pipeline: Flask MAP Auditor + Chrome MV3 bulk unenroller for Walmart-funded incentives.',
    details: [
      'Problem: Walmart-funded incentive discounts pushed SKUs below MAP, breaching brand agreements. Reconciling Metabase vs. Seller Center manually took ~1 full day, only sampled SKUs, and required an 8-click sequence per item with no bulk action.',
      'MAP Auditor (Python/Flask): Reads Walmart incentive reports, queries Metabase per SKU, and exports a colour-coded Excel workbook sorted by shortfall ($ and %), classifying every SKU into Below MAP, MAP Blank, Compliant, or Absent from Metabase — never counting blank MAP as a pass.',
      'Incentive Unenroller (Chrome Extension, MV3): Consumes the Auditor output directly with zero re-keying, verifies each row matches the searched Item ID, unenrolls unattended across 4 production-hardened iterations, and generates timestamped Success / Already Unenrolled / Not Found / Failed reports.',
      'Impact: 250-item batch completes in 25–30 min unattended (~5 min operator involvement) vs. ~2 hrs manual (~9 hrs/month saved at 1 batch/week), moving compliance from partial sampling to 100% and eliminating Metabase query truncation & mis-click failures.'
    ],
    stack: ['Python / Flask', 'Chrome MV3', 'JavaScript', 'Metabase', 'Excel', 'Claude AI'],
    links: [
      { label: 'Bulk Unenroller ↗', url: 'https://github.com/ana-2511/Walmart-Incentive-Unenroller' },
      { label: 'MAP Auditor ↗', url: 'https://github.com/ana-2511/Walmart-Incentive-vs-MAP-checker' }
    ]
  },
  {
    id: 'map-monitor',
    title: 'Competitive Intelligence · MAP Monitor',
    category: 'ai',
    categoryLabel: 'GrokBot & AI',
    status: 'In Progress',
    featured: false,
    impact: 'Protects Buy Box win rate & marketplace margin',
    summary: 'Detects sellers breaking MAP policy and prepares proof-backed vendor escalation emails.',
    details: [
      'Compares live marketplace listing prices against contracted MAP floors.',
      'Packages timestamped evidence to escalate undercutting sellers to brands and vendors automatically.'
    ],
    stack: ['GrokBot', 'Python', 'Price Intelligence', 'Email Automation'],
    links: [{ label: 'View Repo ↗', url: 'https://github.com/ana-2511/Ebay-and-Mathis-MAP-Checker' }]
  },
  {
    id: 'chrome-suite',
    title: 'Chrome Extension Suite (MV3)',
    category: 'extensions',
    categoryLabel: 'Chrome & Web Apps',
    status: 'Production',
    featured: false,
    impact: 'Processes 500,000+ row CSV/XLSX files in-browser',
    summary: 'Three Manifest V3 extensions: price/brand verifier, listing image verifier, and eBay offer sender.',
    details: [
      'Price & Brand Verifier uses chunked Web Worker processing to compare 500K+ row CSV/XLSX files with zero browser freezes.',
      'Listing Image Verifier checks marketplace image quality; eBay Offers Sender creates and sends buyer offers end to end.'
    ],
    stack: ['JavaScript', 'Chrome MV3', 'Web Workers', 'RPA'],
    links: [
      { label: 'Brand Verifier ↗', url: 'https://github.com/ana-2511/brand-verifier-extension' },
      { label: 'eBay Offers ↗', url: 'https://github.com/ana-2511/ebay-offers-sender-RPA' }
    ]
  },
  {
    id: 'freight-sku',
    title: 'SKU Scraper & LTL Freight Rate Portal',
    category: 'extensions',
    categoryLabel: 'Chrome & Web Apps',
    status: 'Production',
    featured: false,
    impact: '17,000+ SKUs extracted · 13,000+ SKUs shipping intelligence',
    summary: 'Playwright + OCR extraction engine and self-updating Google Sheets portal for freight estimation.',
    details: [
      'Combines Playwright, PyAutoGUI, Tesseract OCR, and Google Sheets/Drive APIs to pull vendor SKU details with zero daily manual effort.',
      'Syncs LTL freight rates and Metabase batch lookups into a live shipping cost portal.'
    ],
    stack: ['Playwright', 'Tesseract OCR', 'Google Sheets API', 'Metabase'],
    links: [{ label: 'Wintron Scraper ↗', url: 'https://github.com/ana-2511/wintron-scraper' }]
  },
  {
    id: 'warehouse-scheduled',
    title: 'Scheduled Warehouse Dashboard & Emailer',
    category: 'marketplace',
    categoryLabel: 'Marketplace Bots',
    status: 'Scheduled Production',
    featured: false,
    impact: 'Automated daily 9 AM & Monday 11 AM IST ops digests',
    summary: 'GitHub Actions + Playwright capture live Metabase, Zoho WMS & Sheets dashboards and email reports.',
    details: [
      'Live Netlify warehouse dashboard pulls real-time data from Metabase, Zoho WMS, and Google Sheets.',
      'Scheduled GitHub Actions jobs run daily at 9:00 AM IST and Mondays at 11:00 AM IST: wait for widgets to render, take sharp uncropped screenshots, and email stakeholders with Excel/CSV attachments via SMTP.'
    ],
    stack: ['Python', 'Playwright', 'GitHub Actions', 'Zoho WMS', 'Metabase', 'Netlify'],
    links: [
      { label: 'Emailer Repo ↗', url: 'https://github.com/ana-2511/warehouse-dashboard-email' },
      { label: 'Dashboard Repo ↗', url: 'https://github.com/ana-2511/warehouse_dashboard' }
    ]
  },
  {
    id: 'warehouse-reporting',
    title: 'Invoice Auditor & Vendor Email Router',
    category: 'extensions',
    categoryLabel: 'Chrome & Web Apps',
    status: 'Production',
    featured: false,
    impact: 'Flags vendor overpayments + 24/7 automated email routing',
    summary: 'Live discrepancy dashboard across thousands of transactions plus Apps Script email routing.',
    details: [
      'Live invoice dashboard detects vendor overpayment discrepancies across thousands of transactions.',
      'Google Apps Script routes incoming vendor emails 24/7 to the owning vendor manager automatically.'
    ],
    stack: ['Google Apps Script', 'SQL', 'Metabase', 'Dashboards'],
    links: [{ label: 'Email Router Repo ↗', url: 'https://github.com/ana-2511/VRM-Email-Automation-Script' }]
  },
  {
    id: 'isi-glacial',
    title: 'Glacial Terrain Classification (ISI Kolkata)',
    category: 'ml',
    categoryLabel: 'ML & Research',
    status: 'Research Internship',
    featured: false,
    impact: '90% classification accuracy on satellite imagery',
    summary: 'Remote sensing spectral unmixing paired with GANs and diffusion models in Python & GDAL.',
    details: [
      'Conducted at Indian Statistical Institute (ISI), Kolkata.',
      'Combined linear mixing models, spectral unmixing, GANs, and diffusion models for multi-class glacial terrain mapping.'
    ],
    stack: ['Python', 'GDAL', 'GAN', 'Diffusion', 'Remote Sensing'],
    links: []
  },
  {
    id: 'nifty50',
    title: 'NIFTY50 Stock Trend Dashboard',
    category: 'ml',
    categoryLabel: 'ML & Research',
    status: 'Open Source',
    featured: false,
    impact: 'Interactive LSTM forecasting with RSI, MACD & Bollinger Bands',
    summary: 'End-to-end time-series forecasting dashboard deployed with Streamlit.',
    details: [
      'Combines LSTM deep learning with core technical indicators (RSI, MACD, Bollinger Bands) for trend visualization.'
    ],
    stack: ['Python', 'LSTM', 'Streamlit', 'Data Visualization'],
    links: [{ label: 'View Repo ↗', url: 'https://github.com/ana-2511/nifty50' }]
  },
  {
    id: 'springer-blight',
    title: 'Plant Blight Detection (Springer / IEEE)',
    category: 'ml',
    categoryLabel: 'ML & Research',
    status: 'Published · Best Paper Award',
    featured: false,
    impact: '89% CNN accuracy · Best Paper Award, IEEE ICDSNS-2024',
    summary: 'Deep CNN book chapter detecting early tomato and potato leaf blight (Springer Nature, 2025).',
    details: [
      'Authored peer-reviewed book chapter published by Springer Nature (ICDMIS-2024, 2025).',
      'Achieved 89% classification accuracy across tomato and potato blight image datasets.'
    ],
    stack: ['Python', 'CNN', 'Computer Vision', 'Deep Learning'],
    links: [{ label: 'ResearchGate ↗', url: 'https://www.researchgate.net/profile/Anangsha-Halder' }]
  }
];

const grid = document.getElementById('projectsGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const countAll = document.getElementById('count-all');
const modal = document.getElementById('projectModal');

countAll.textContent = PROJECTS.length;

function renderProjects(filter = 'all') {
  const list = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === filter);
  grid.innerHTML = '';

  list.forEach(p => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'project-card' + (p.featured && filter === 'all' ? ' featured' : '');
    const badgeClass = p.category === 'ai' ? 'badge badge-teal' : p.category === 'ml' ? 'badge badge-gold' : 'badge';
    card.innerHTML = `
      <div class="pc-top">
        <span class="${badgeClass}">${p.categoryLabel}</span>
        <span class="mono pc-status">${p.status}</span>
      </div>
      <h3>${p.title}</h3>
      <p class="pc-impact">${p.impact}</p>
      <p class="pc-desc">${p.summary}</p>
      <div class="tags">${p.stack.slice(0, 4).map(t => `<span class="tag">${t}</span>`).join('')}</div>
      <div class="pc-footer">
        <span>Case study</span>
        <span>Inspect →</span>
      </div>
    `;
    card.addEventListener('click', () => openModal(p));
    grid.appendChild(card);
  });
}

function openModal(p) {
  document.getElementById('modalBadge').textContent = p.categoryLabel;
  document.getElementById('modalStatus').textContent = p.status;
  document.getElementById('modalTitle').textContent = p.title;
  document.getElementById('modalImpact').textContent = p.impact;
  document.getElementById('modalBody').innerHTML = p.details.map(d => `<p>${d}</p>`).join('');
  document.getElementById('modalStack').innerHTML = p.stack.map(t => `<span class="tag">${t}</span>`).join('');

  const actions = document.getElementById('modalActions');
  actions.innerHTML = p.links.map(l => `<a class="btn btn-sm btn-ghost" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`).join('');
  const hire = document.createElement('a');
  hire.href = '#contact';
  hire.className = 'btn btn-sm btn-primary';
  hire.textContent = 'Build something like this →';
  hire.addEventListener('click', () => {
    closeModal();
    const pkg = document.getElementById('package');
    const msg = document.getElementById('message');
    if (pkg) pkg.value = 'Scraping, Sheets & Bot Automation (from $30)';
    if (msg) msg.value = `Hi Anangsha, I'd like a build similar to "${p.title}". `;
  });
  actions.appendChild(hire);

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    renderProjects(btn.dataset.filter);
  });
});

document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalBackdrop').addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// Package CTA prefill
document.querySelectorAll('.service-select').forEach(btn => {
  btn.addEventListener('click', () => {
    const pkg = document.getElementById('package');
    if (pkg) pkg.value = btn.dataset.package;
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('message').focus(), 450);
  });
});

// Copy email
const copyBtn = document.getElementById('copyEmailBtn');
const copyHint = document.getElementById('copyHint');
copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copyBtn.dataset.email);
    copyHint.textContent = 'Copied!';
    setTimeout(() => { copyHint.textContent = 'Copy'; }, 1800);
  } catch {
    window.location.href = `mailto:${copyBtn.dataset.email}`;
  }
});

// Mobile menu
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
navToggle.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
  mobileMenu.setAttribute('aria-hidden', String(!open));
});
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mobileMenu.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
}));

// IST Clock & Year
function updateClock() {
  const el = document.getElementById('istClock');
  if (!el) return;
  el.textContent = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).format(new Date());
}
updateClock();
setInterval(updateClock, 30000);
document.getElementById('year').textContent = new Date().getFullYear();

// Form UX
const form = document.getElementById('inquiryForm');
const formStatus = document.getElementById('formStatus');
form.addEventListener('submit', async (e) => {
  if (location.protocol === 'file:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
    e.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent(`Project Inquiry: ${data.get('package')}`);
    const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`);
    formStatus.textContent = 'Opening your email client with the brief pre-filled…';
    window.location.href = `mailto:halderanangsha@gmail.com?subject=${subject}&body=${body}`;
    return;
  }
  e.preventDefault();
  try {
    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form)).toString()
    });
    if (!res.ok) throw new Error('Network error');
    form.reset();
    formStatus.innerHTML = '<strong style="color:#2dd4bf">Inquiry sent!</strong> I’ll reply within a few hours.';
  } catch {
    formStatus.innerHTML = 'Couldn’t submit here — please <a href="mailto:halderanangsha@gmail.com">email halderanangsha@gmail.com</a> or use WhatsApp.';
  }
});

renderProjects('all');
