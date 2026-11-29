import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { SITE, PLATFORMS } from './platforms.js';
import { BLOG_POSTS } from './blog.js';
import { STATIC_PAGES } from './pages.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

const PLATFORM_ICONS = {
  'tiktok-shop': {
    bg: 'rgba(244, 63, 94, 0.12)',
    fg: '#e11d48',
    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
  },
  whop: {
    bg: 'rgba(249, 115, 22, 0.13)',
    fg: '#ea580c',
    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  },
  skool: {
    bg: 'rgba(234, 179, 8, 0.14)',
    fg: '#ca8a04',
    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  },
  patreon: {
    bg: 'rgba(239, 68, 68, 0.12)',
    fg: '#dc2626',
    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
  },
  whatnot: {
    bg: 'rgba(139, 92, 246, 0.13)',
    fg: '#7c3aed',
    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m14.5 12.5-8 8a2.119 2.119 0 1 1-3-3l8-8"/><path d="m16 16 6-6"/><path d="m8 8 6-6"/><path d="m9 7 8 8"/><path d="m21 11-8-8"/></svg>',
  },
  vinted: {
    bg: 'rgba(20, 184, 166, 0.13)',
    fg: '#0d9488',
    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>',
  },
  'ko-fi': {
    bg: 'rgba(14, 165, 233, 0.13)',
    fg: '#0284c7',
    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v2M14 2v2M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/></svg>',
  },
  gumroad: {
    bg: 'rgba(236, 72, 153, 0.13)',
    fg: '#db2777',
    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="4"/><path d="M8 12h8M12 8v8"/></svg>',
  },
  depop: {
    bg: 'rgba(220, 38, 38, 0.12)',
    fg: '#b91c1c',
    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><path d="M7 7h.01"/></svg>',
  },
};

function renderBrandMark() {
  return `<span class="brand-mark" aria-hidden="true">
    <svg width="20" height="20" viewBox="0 0 64 64" fill="none">
      <path d="M16 42L27 22L36 33L48 16" stroke="#38BDF8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="48" cy="16" r="5" fill="#34D399"/>
      <path d="M14 50H50" stroke="#94A3B8" stroke-opacity="0.7" stroke-width="4" stroke-linecap="round"/>
    </svg>
  </span>`;
}

function renderBrandWordmark() {
  return `<span class="brand-wordmark">CreatorFee<span class="brand-accent">Calc</span></span>`;
}

function renderAdSlot() {
  return `
    <aside class="ad-slot" aria-label="Sponsored">
      <div class="ad-slot-label">Sponsored</div>
      <script async fetchpriority="high" data-cfasync="false" src="https://bauval.org/21/1a50ad574c17d451d5e1de60aab313bd"></script>
      <div id="container-1a50ad574c17d451d5e1de60aab313bd"></div>
    </aside>`;
}

