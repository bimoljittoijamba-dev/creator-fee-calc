import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  calculateTikTokShop,
  calculateWhop,
  calculateSkool,
  calculatePatreon,
  calculateWhatnot,
  calculateVinted,
  calculateKofi,
  calculateGumroad,
  calculateDepop,
  calculateStripe,
  calculatePayPal,
  calculateEtsy,
  calculateEbay,
  comparePlatforms,
} from '../src/assets/calculators.js';
import { PLATFORMS, SITE } from '../src/platforms.js';
import { BLOG_POSTS } from '../src/blog.js';
import { STATIC_PAGES } from '../src/pages.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('TikTok Shop US forward & reverse pricing match', () => {
  const forward = calculateTikTokShop({
    region: 'us',
    mode: 'forward',
    salePrice: 50,
    referralRatePct: 6,
    affiliateRatePct: 14,
    cogs: 10,
    sellerShipping: 5,
    adSpend: 0,
  });
  assert.equal(forward.platformFee, 3);
  assert.equal(forward.affiliateFee, 7);
  assert.equal(forward.netProfit, 25);

  const reverse = calculateTikTokShop({
    region: 'us',
    mode: 'reverse',
    targetProfit: 25,
    referralRatePct: 6,
    affiliateRatePct: 14,
    cogs: 10,
    sellerShipping: 5,
  });
  assert.equal(reverse.salePrice, 50);
  assert.equal(reverse.netProfit, 25);
});

test('Whop domestic card, ACH cap, and payout fees', () => {
  const card = calculateWhop({
    price: 100,
    monthlySales: 10,
    paymentMethod: 'card',
    payoutType: 'standard_ach',
    payoutsPerMonth: 2,
  });
  assert.equal(card.perSaleFee, 3); // 2.70 + 0.30
  assert.equal(card.processingMonthly, 30);
  assert.equal(card.payoutFeeMonthly, 5);
  assert.equal(card.netMonthly, 965);

  const ach = calculateWhop({
    price: 1000,
    monthlySales: 1,
    paymentMethod: 'ach',
    payoutType: 'none',
  });
  assert.equal(ach.perSaleFee, 5); // 1.5% capped at $5
});

test('Skool Hobby vs Pro break-even flips above $1,268/mo', () => {
  const low = calculateSkool({ memberPrice: 49, activeMembers: 10, plan: 'auto' }); // $490/mo
  assert.equal(low.recommendedPlan, 'hobby');

  const high = calculateSkool({ memberPrice: 49, activeMembers: 30, plan: 'auto' }); // $1,470/mo
  assert.equal(high.recommendedPlan, 'pro');
  assert.ok(high.proMonthlySavings > 0);

  const bigTicket = calculateSkool({ memberPrice: 950, activeMembers: 5, plan: 'pro' });
  assert.equal(bigTicket.proRatePct, 3.9);
});

test('Patreon Standard 10% and iOS 30% fees', () => {
  const web = calculatePatreon({ pledgePrice: 10, patrons: 10, planRatePct: 10, paymentMethod: 'us_card' });
  assert.equal(web.platformFee, 1);
  assert.equal(web.processingFee, 0.59);
  assert.equal(web.netPerPledge, 8.41);

  const ios = calculatePatreon({ pledgePrice: 10, patrons: 1, planRatePct: 10, paymentMethod: 'ios_iap' });
  assert.equal(ios.processingFee, 3);
  assert.equal(ios.netPerPledge, 6);
});

test('Whatnot split commission (item only) + processing (order total) + $1,500 cap', () => {
  const std = calculateWhatnot({
    itemPrice: 100,
    buyerShipping: 10,
    salesTax: 10,
    commissionPct: 8,
    cap1500: true,
    cogs: 40,
  });
  assert.equal(std.commissionFee, 8);
  assert.equal(std.totalOrderValue, 120);
  assert.equal(std.processingFee, 3.78); // 120 * 0.029 + 0.30
  assert.equal(std.payoutBeforeCogs, 88.22);
  assert.equal(std.netProfit, 48.22);

  const capped = calculateWhatnot({
    itemPrice: 2000,
    buyerShipping: 0,
    salesTax: 0,
    commissionPct: 8,
    cap1500: true,
  });
  assert.equal(capped.commissionFee, 120); // 8% of 1500 only
});