function parseArgs() {
  const args = process.argv.slice(2);
  let baseUrl = process.env.SITE_URL || process.env.CF_PAGES_URL || '';
  for (const arg of args) {
    if (arg.startsWith('--base-url=')) {
      baseUrl = arg.slice('--base-url='.length);
    }
  }
  return { baseUrl: baseUrl.replace(/\/+$/, '') };
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function ensureCleanDir(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

const ASSET_HASH = crypto
  .createHash('sha1')
  .update(fs.readFileSync(path.join(ROOT, 'src', 'assets', 'styles.css')))
  .update(fs.readFileSync(path.join(ROOT, 'src', 'assets', 'app.js')))
  .update(fs.readFileSync(path.join(ROOT, 'src', 'assets', 'calculators.js')))
  .digest('hex')
  .slice(0, 8);

function layout({ title, description, pageId, prefix, canonicalUrl, jsonLdBlocks, bodyHtml, activeSlug = '' }) {
  const navItems = [
    { label: 'Compare', href: `${prefix}`, slug: '' },
    ...PLATFORMS.map((p) => ({
      label: p.shortName,
      href: `${prefix}${p.slug}/`,
      slug: p.slug,
    })),
  ];

  const navHtml = navItems
    .map(
      (item) =>
        `<a href="${item.href}"${item.slug === activeSlug ? ' class="active" aria-current="page"' : ''}>${escapeHtml(
          item.label
        )}</a>`
    )
    .join('');

  const extraNav = `
    <span class="nav-sep" aria-hidden="true"></span>
    <a href="${prefix}blog/"${activeSlug === 'blog' ? ' class="active" aria-current="page"' : ''}>Blog</a>
    <a href="${prefix}about/"${activeSlug === 'about' ? ' class="active" aria-current="page"' : ''}>About</a>
  `;

  const calcFooterLinks = PLATFORMS.map(
    (p) => `<li><a href="${prefix}${p.slug}/">${escapeHtml(p.shortName)} Calculator</a></li>`
  ).join('');

  const blogFooterLinks = BLOG_POSTS.map(
    (b) => `<li><a href="${prefix}blog/${b.slug}/">${escapeHtml(b.title.split(':')[0])}</a></li>`
  ).join('');

  const legalFooterLinks = STATIC_PAGES.map(
    (pg) => `<li><a href="${prefix}${pg.slug}/">${escapeHtml(pg.navLabel)}</a></li>`
  ).join('');

  const canonicalTag = canonicalUrl ? `<link rel="canonical" href="${escapeHtml(canonicalUrl)}">` : '';
  const ogUrlTag = canonicalUrl ? `<meta property="og:url" content="${escapeHtml(canonicalUrl)}">` : '';
  const schemas = jsonLdBlocks
    .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`)
    .join('\n  ');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="robots" content="index, follow">
  <meta name="google-site-verification" content="O_RGbtdpmLUhPVRZ_Ca-tANBPKnjivEP5a0QqiAmvz4">
  <meta name="msvalidate.01" content="14E7987DEECF73D89D29F37E377C76F0">
  ${canonicalTag}
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  ${ogUrlTag}
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <link rel="icon" type="image/svg+xml" href="${prefix}assets/favicon.svg">
  <link rel="stylesheet" href="${prefix}assets/styles.css?v=${ASSET_HASH}">
  <script>try{var t=localStorage.getItem('cfc-theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t);}catch(e){}</script>
  ${schemas}
</head>
<body data-page="${escapeHtml(pageId)}">
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="${prefix}">
        ${renderBrandMark()}
        ${renderBrandWordmark()}
        <span class="brand-badge">${SITE.year}</span>
      </a>
      <nav class="nav-links" aria-label="Primary Navigation">
        ${navHtml}
        ${extraNav}
      </nav>
      <button id="theme-toggle" class="theme-btn" type="button" aria-label="Toggle color theme">Dark mode</button>
    </div>
  </header>

  <main class="container">
    ${bodyHtml}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-columns">
        <div class="footer-col">
          <a class="brand" href="${prefix}" style="margin-bottom:10px;">
            ${renderBrandMark()}
            ${renderBrandWordmark()}
          </a>
          <p style="margin:8px 0 0;max-width:34ch;">
            Free ${SITE.year} creator &amp; marketplace fee calculators. Runs 100% locally in your browser with zero tracking or sign-ups.
          </p>
        </div>
        <div class="footer-col">
          <h3>Calculators</h3>
          <ul>
            <li><a href="${prefix}">Side-by-Side Comparison</a></li>
            ${calcFooterLinks}
          </ul>
        </div>
        <div class="footer-col">
          <h3>SEO Guides</h3>
          <ul>
            <li><a href="${prefix}blog/">All Guides &amp; Blog</a></li>
            ${blogFooterLinks}
          </ul>
        </div>
        <div class="footer-col">
          <h3>Company &amp; Legal</h3>
          <ul>
            ${legalFooterLinks}
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; ${SITE.year} ${SITE.name}. Independent fee estimation tools.</span>
        <span>Not affiliated with TikTok, Whop, Skool, Patreon, Whatnot, or Vinted.</span>
      </div>
    </div>
  </footer>

  <script type="module" src="${prefix}assets/app.js?v=${ASSET_HASH}"></script>
</body>
</html>
`;
}

function renderPresets(presets) {
  return `<div class="presets" aria-label="Example presets">
    ${presets
      .map(
        (p) =>
          `<button type="button" class="preset-btn" data-preset='${escapeHtml(JSON.stringify(p.values))}'>${escapeHtml(
            p.label
          )}</button>`
      )
      .join('')}
  </div>`;
}

function renderPlatformForm(platform) {
  switch (platform.id) {
    case 'tiktok-shop':
      return `
        <div class="segmented" role="group" aria-label="Calculation mode">
          <button type="button" data-mode="forward" aria-pressed="true">Price → Net Profit</button>
          <button type="button" data-mode="reverse" aria-pressed="false">Target Profit → Price</button>
        </div>
        ${renderPresets(platform.presets)}
        <form id="calc-form" class="form-grid">
          <div class="field">
            <label for="tt-region">Region</label>
            <select id="tt-region" name="region">
              <option value="us" selected>United States (USD)</option>
              <option value="uk">United Kingdom (GBP)</option>
            </select>
          </div>
          <div class="field" id="tt-forward-wrap">
            <label for="tt-price">Sale Price</label>
            <div class="input-wrap">
              <span class="input-prefix" data-curr>$</span>
              <input id="tt-price" name="salePrice" type="number" step="0.01" min="0" value="39.99" class="has-prefix">
            </div>
          </div>
          <div class="field" id="tt-reverse-wrap" hidden>
            <label for="tt-target">Desired Net Profit</label>
            <div class="input-wrap">
              <span class="input-prefix" data-curr>$</span>
              <input id="tt-target" name="targetProfit" type="number" step="0.01" min="0" value="12.00" class="has-prefix">
            </div>
          </div>
          <div class="field">
            <label for="tt-ref">Referral Fee % <small>US 6% / UK 9%</small></label>
            <div class="input-wrap">
              <input id="tt-ref" name="referralRatePct" type="number" step="0.1" min="0" max="99" value="6" class="has-suffix">
              <span class="input-suffix">%</span>
            </div>
          </div>
          <div class="field">
            <label for="tt-aff">Creator Affiliate %</label>
            <div class="input-wrap">
              <input id="tt-aff" name="affiliateRatePct" type="number" step="0.5" min="0" max="99" value="15" class="has-suffix">
              <span class="input-suffix">%</span>
            </div>
          </div>
          <div class="field">
            <label for="tt-cogs">Product Cost (COGS)</label>
            <div class="input-wrap">
              <span class="input-prefix" data-curr>$</span>
              <input id="tt-cogs" name="cogs" type="number" step="0.01" min="0" value="8.50" class="has-prefix">
            </div>
          </div>
          <div class="field">
            <label for="tt-ship">Seller Shipping / FBT</label>
            <div class="input-wrap">
              <span class="input-prefix" data-curr>$</span>
              <input id="tt-ship" name="sellerShipping" type="number" step="0.01" min="0" value="4.50" class="has-prefix">
            </div>
          </div>
          <div class="field full">
            <label for="tt-ads">Optional Ad Spend / Promo Per Order</label>
            <div class="input-wrap">
              <span class="input-prefix" data-curr>$</span>
              <input id="tt-ads" name="adSpend" type="number" step="0.01" min="0" value="0" class="has-prefix">
            </div>
          </div>
        </form>`;

    case 'whop':
      return `
        ${renderPresets(platform.presets)}
        <form id="calc-form" class="form-grid">
          <div class="field">
            <label for="wh-price">Product / Plan Price</label>
            <div class="input-wrap">
              <span class="input-prefix">$</span>
              <input id="wh-price" name="price" type="number" step="0.01" min="0" value="49" class="has-prefix">
            </div>
          </div>
          <div class="field">
            <label for="wh-sales">Monthly Sales Count</label>
            <input id="wh-sales" name="monthlySales" type="number" step="1" min="0" value="40">
          </div>
          <div class="field">
            <label for="wh-method">Payment Method</label>
            <select id="wh-method" name="paymentMethod">
              <option value="card" selected>Credit / Debit Card (2.7% + $0.30)</option>
              <option value="ach">ACH Bank Transfer (1.5%, max $5)</option>
            </select>
          </div>
          <div class="field">
            <label for="wh-payout">Payout Speed</label>
            <select id="wh-payout" name="payoutType">
              <option value="standard_ach" selected>Next-Day ACH ($2.50 / payout)</option>
              <option value="instant">Instant Bank (4% + $2.50)</option>
              <option value="none">No Payout Fee ($0)</option>
            </select>
          </div>
          <div class="field full">
            <label for="wh-payouts">Payouts Per Month</label>
            <input id="wh-payouts" name="payoutsPerMonth" type="number" step="1" min="0" value="4">
          </div>
          <label class="toggle-row full">
            <input type="checkbox" name="international">
            <span>International Buyer Card (+1.5%)</span>
          </label>
          <label class="toggle-row full">
            <input type="checkbox" name="currencyConvert">
            <span>Currency Conversion (+1.0%)</span>
          </label>
        </form>`;

    case 'skool':
      return `
        ${renderPresets(platform.presets)}
        <form id="calc-form" class="form-grid">
          <div class="field">
            <label for="sk-price">Monthly Membership Price</label>
            <div class="input-wrap">
              <span class="input-prefix">$</span>
              <input id="sk-price" name="memberPrice" type="number" step="1" min="0" value="49" class="has-prefix">
            </div>
          </div>
          <div class="field">
            <label for="sk-members">Active Paying Members</label>
            <input id="sk-members" name="activeMembers" type="number" step="1" min="0" value="30">
          </div>
          <div class="field full">
            <label for="sk-plan">Plan Selection</label>
            <select id="sk-plan" name="plan">
              <option value="auto" selected>Auto-Pick Cheaper Plan (Recommended)</option>
              <option value="hobby">Force Hobby ($9/mo + 10% + $0.30)</option>
              <option value="pro">Force Pro ($99/mo + 2.9%/3.9% + $0.30)</option>
            </select>
          </div>
        </form>`;

    case 'patreon':
      return `
        ${renderPresets(platform.presets)}
        <form id="calc-form" class="form-grid">
          <div class="field">
            <label for="pt-price">Tier / Pledge Price</label>
            <div class="input-wrap">
              <span class="input-prefix">$</span>
              <input id="pt-price" name="pledgePrice" type="number" step="0.5" min="0" value="10" class="has-prefix">
            </div>
          </div>
          <div class="field">
            <label for="pt-patrons">Paying Patrons</label>
            <input id="pt-patrons" name="patrons" type="number" step="1" min="0" value="100">
          </div>
          <div class="field">
            <label for="pt-plan">Patreon Plan</label>
            <select id="pt-plan" name="planRatePct">
              <option value="10" selected>Standard (10% — Post-Aug 2025)</option>
              <option value="5">Legacy Lite (5%)</option>
              <option value="8">Legacy Pro (8%)</option>
              <option value="12">Legacy Premium (12%)</option>
            </select>
          </div>
          <div class="field">
            <label for="pt-pay">Payment Channel</label>
            <select id="pt-pay" name="paymentMethod">
              <option value="us_card" selected>US Card / Apple Pay / US PayPal (2.9% + $0.30)</option>
              <option value="non_us_paypal">Non-US PayPal (3.9% + $0.30)</option>
              <option value="micro">Micro-Pledge ≤ $3 (5% + $0.10)</option>
              <option value="ios_iap">Apple iOS In-App Purchase (30%)</option>
            </select>
          </div>
          <label class="toggle-row full">
            <input type="checkbox" name="currencyConvert">
            <span>Include Currency Conversion Fee (+2.5%)</span>
          </label>
        </form>`;

    case 'whatnot':
      return `
        ${renderPresets(platform.presets)}
        <form id="calc-form" class="form-grid">
          <div class="field">
            <label for="wn-price">Item Sale Price</label>
            <div class="input-wrap">
              <span class="input-prefix">$</span>
              <input id="wn-price" name="itemPrice" type="number" step="0.5" min="0" value="50" class="has-prefix">
            </div>
          </div>
          <div class="field">
            <label for="wn-ship">Buyer-Paid Shipping</label>
            <div class="input-wrap">
              <span class="input-prefix">$</span>
              <input id="wn-ship" name="buyerShipping" type="number" step="0.1" min="0" value="5.50" class="has-prefix">
            </div>
          </div>
          <div class="field">
            <label for="wn-tax">Sales Tax Collected</label>
            <div class="input-wrap">
              <span class="input-prefix">$</span>
              <input id="wn-tax" name="salesTax" type="number" step="0.1" min="0" value="4.00" class="has-prefix">
            </div>
          </div>
          <div class="field">
            <label for="wn-comm">Commission Rate</label>
            <select id="wn-comm" name="commissionPct">
              <option value="8" selected>8% Standard (TCG, Fashion, Collectibles)</option>
              <option value="5">5% Electronics</option>
              <option value="4">4% Coins &amp; Money</option>
              <option value="6">6% Volume Tier</option>
              <option value="3">3% Top Volume Tier</option>
            </select>
          </div>
          <div class="field">
            <label for="wn-cogs">Item Cost (COGS)</label>
            <div class="input-wrap">
              <span class="input-prefix">$</span>
              <input id="wn-cogs" name="cogs" type="number" step="0.5" min="0" value="20" class="has-prefix">
            </div>
          </div>
          <div class="field">
            <label for="wn-extra">Packing / Extra Seller Cost</label>
            <div class="input-wrap">
              <span class="input-prefix">$</span>
              <input id="wn-extra" name="sellerExtraCost" type="number" step="0.1" min="0" value="0.50" class="has-prefix">
            </div>
          </div>
          <label class="toggle-row full">
            <input type="checkbox" name="cap1500" checked>
            <span>Apply $1,500 Commission Cap (0% commission on portion over $1,500)</span>
          </label>
        </form>`;

    case 'vinted':
      return `
        ${renderPresets(platform.presets)}
        <form id="calc-form" class="form-grid">
          <div class="field">
            <label for="vn-region">Region / Currency</label>
            <select id="vn-region" name="region">
              <option value="us" selected>United States ($ USD)</option>
              <option value="uk">United Kingdom (£ GBP)</option>
              <option value="eu">Europe (€ EUR)</option>
            </select>
          </div>
          <div class="field">
            <label for="vn-price">Item Listing Price</label>
            <div class="input-wrap">
              <span class="input-prefix" data-curr>$</span>
              <input id="vn-price" name="listingPrice" type="number" step="0.5" min="0" value="30" class="has-prefix">
            </div>
          </div>
          <div class="field">
            <label for="vn-ship">Buyer Shipping Cost</label>
            <div class="input-wrap">
              <span class="input-prefix" data-curr>$</span>
              <input id="vn-ship" name="buyerShipping" type="number" step="0.1" min="0" value="4.50" class="has-prefix">
            </div>
          </div>
          <div class="field">
            <label for="vn-bump">Optional Bump / Spotlight Cost</label>
            <div class="input-wrap">
              <span class="input-prefix" data-curr>$</span>
              <input id="vn-bump" name="bumpCost" type="number" step="0.1" min="0" value="0" class="has-prefix">
            </div>
          </div>
          <div class="field full">
            <label for="vn-cogs">Original Item Cost &amp; Packaging</label>
            <div class="input-wrap">
              <span class="input-prefix" data-curr>$</span>
              <input id="vn-cogs" name="cogs" type="number" step="0.5" min="0" value="8" class="has-prefix">
            </div>
          </div>
        </form>`;

    case 'ko-fi':
      return `
        ${renderPresets(platform.presets)}
        <form id="calc-form" class="form-grid">
          <div class="field">
            <label for="kf-amount">Tip / Product / Tier Amount</label>
            <div class="input-wrap">
              <span class="input-prefix">$</span>
              <input id="kf-amount" name="amount" type="number" step="0.5" min="0" value="25" class="has-prefix">
            </div>
          </div>
          <div class="field">
            <label for="kf-count">Monthly Payments</label>
            <input id="kf-count" name="monthlyCount" type="number" step="1" min="0" value="20">
          </div>
          <div class="field">
            <label for="kf-type">Income Type</label>
            <select id="kf-type" name="saleType">
              <option value="shop" selected>Shop / Membership / Commission (5% Free)</option>
              <option value="tips">One-Time Tips / Donations (0% Free)</option>
            </select>
          </div>
          <div class="field">
            <label for="kf-plan">Ko-fi Plan</label>
            <select id="kf-plan" name="plan">
              <option value="free" selected>Free Plan ($0/mo)</option>
              <option value="gold">Ko-fi Gold ($12/mo — 0% Shop Fee)</option>
            </select>
          </div>
          <div class="field">
            <label for="kf-proc-pct">Stripe / PayPal Rate %</label>
            <div class="input-wrap">
              <input id="kf-proc-pct" name="procPct" type="number" step="0.1" min="0" max="50" value="2.9" class="has-suffix">
              <span class="input-suffix">%</span>
            </div>
          </div>
          <div class="field">
            <label for="kf-proc-fix">Processor Fixed Fee</label>
            <div class="input-wrap">
              <span class="input-prefix">$</span>
              <input id="kf-proc-fix" name="procFixed" type="number" step="0.05" min="0" value="0.30" class="has-prefix">
            </div>
          </div>
          <label class="toggle-row full">
            <input type="checkbox" name="contributorMode">
            <span>"Contributor Mode" Enabled (adds 5% fee on tips if not turned off)</span>
          </label>
        </form>`;

    case 'gumroad':
      return `
        ${renderPresets(platform.presets)}
        <form id="calc-form" class="form-grid">
          <div class="field">
            <label for="gm-price">Product Price</label>
            <div class="input-wrap">
              <span class="input-prefix">$</span>
              <input id="gm-price" name="price" type="number" step="0.5" min="0" value="29" class="has-prefix">
            </div>
          </div>
          <div class="field">
            <label for="gm-sales">Monthly Sales</label>
            <input id="gm-sales" name="monthlySales" type="number" step="1" min="0" value="35">
          </div>
          <div class="field full">
            <label for="gm-channel">Sales Channel</label>
            <select id="gm-channel" name="channel">
              <option value="direct" selected>Direct Link (10% + $0.50 + Processing)</option>
              <option value="direct_20k">Direct $20k+/mo Tier (5% + $0.50 + Processing)</option>
              <option value="discover">Gumroad Discover Marketplace (30% All-In)</option>
              <option value="mobile_app">Mobile App Purchase (40% All-In)</option>
            </select>
          </div>
          <div class="field">
            <label for="gm-proc-pct">Processing Rate % <small>Direct only</small></label>
            <div class="input-wrap">
              <input id="gm-proc-pct" name="procPct" type="number" step="0.1" min="0" max="50" value="2.9" class="has-suffix">
              <span class="input-suffix">%</span>
            </div>
          </div>
          <div class="field">
            <label for="gm-proc-fix">Processing Fixed Fee</label>
            <div class="input-wrap">
              <span class="input-prefix">$</span>
              <input id="gm-proc-fix" name="procFixed" type="number" step="0.05" min="0" value="0.30" class="has-prefix">
            </div>
          </div>
        </form>`;

    case 'depop':
      return `
        ${renderPresets(platform.presets)}
        <form id="calc-form" class="form-grid">
          <div class="field">
            <label for="dp-region">Region</label>
            <select id="dp-region" name="region">
              <option value="us" selected>United States (0% fee + 3.3% + $0.45)</option>
              <option value="uk">United Kingdom (0% fee + 2.9% + £0.30)</option>
              <option value="other">Other Regions (10% fee + 2.9% + $0.30)</option>
            </select>
          </div>
          <div class="field">
            <label for="dp-price">Item Sale Price</label>
            <div class="input-wrap">
              <span class="input-prefix" data-curr>$</span>
              <input id="dp-price" name="itemPrice" type="number" step="0.5" min="0" value="35" class="has-prefix">
            </div>
          </div>
          <div class="field">
            <label for="dp-ship">Buyer Shipping Cost</label>
            <div class="input-wrap">
              <span class="input-prefix" data-curr>$</span>
              <input id="dp-ship" name="buyerShipping" type="number" step="0.1" min="0" value="5.50" class="has-prefix">
            </div>
          </div>
          <div class="field">
            <label for="dp-tax">Sales Tax Collected</label>
            <div class="input-wrap">
              <span class="input-prefix" data-curr>$</span>
              <input id="dp-tax" name="salesTax" type="number" step="0.1" min="0" value="2.80" class="has-prefix">
            </div>
          </div>
          <div class="field">
            <label for="dp-cogs">Item Cost (COGS)</label>
            <div class="input-wrap">
              <span class="input-prefix" data-curr>$</span>
              <input id="dp-cogs" name="cogs" type="number" step="0.5" min="0" value="10" class="has-prefix">
            </div>
          </div>
          <div class="field">
            <label for="dp-extra">Seller Shipping / Supplies</label>
            <div class="input-wrap">
              <span class="input-prefix" data-curr>$</span>
              <input id="dp-extra" name="sellerShipping" type="number" step="0.1" min="0" value="0" class="has-prefix">
            </div>
          </div>
          <label class="toggle-row full">
            <input type="checkbox" name="boosted">
            <span>Sold via Boosted Listing (+12% fee on item price)</span>
          </label>
        </form>`;
  }
}

function renderPlatformOutput(platform) {
  const rowsById = {
    'tiktok-shop': [
      ['Listing Sale Price', 'out-sale-price', ''],
      ['TikTok Referral Fee', 'out-platform-fee', 'val-fee'],
      ['Creator Affiliate Commission', 'out-affiliate-fee', 'val-fee'],
      ['COGS + Shipping + Ads', 'out-fixed-costs', 'val-fee'],
      ['Net Seller Profit', 'out-net-profit', 'val-net', true],
    ],
    whop: [
      ['Gross Monthly Revenue', 'out-gross', ''],
      ['Fee Per Single Sale', 'out-per-sale-fee', 'val-fee'],
      ['Monthly Processing Fees', 'out-processing-monthly', 'val-fee'],
      ['Monthly Payout Fees', 'out-payout-monthly', 'val-fee'],
      ['Net Monthly Take-Home', 'out-net-monthly', 'val-net', true],
    ],
    skool: [
      ['Gross Monthly Revenue', 'out-gross', ''],
      ['Selected Plan Subscription', 'out-sub', 'val-fee'],
      ['Monthly Transaction Fees', 'out-tx', 'val-fee'],
      ['Hobby Plan Net ($9/mo)', 'out-hobby-net', ''],
      ['Pro Plan Net ($99/mo)', 'out-pro-net', 'val-net', true],
    ],
    patreon: [
      ['Gross Monthly Pledges', 'out-gross', ''],
      ['Patreon Platform Fee', 'out-platform', 'val-fee'],
      ['Payment Processing Fee', 'out-processing', 'val-fee'],
      ['Currency Conversion Fee', 'out-fx', 'val-fee'],
      ['Net Monthly Take-Home', 'out-net', 'val-net', true],
    ],
    whatnot: [
      ['Item Sale Price', 'out-item-price', ''],
      ['Buyer Order Total (with Ship + Tax)', 'out-order-total', ''],
      ['Seller Commission (on Item Only)', 'out-commission', 'val-fee'],
      ['Processing 2.9% + $0.30 (on Total)', 'out-processing', 'val-fee'],
      ['Seller Payout (Before COGS)', 'out-payout', ''],
      ['Final Net Profit', 'out-net', 'val-net', true],
    ],
    vinted: [
      ['Listed Item Price', 'out-listing', ''],
      ['Vinted Seller Commission (0%)', 'out-seller-fee', 'val-net'],
      ['Optional Bump / Spotlight', 'out-bump', 'val-fee'],
      ['Seller Payout Balance', 'out-payout', 'val-net', true],
      ['Est. Buyer Protection Fee', 'out-buyer-fee', ''],
      ['Est. Buyer Checkout Total', 'out-buyer-total', ''],
    ],
    'ko-fi': [
      ['Gross Monthly Volume', 'out-gross', ''],
      ['Ko-fi Platform Fee (0% / 5%)', 'out-kofi-fee', 'val-fee'],
      ['Stripe / PayPal Processing', 'out-proc-fee', 'val-fee'],
      ['Ko-fi Gold Subscription', 'out-gold-sub', 'val-fee'],
      ['Net Monthly Take-Home', 'out-net', 'val-net', true],
    ],
    gumroad: [
      ['Gross Monthly Sales', 'out-gross', ''],
      ['Total Fee Per Sale', 'out-per-sale-fee', 'val-fee'],
      ['Gumroad Platform Fees', 'out-gumroad-monthly', 'val-fee'],
      ['Payment Processing Fees', 'out-proc-monthly', 'val-fee'],
      ['Net Monthly Take-Home', 'out-net', 'val-net', true],
    ],
    depop: [
      ['Item Sale Price', 'out-item-price', ''],
      ['Total Order Value (with Ship + Tax)', 'out-order-total', ''],
      ['Depop Selling Commission', 'out-selling-fee', 'val-fee'],
      ['Boosted Listing Fee (12%)', 'out-boosted-fee', 'val-fee'],
      ['Depop Payments Processing', 'out-processing', 'val-fee'],
      ['Payout Before COGS', 'out-payout', ''],
      ['Final Net Profit', 'out-net', 'val-net', true],
    ],
  };

  const legendLabels = {
    'tiktok-shop': ['Net Profit', 'Referral Fee', 'Affiliate', 'COGS / Ship'],
    whop: ['Net Take-Home', 'Processing', 'Payout Fees', ''],
    skool: ['Net Take-Home', 'Plan Sub', 'Tx Fees', ''],
    patreon: ['Net Take-Home', 'Platform Fee', 'Processing', 'FX Fee'],
    whatnot: ['Net Profit', 'Commission', 'Processing', 'COGS / Pack'],
    vinted: ['Net Profit', '', 'Bumps', 'COGS / Pack'],
    'ko-fi': ['Net Take-Home', 'Ko-fi / Gold', 'Processing', ''],
    gumroad: ['Net Take-Home', 'Gumroad Fee', 'Processing', ''],
    depop: ['Net Profit', 'Commission / Boost', 'Processing', 'COGS / Pack'],
  }[platform.id];

  const kpiTitles = {
    'tiktok-shop': 'Net Profit Per Order',
    whop: 'Estimated Monthly Take-Home',
    skool: 'Net Monthly Payout',
    patreon: 'Estimated Monthly Take-Home',
    whatnot: 'Net Profit Per Sale',
    vinted: 'Seller Net Profit',
    'ko-fi': 'Net Monthly Take-Home',
    gumroad: 'Net Monthly Take-Home',
    depop: 'Net Profit Per Sale',
  };

  const rowsHtml = rowsById[platform.id]
    .map(
      ([label, id, cls, isTotal]) => `
      <div class="breakdown-row${isTotal ? ' total' : ''}">
        <span>${escapeHtml(label)}</span>
        <span id="${id}" class="val ${cls}">$0.00</span>
      </div>`
    )
    .join('');

  const legendColors = ['#10b981', '#3b82f6', '#f59e0b', '#f43f5e'];
  const barSegIds = ['bar-net', 'bar-platform', 'bar-processing', 'bar-extra'];

  const legendHtml = legendLabels
    .map((lbl, idx) =>
      lbl
        ? `<span><span class="legend-dot" style="background:${legendColors[idx]}"></span>${escapeHtml(lbl)}</span>`
        : ''
    )
    .join('');

  const extraCallout =
    platform.id === 'skool'
      ? '<div id="skool-callout" class="callout"></div>'
      : platform.id === 'patreon'
      ? '<div id="patreon-callout" class="callout"></div>'
      : platform.id === 'ko-fi'
      ? '<div id="kofi-callout" class="callout"></div>'
      : '';

  return `
    <div class="kpi-hero">
      <div id="kpi-label" class="kpi-label">${escapeHtml(kpiTitles[platform.id])}</div>
      <div id="kpi-main" class="kpi-value tabular">$0.00</div>
      <div id="kpi-sub" class="kpi-sub">Calculating...</div>
    </div>

    <div class="bar-wrap">
      <div class="stacked-bar" aria-hidden="true">
        ${barSegIds
          .map((id, i) => `<div id="${id}" class="bar-seg ${['bar-net', 'bar-platform', 'bar-processing', 'bar-extra'][i]}" style="width:0%"></div>`)
          .join('')}
      </div>
      <div class="bar-legend">${legendHtml}</div>
    </div>

    <div class="breakdown-list">${rowsHtml}</div>
    ${extraCallout}

    <div class="actions-row">
      <button id="copy-summary-btn" type="button" class="btn-secondary">Copy Breakdown</button>
      <button id="copy-link-btn" type="button" class="btn-secondary">Copy Share Link</button>
      <button id="reset-btn" type="button" class="btn-secondary">Reset</button>
    </div>`;
}

function renderPlatformCards(platforms, prefix) {
  return platforms
    .map((p) => {
      const icon = PLATFORM_ICONS[p.id] || {
        bg: 'var(--primary-soft)',
        fg: 'var(--primary)',
        svg: 'CF',
      };
      return `
    <a class="platform-card" href="${prefix}${p.slug}/">
      <div>
        <div class="card-head-row">
          <span class="platform-icon" style="--icon-bg:${icon.bg};--icon-fg:${icon.fg}" aria-hidden="true">${icon.svg}</span>
          <span class="tag">${escapeHtml(p.tag)}</span>
        </div>
        <h2>${escapeHtml(p.shortName)} Fee Calculator</h2>
        <p>${escapeHtml(p.description)}</p>
      </div>
      <span class="platform-rate">${escapeHtml(p.rateHeadline)} →</span>
    </a>`;
    })
    .join('');
}

function renderBlogCards(posts, prefix) {
  return posts
    .map(
      (b) => `
    <a class="blog-card" href="${prefix}blog/${b.slug}/">
      <div>
        <div class="card-head-row">
          <span class="tag">${escapeHtml(b.category)}</span>
          <small style="color:var(--text-soft);font-weight:600;">${escapeHtml(b.readTime)}</small>
        </div>
        <h2>${escapeHtml(b.title)}</h2>
        <p>${escapeHtml(b.excerpt)}</p>
      </div>
      <span class="platform-rate">Read Guide →</span>
    </a>`
    )
    .join('');
}

function buildPlatformPage(platform, baseUrl) {
  const prefix = '../';
  const pageUrl = baseUrl ? `${baseUrl}/${platform.slug}/` : '';

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: platform.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const appSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: platform.title,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Web',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    description: platform.description,
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE.name, item: baseUrl ? `${baseUrl}/` : '/' },
      { '@type': 'ListItem', position: 2, name: `${platform.shortName} Fee Calculator`, item: pageUrl || `/${platform.slug}/` },
    ],
  };

  const formulaRowsHtml = platform.formulaRows
    .map(([k, v]) => `<tr><td><strong>${escapeHtml(k)}</strong></td><td>${escapeHtml(v)}</td></tr>`)
    .join('');

  const faqHtml = platform.faqs
    .map(
      (f) => `
      <details class="faq-item">
        <summary>${escapeHtml(f.q)}</summary>
        <p>${escapeHtml(f.a)}</p>
      </details>`
    )
    .join('');

  const otherToolsHtml = renderPlatformCards(
    PLATFORMS.filter((p) => p.id !== platform.id),
    prefix
  );

  const bodyHtml = `
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="../">${SITE.name}</a>
      <span>/</span>
      <span>${escapeHtml(platform.shortName)} Fee Calculator</span>
    </nav>

    <section class="hero">
      <span class="hero-eyebrow">${escapeHtml(platform.tag)} · ${SITE.year} Verified Rates</span>
      <h1>${escapeHtml(platform.h1)}</h1>
      <p>${escapeHtml(platform.subtitle)}</p>
      <div class="meta-pills">
        ${platform.pills.map((pill) => `<span class="meta-pill">${escapeHtml(pill)}</span>`).join('')}
      </div>
    </section>

    <section class="calc-grid" aria-label="Interactive Fee Calculator">
      <div class="card">
        <div class="card-title">
          <span>Configure Inputs</span>
          <span class="tag">${escapeHtml(platform.shortName)} ${SITE.year}</span>
        </div>
        ${renderPlatformForm(platform)}
      </div>

      <div class="card">
        <div class="card-title">
          <span>Payout Breakdown</span>
          <span class="tag">Instant</span>
        </div>
        ${renderPlatformOutput(platform)}
      </div>
    </section>

    ${renderAdSlot()}

    <section class="content-section">
      <h2>${escapeHtml(platform.shortName)} ${SITE.year} Fee Formula</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Fee Component</th><th>${SITE.year} Rule / Formula</th></tr>
          </thead>
          <tbody>${formulaRowsHtml}</tbody>
        </table>
      </div>
    </section>

    <section class="content-section">
      <h2>Frequently Asked Questions</h2>
      <div class="faq-list">${faqHtml}</div>
    </section>

    <section class="content-section">
      <h2>Other Creator &amp; Marketplace Calculators</h2>
      <div class="hub-cards">${otherToolsHtml}</div>
    </section>`;

  return layout({
    title: `${platform.title} | ${SITE.name}`,
    description: platform.description,
    pageId: platform.id,
    prefix,
    canonicalUrl: pageUrl,
    jsonLdBlocks: [appSchema, faqSchema, breadcrumbSchema],
    bodyHtml,
    activeSlug: platform.slug,
  });
}

function buildHubPage(baseUrl) {
  const canonicalUrl = baseUrl ? `${baseUrl}/` : '';
  const hubFaqs = [
    {
      q: 'Which creator platform has the lowest fees in 2027?',
      a: 'For zero-fee physical resale, Vinted charges 0% to private sellers. For digital products and memberships, Whop ($0/mo + 2.7% + $0.30) is cheapest under ~$1,268/mo, while Skool Pro ($99/mo + 2.9% + $0.30) becomes very competitive as revenue scales.',
    },
    {
      q: 'Are these 2027 fee formulas up to date?',
      a: 'Yes. Each calculator reflects current fee rules including Patreon’s 10% Standard plan, Skool’s Hobby vs Pro tiers, Whop’s 2.7% + $0.30 card fee, TikTok Shop US (6%) and UK (9%) referral rates, Whatnot’s split item-vs-total order math, and Vinted’s 0% seller structure.',
    },
    {
      q: 'Does this site require an account or send data to a server?',
      a: 'No. Every calculator runs 100% locally in your browser with zero logins, zero server calls, and shareable URL parameters.',
    },
  ];

  const cardsHtml = renderPlatformCards(PLATFORMS, './');
  const blogCardsHtml = renderBlogCards(BLOG_POSTS, './');

  const faqHtml = hubFaqs
    .map(
      (f) => `
      <details class="faq-item">
        <summary>${escapeHtml(f.q)}</summary>
        <p>${escapeHtml(f.a)}</p>
      </details>`
    )
    .join('');

  const bodyHtml = `
    <section class="hero">
      <span class="hero-eyebrow">Updated for ${SITE.year} Platform Pricing</span>
      <h1>Creator &amp; Commerce Platform Fee Calculators (${SITE.year})</h1>
      <p>Instant, zero-signup profit &amp; fee calculators for TikTok Shop, Whop, Skool, Patreon, Whatnot, Vinted, Ko-fi, Gumroad, and Depop. Compare how much you actually keep side by side.</p>
      <div class="meta-pills">
        <span class="meta-pill">9 Dedicated Calculators</span>
        <span class="meta-pill">${SITE.year} Updated Fee Rules</span>
        <span class="meta-pill">100% Browser-Only</span>
      </div>
    </section>

    <section class="card" aria-label="Cross-platform fee comparison">
      <div class="card-title">
        <span>Live Platform Comparison Matrix</span>
        <span class="tag">Side-by-Side</span>
      </div>
      <div class="presets">
        <button type="button" class="preset-btn" data-hub-price="25" data-hub-vol="40">$25 × 40 sales ($1,000/mo)</button>
        <button type="button" class="preset-btn" data-hub-price="49" data-hub-vol="30">$49 × 30 sales ($1,470/mo)</button>
        <button type="button" class="preset-btn" data-hub-price="99" data-hub-vol="50">$99 × 50 sales ($4,950/mo)</button>
      </div>
      <div class="form-grid" style="margin-bottom:16px">
        <div class="field">
          <label for="hub-price">Price Per Sale / Membership</label>
          <div class="input-wrap">
            <span class="input-prefix">$</span>
            <input id="hub-price" type="number" step="1" min="0" value="49" class="has-prefix">
          </div>
        </div>
        <div class="field">
          <label for="hub-volume">Monthly Sales / Members</label>
          <input id="hub-volume" type="number" step="1" min="1" value="30">
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Platform</th>
              <th>Fee / Sale</th>
              <th>Effective %</th>
              <th>Net / Sale</th>
              <th>Monthly Net</th>
            </tr>
          </thead>
          <tbody id="hub-compare-body"></tbody>
        </table>
      </div>
    </section>

    ${renderAdSlot()}

    <section class="content-section">
      <div class="section-header">
        <h2>Choose a Dedicated Calculator</h2>
      </div>
      <div class="hub-cards">${cardsHtml}</div>
    </section>

    <section class="content-section">
      <div class="section-header">
        <h2>${SITE.year} Fee Breakdowns &amp; Guides</h2>
        <a href="./blog/" class="platform-rate">View all articles →</a>
      </div>
      <div class="hub-cards">${blogCardsHtml}</div>
    </section>

    <section class="content-section">
      <h2>Frequently Asked Questions</h2>
      <div class="faq-list">${faqHtml}</div>
    </section>`;

  const webSiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    description: SITE.tagline,
    url: canonicalUrl || '/',
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: hubFaqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return layout({
    title: `${SITE.name} (${SITE.year}) — Creator & Commerce Platform Fee Calculators`,
    description:
      'Free 2027 fee and profit calculators for TikTok Shop, Whop, Skool, Patreon, Whatnot, and Vinted. Compare net creator payouts side by side.',
    pageId: 'hub',
    prefix: './',
    canonicalUrl,
    jsonLdBlocks: [webSiteSchema, faqSchema],
    bodyHtml,
    activeSlug: '',
  });
}