test('Vinted 0% seller fee and buyer checkout total', () => {
  const res = calculateVinted({
    listingPrice: 40,
    region: 'uk',
    buyerShipping: 3.3,
    bumpCost: 2,
    cogs: 10,
  });
  assert.equal(res.currency, '£');
  assert.equal(res.sellerCommission, 0);
  assert.equal(res.sellerPayout, 38);
  assert.equal(res.sellerNetProfit, 28);
  assert.equal(res.buyerProtectionFee, 2.7);
  assert.equal(res.buyerTotalCheckout, 46);
});

test('Ko-fi 0% tips, 5% shop, and $12 Gold break-even', () => {
  const tips = calculateKofi({ amount: 10, monthlyCount: 10, saleType: 'tips', plan: 'free' });
  assert.equal(tips.kofiMonthly, 0);
  assert.equal(tips.procMonthly, 5.9);
  assert.equal(tips.netMonthly, 94.1);

  const gold = calculateKofi({ amount: 25, monthlyCount: 20, saleType: 'shop', plan: 'gold' }); // $500/mo
  assert.equal(gold.recommendedPlan, 'gold');
  assert.equal(gold.kofiMonthly, 0);
  assert.equal(gold.goldSub, 12);
  assert.equal(gold.goldMonthlySavings, 13); // $25 saved - $12 sub
});

test('Gumroad Direct 10%+$0.50 + processing vs Discover 30% flat', () => {
  const direct = calculateGumroad({ price: 100, monthlySales: 1, channel: 'direct' });
  assert.equal(direct.gumroadFeePerSale, 10.5);
  assert.equal(direct.procFeePerSale, 3.2);
  assert.equal(direct.netPerSale, 86.3);

  const discover = calculateGumroad({ price: 100, monthlySales: 1, channel: 'discover' });
  assert.equal(discover.gumroadFeePerSale, 30);
  assert.equal(discover.procFeePerSale, 0);
  assert.equal(discover.netPerSale, 70);
});

test('Depop US 0% selling + 3.3%+$0.45 processing and 12% Boosted', () => {
  const unboosted = calculateDepop({ itemPrice: 100, region: 'us', buyerShipping: 0, salesTax: 0, boosted: false, cogs: 40 });
  assert.equal(unboosted.sellingFee, 0);
  assert.equal(unboosted.processingFee, 3.75);
  assert.equal(unboosted.netProfit, 56.25);

  const boosted = calculateDepop({ itemPrice: 100, region: 'us', buyerShipping: 0, salesTax: 0, boosted: true, cogs: 40 });
  assert.equal(boosted.boostedFee, 12);
  assert.equal(boosted.netProfit, 44.25);

  const au = calculateDepop({ itemPrice: 100, region: 'au', buyerShipping: 0, salesTax: 0, boosted: false, cogs: 40 });
  assert.equal(au.currency, 'A$');
  assert.equal(au.sellingFee, 0);
  assert.equal(au.processingFee, 2.9);
  assert.equal(au.netProfit, 57.1);
});

test('Stripe card, ACH cap and international/FX surcharges', () => {
  const card = calculateStripe({ amount: 100, monthlySales: 10, paymentMethod: 'card' });
  assert.equal(card.perSaleFee, 3.2); // 2.90 + 0.30
  assert.equal(card.netMonthly, 968);

  const ach = calculateStripe({ amount: 1000, monthlySales: 1, paymentMethod: 'ach' });
  assert.equal(ach.perSaleFee, 5); // 0.8% of $1,000 capped at $5

  const intl = calculateStripe({
    amount: 100,
    monthlySales: 1,
    paymentMethod: 'card',
    international: true,
    currencyConvert: true,
  });
  assert.equal(intl.perSaleFee, 5.7); // 3.20 + 1.50 + 1.00
});