function buildBlogIndexPage(baseUrl) {
  const prefix = '../';
  const canonicalUrl = baseUrl ? `${baseUrl}/blog/` : '';
  const cardsHtml = renderBlogCards(BLOG_POSTS, prefix);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE.name, item: baseUrl ? `${baseUrl}/` : '/' },
      { '@type': 'ListItem', position: 2, name: 'Blog & Fee Guides', item: canonicalUrl || '/blog/' },
    ],
  };

  const bodyHtml = `
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="../">${SITE.name}</a>
      <span>/</span>
      <span>Blog</span>
    </nav>

    <section class="hero">
      <span class="hero-eyebrow">${SITE.year} Creator &amp; Seller Playbooks</span>
      <h1>Fee Guides &amp; Profit Math Blog</h1>
      <p>Clear, data-backed comparisons of TikTok Shop, Whop, Skool, Patreon, Whatnot, and Vinted pricing rules so you keep more of every sale.</p>
    </section>

    <section class="content-section">
      <div class="hub-cards">${cardsHtml}</div>
    </section>`;

  return layout({
    title: `Creator & Marketplace Fee Blog (${SITE.year}) | ${SITE.name}`,
    description:
      'In-depth 2027 guides comparing TikTok Shop, Whop, Skool, Patreon, Whatnot, and Vinted fees, break-even math, and pricing strategies.',
    pageId: 'blog',
    prefix,
    canonicalUrl,
    jsonLdBlocks: [breadcrumbSchema],
    bodyHtml,
    activeSlug: 'blog',
  });
}

function buildBlogPostPage(post, baseUrl) {
  const prefix = '../../';
  const canonicalUrl = baseUrl ? `${baseUrl}/blog/${post.slug}/` : '';

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Organization', name: SITE.name },
    publisher: { '@type': 'Organization', name: SITE.name },
    mainEntityOfPage: canonicalUrl || `/blog/${post.slug}/`,
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE.name, item: baseUrl ? `${baseUrl}/` : '/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: baseUrl ? `${baseUrl}/blog/` : '/blog/' },
      { '@type': 'ListItem', position: 3, name: post.title, item: canonicalUrl || `/blog/${post.slug}/` },
    ],
  };

  const relatedCards = renderBlogCards(
    BLOG_POSTS.filter((b) => b.slug !== post.slug).slice(0, 3),
    prefix
  );

  const bodyHtml = `
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="../../">${SITE.name}</a>
      <span>/</span>
      <a href="../">Blog</a>
      <span>/</span>
      <span>${escapeHtml(post.category)}</span>
    </nav>

    <section class="hero">
      <span class="hero-eyebrow">${escapeHtml(post.category)} · ${escapeHtml(post.readTime)}</span>
      <h1>${escapeHtml(post.title)}</h1>
      <p>${escapeHtml(post.description)}</p>
      <div class="meta-pills">
        <span class="meta-pill">Updated ${escapeHtml(post.date)}</span>
        <span class="meta-pill">${SITE.year} Fee Rules</span>
      </div>
    </section>

    <article class="prose-card">
      ${post.contentHtml}
      <div class="actions-row" style="margin-top:24px;padding-top:18px;border-top:1px solid var(--border);">
        <a class="btn-primary" href="../../${post.relatedSlug}/">${escapeHtml(post.relatedLabel)} →</a>
        <a class="btn-secondary" href="../../">Compare All Platforms</a>
      </div>
    </article>

    ${renderAdSlot()}

    <section class="content-section">
      <h2>More ${SITE.year} Fee Guides</h2>
      <div class="hub-cards">${relatedCards}</div>
    </section>`;

  return layout({
    title: `${post.title} | ${SITE.name}`,
    description: post.description,
    pageId: 'blog-post',
    prefix,
    canonicalUrl,
    jsonLdBlocks: [articleSchema, breadcrumbSchema],
    bodyHtml,
    activeSlug: 'blog',
  });
}