test('PayPal card, PayPal/Venmo and Pay Later rates', () => {
  const card = calculatePayPal({ amount: 100, monthlySales: 10, paymentMethod: 'card' });
  assert.equal(card.perSaleFee, 3.18); // 2.89% + $0.29
  assert.equal(card.netMonthly, 968.2);

  const venmo = calculatePayPal({ amount: 100, monthlySales: 1, paymentMethod: 'paypal' });
  assert.equal(venmo.perSaleFee, 3.98); // 3.49% + $0.49

  const later = calculatePayPal({ amount: 100, monthlySales: 1, paymentMethod: 'paylater' });
  assert.equal(later.perSaleFee, 5.48); // 4.99% + $0.49
});

test('Etsy transaction, processing, Offsite Ads cap and listing/FX fees', () => {
  const plain = calculateEtsy({ itemPrice: 100, monthlySales: 10, offsiteAds: 'none' });
  assert.equal(plain.transactionFee, 6.5); // 6.5% of item price
  assert.equal(plain.processingFee, 3.25); // 3% + $0.25
  assert.equal(plain.perSaleFee, 9.75);
  assert.equal(plain.netMonthly, 902.5);

  const shipped = calculateEtsy({
    itemPrice: 100,
    buyerShipping: 10,
    salesTax: 8,
    monthlySales: 1,
    offsiteAds: 'none',
  });
  assert.equal(shipped.transactionFee, 7.15); // 6.5% of item + shipping, tax excluded
  assert.equal(shipped.processingFee, 3.79); // 3% of $118 + $0.25

  const ads = calculateEtsy({
    itemPrice: 2000,
    monthlySales: 1,
    offsiteAds: 'standard',
  });
  assert.equal(ads.offsiteFee, 100); // capped at $100 per order

  const extras = calculateEtsy({
    itemPrice: 100,
    monthlySales: 1,
    offsiteAds: 'none',
    includeListingFee: true,
    currencyConvert: true,
  });
  assert.equal(extras.listingFee, 0.2);
  assert.equal(extras.fxFee, 2.5); // Etsy charges 2.5% for currency conversion
});

test('eBay final value tiers, per-order fee, international and ad rates', () => {
  const most = calculateEbay({ itemPrice: 100, monthlySales: 10, category: 'most' });
  assert.equal(most.finalValueFee, 13.6);
  assert.equal(most.perOrderFee, 0.4);
  assert.equal(most.perSaleFee, 14);
  assert.equal(most.netMonthly, 860);

  const small = calculateEbay({ itemPrice: 8, monthlySales: 1, category: 'most' });
  assert.equal(small.perOrderFee, 0.3);

  const sneaker = calculateEbay({ itemPrice: 199, category: 'sneakers' });
  assert.equal(sneaker.finalValueFee, 15.92); // 8% flat at $150+
  assert.equal(sneaker.perOrderFee, 0);

  const highTicket = calculateEbay({ itemPrice: 8000, category: 'most' });
  assert.equal(highTicket.finalValueFee, 7500 * 0.136 + 500 * 0.0235);

  const extras = calculateEbay({
    itemPrice: 100,
    category: 'most',
    international: true,
    adRatePct: 5,
    currencyConvert: true,
    includeInsertion: true,
  });
  assert.equal(extras.intlFee, 1.65);
  assert.equal(extras.adFee, 5);
  assert.equal(extras.fxFee, 3);
  assert.equal(extras.insertionFee, 0.35);
});