function buildStaticPage(page, baseUrl) {
  const prefix = '../';
  const canonicalUrl = baseUrl ? `${baseUrl}/${page.slug}/` : '';

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE.name, item: baseUrl ? `${baseUrl}/` : '/' },
      { '@type': 'ListItem', position: 2, name: page.navLabel, item: canonicalUrl || `/${page.slug}/` },
    ],
  };

  const bodyHtml = `
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="../">${SITE.name}</a>
      <span>/</span>
      <span>${escapeHtml(page.navLabel)}</span>
    </nav>

    <section class="hero">
      <h1>${escapeHtml(page.h1)}</h1>
      <p>${escapeHtml(page.subtitle)}</p>
    </section>

    <section class="content-section" style="margin-top:10px;">
      ${page.bodyHtml}
    </section>`;

  return layout({
    title: page.title,
    description: page.description,
    pageId: page.id,
    prefix,
    canonicalUrl,
    jsonLdBlocks: [breadcrumbSchema],
    bodyHtml,
    activeSlug: page.slug,
  });
}

function build404Page() {
  const links = PLATFORMS.map((p) => `<li><a href="./${p.slug}/">${escapeHtml(p.shortName)} Fee Calculator</a></li>`).join('');
  return layout({
    title: `Page Not Found | ${SITE.name}`,
    description: 'Calculator page not found.',
    pageId: '404',
    prefix: './',
    canonicalUrl: '',
    jsonLdBlocks: [],
    bodyHtml: `
      <section class="hero">
        <h1>404 — Page Not Found</h1>
        <p>Pick one of our ${SITE.year} platform fee calculators or guides below:</p>
        <ul>${links}<li><a href="./blog/">Fee Guides &amp; Blog</a></li></ul>
      </section>`,
  });
}

function buildSitemap(baseUrl) {
  const today = new Date().toISOString().slice(0, 10);
  const rootUrl = baseUrl || 'https://creatorfeecalc.pages.dev';
  const entries = [
    { loc: `${rootUrl}/`, priority: '1.0' },
    ...PLATFORMS.map((p) => ({ loc: `${rootUrl}/${p.slug}/`, priority: '0.9' })),
    { loc: `${rootUrl}/blog/`, priority: '0.8' },
    ...BLOG_POSTS.map((b) => ({ loc: `${rootUrl}/blog/${b.slug}/`, priority: '0.8' })),
    ...STATIC_PAGES.map((pg) => ({ loc: `${rootUrl}/${pg.slug}/`, priority: '0.5' })),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (e) => `  <url>
    <loc>${escapeHtml(e.loc)}</loc>
    <lastmod>${today}</lastmod>
    <priority>${e.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
}

function buildRobots(baseUrl) {
  const rootUrl = baseUrl || 'https://creatorfeecalc.pages.dev';
  return `User-agent: *
Allow: /

Sitemap: ${rootUrl}/sitemap.xml
`;
}

function buildHeaders() {
  return `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin

/assets/*
  Cache-Control: public, max-age=3600, stale-while-revalidate=86400
`;
}

export function build() {
  const { baseUrl } = parseArgs();
  ensureCleanDir(DIST);
  copyDir(path.join(ROOT, 'src', 'assets'), path.join(DIST, 'assets'));

  const appJsPath = path.join(DIST, 'assets', 'app.js');
  const appJsSrc = fs.readFileSync(appJsPath, 'utf8').replace(
    "from './calculators.js';",
    `from './calculators.js?v=${ASSET_HASH}';`
  );
  fs.writeFileSync(appJsPath, appJsSrc, 'utf8');

  fs.writeFileSync(path.join(DIST, 'index.html'), buildHubPage(baseUrl), 'utf8');
  fs.writeFileSync(path.join(DIST, '404.html'), build404Page(), 'utf8');
  fs.writeFileSync(path.join(DIST, '.nojekyll'), '', 'utf8');
  fs.writeFileSync(path.join(DIST, '_headers'), buildHeaders(), 'utf8');
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), buildSitemap(baseUrl), 'utf8');
  fs.writeFileSync(path.join(DIST, 'robots.txt'), buildRobots(baseUrl), 'utf8');

  for (const p of PLATFORMS) {
    const dir = path.join(DIST, p.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), buildPlatformPage(p, baseUrl), 'utf8');
  }

  const blogDir = path.join(DIST, 'blog');
  fs.mkdirSync(blogDir, { recursive: true });
  fs.writeFileSync(path.join(blogDir, 'index.html'), buildBlogIndexPage(baseUrl), 'utf8');

  for (const post of BLOG_POSTS) {
    const postDir = path.join(blogDir, post.slug);
    fs.mkdirSync(postDir, { recursive: true });
    fs.writeFileSync(path.join(postDir, 'index.html'), buildBlogPostPage(post, baseUrl), 'utf8');
  }

  for (const pg of STATIC_PAGES) {
    const pgDir = path.join(DIST, pg.slug);
    fs.mkdirSync(pgDir, { recursive: true });
    fs.writeFileSync(path.join(pgDir, 'index.html'), buildStaticPage(pg, baseUrl), 'utf8');
  }

  const totalPages = 1 + PLATFORMS.length + 1 + BLOG_POSTS.length + STATIC_PAGES.length;
  console.log(`Built ${totalPages} pages into ${DIST}${baseUrl ? ` (base: ${baseUrl})` : ''}`);
}

build();