test('comparePlatforms returns 11 item-price-only rows sorted by monthlyNet desc', () => {
  const rows = comparePlatforms(49, 30);
  assert.equal(rows.length, 11);
  for (let i = 1; i < rows.length; i++) {
    assert.ok(rows[i - 1].monthlyNet >= rows[i].monthlyNet);
  }
  const depop = rows.find((r) => r.name.startsWith('Depop'));
  // $49 item only: 3.3% of $49 + $0.45 = $2.07, not $2.23 with $5 shipping.
  assert.equal(depop.feePerSale, 2.07);
  assert.equal(depop.itemOnly, true);
  const etsy = rows.find((r) => r.name === 'Etsy (No Offsite Ads)');
  const ebay = rows.find((r) => r.name === 'eBay Most Categories');
  assert.ok(etsy && ebay);
  assert.equal(etsy.itemOnly, true);
  assert.equal(ebay.itemOnly, true);
  assert.ok(rows.filter((r) => r.itemOnly).length >= 5);
});

test('Built dist/ output contains all SEO pages, JSON-LD, sitemap, and .nojekyll', () => {
  const distDir = path.join(ROOT, 'dist');
  assert.ok(fs.existsSync(path.join(distDir, 'index.html')));
  assert.ok(fs.existsSync(path.join(distDir, '.nojekyll')));
  assert.ok(fs.existsSync(path.join(distDir, '_headers')));
  assert.ok(fs.existsSync(path.join(distDir, 'sitemap.xml')));
  assert.ok(fs.existsSync(path.join(distDir, 'robots.txt')));
  assert.ok(fs.existsSync(path.join(distDir, 'sitemap.txt')));
  assert.ok(fs.existsSync(path.join(distDir, 'favicon.ico')));

  const appJs = fs.readFileSync(path.join(distDir, 'assets', 'app.js'), 'utf8');
  assert.match(appJs, /from '\.\/calculators\.js\?v=[a-f0-9]{8}';/);

  const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
  for (const p of PLATFORMS) {
    const htmlPath = path.join(distDir, p.slug, 'index.html');
    assert.ok(fs.existsSync(htmlPath), `Missing ${htmlPath}`);
    const html = fs.readFileSync(htmlPath, 'utf8');
    assert.match(html, /application\/ld\+json/);
    assert.match(html, /WebApplication/);
    assert.match(html, /FAQPage/);
    assert.match(html, /container-1a50ad574c17d451d5e1de60aab313bd/);
    assert.ok(
      html.includes('href="../support/#sponsor"'),
      `Missing sponsor fallback link for ${p.slug}`
    );
    assert.ok(
      html.includes(`<link rel="canonical" href="${SITE.url}/${p.slug}/">`),
      `Bad canonical for ${p.slug}`
    );
    assert.ok(sitemap.includes(`/${p.slug}/`), `Sitemap missing ${p.slug}`);
  }

  const hubHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  assert.match(hubHtml, /container-1a50ad574c17d451d5e1de60aab313bd/);
  assert.ok(hubHtml.includes(`<link rel="canonical" href="${SITE.url}/">`));

  assert.ok(fs.existsSync(path.join(distDir, 'blog', 'index.html')));
  assert.ok(sitemap.includes('/blog/'));
  for (const b of BLOG_POSTS) {
    const postPath = path.join(distDir, 'blog', b.slug, 'index.html');
    assert.ok(fs.existsSync(postPath), `Missing blog post ${postPath}`);
    const html = fs.readFileSync(postPath, 'utf8');
    assert.match(html, /"@type":"Article"/);
    assert.match(html, /container-1a50ad574c17d451d5e1de60aab313bd/);
    assert.ok(
      html.includes(`<link rel="canonical" href="${SITE.url}/blog/${b.slug}/">`),
      `Bad canonical for blog ${b.slug}`
    );
    assert.ok(sitemap.includes(`/blog/${b.slug}/`), `Sitemap missing blog ${b.slug}`);
  }

  for (const pg of STATIC_PAGES) {
    const pgPath = path.join(distDir, pg.slug, 'index.html');
    assert.ok(fs.existsSync(pgPath), `Missing static page ${pgPath}`);
    const pgHtml = fs.readFileSync(pgPath, 'utf8');
    assert.equal(
      (pgHtml.match(/data-ad-slot/g) || []).length,
      0,
      `Static page ${pg.slug} should have no ad slot`
    );
    assert.ok(
      pgHtml.includes(`<link rel="canonical" href="${SITE.url}/${pg.slug}/">`),
      `Bad canonical for ${pg.slug}`
    );
    assert.ok(sitemap.includes(`/${pg.slug}/`), `Sitemap missing ${pg.slug}`);
  }

  const supportHtml = fs.readFileSync(path.join(distDir, 'support', 'index.html'), 'utf8');
  assert.ok(supportHtml.includes('Sponsor a calculator'));
  assert.ok(supportHtml.includes('../contact/#sponsor'));
  assert.ok(supportHtml.includes('No gambling, crypto, VPN or adult-category sponsors'));
  assert.ok(supportHtml.includes('href="https://paypal.me/creatorfeecalc"'));

  const contactHtml = fs.readFileSync(path.join(distDir, 'contact', 'index.html'), 'utf8');
  assert.ok(contactHtml.includes('id="sponsor"'));
  assert.ok(contactHtml.includes('value="Sponsorship Inquiry"'));
  assert.ok(contactHtml.includes('mailto:hello@creatorfeecalc.pages.dev'));

  const privacyHtml = fs.readFileSync(path.join(distDir, 'privacy-policy', 'index.html'), 'utf8');
  assert.ok(privacyHtml.includes(SITE.gaMeasurementId));
  assert.ok(privacyHtml.includes('Optional Google Analytics'));
  assert.ok(privacyHtml.includes('Opt out'));
  assert.ok(privacyHtml.includes('cfc-ga-consent'));

  const hub = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  assert.ok(hub.includes('Support the site'));
  assert.ok(hub.includes('>Support</a>'));
  assert.ok(hub.includes('viewport-fit=cover'));
  assert.ok(hub.includes('Skip to content'));
  assert.ok(hub.includes('Compare what you keep'));
  assert.ok(hub.includes('aria-pressed="false"'));
  assert.ok(hub.includes('Best net payout'));
  assert.ok(hub.includes('item only'));
  assert.ok(hub.includes('id="hub-compare-body"'));
  assert.ok(hub.includes('og:image:width" content="1200"'));
  assert.ok(fs.existsSync(path.join(distDir, 'assets', 'og-image.png')));
  assert.ok(hub.includes('id="consent-banner"'));
  assert.ok(hub.includes(`data-ga-id="${SITE.gaMeasurementId}"`));
  assert.ok(/id="consent-banner"[^>]*hidden/.test(hub));
  assert.ok(hub.includes('id="analytics-settings"'));
  assert.ok(!hub.includes('Live Platform Comparison Matrix'));
  assert.ok(!hub.includes('Side-by-Side'));
  assert.ok(!/(©|&copy;)\s*2027/.test(hub));
  assert.ok(!hub.toLowerCase().includes('zero tracking'));

  const appJsText = fs.readFileSync(path.join(distDir, 'assets', 'app.js'), 'utf8');
  assert.ok(appJsText.includes('readHashParams'));
  assert.ok(appJsText.includes('mailto:bimoljittoijamba@gmail.com'));
  assert.ok(!appJsText.includes('mailto:hello@creatorfeecalc.pages.dev'));
  assert.ok(!appJsText.includes('window.location.search'));
  assert.ok(appJsText.includes('cfc-ga-consent'));
  assert.ok(appJsText.includes('googletagmanager.com/gtag/js'));
  assert.ok(appJsText.includes('analytics_storage'));
  assert.ok(appJsText.includes("if (savedChoice === 'declined') disableAnalytics(id);"));
  assert.ok(appJsText.includes('else loadAnalytics(id);'));
});
