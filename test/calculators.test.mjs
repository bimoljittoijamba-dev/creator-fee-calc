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
  comparePlatforms,
} from '../src/assets/calculators.js';
import { PLATFORMS } from '../src/platforms.js';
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
});

test('comparePlatforms returns all 10 rows sorted by monthlyNet desc', () => {
  const rows = comparePlatforms(49, 30);
  assert.equal(rows.length, 10);
  for (let i = 1; i < rows.length; i++) {
    assert.ok(rows[i - 1].monthlyNet >= rows[i].monthlyNet);
  }
});

test('Built dist/ output contains all SEO pages, JSON-LD, sitemap, and .nojekyll', () => {
  const distDir = path.join(ROOT, 'dist');
  assert.ok(fs.existsSync(path.join(distDir, 'index.html')));
  assert.ok(fs.existsSync(path.join(distDir, '.nojekyll')));
  assert.ok(fs.existsSync(path.join(distDir, '_headers')));
  assert.ok(fs.existsSync(path.join(distDir, 'sitemap.xml')));
  assert.ok(fs.existsSync(path.join(distDir, 'robots.txt')));

  const appJs = fs.readFileSync(path.join(distDir, 'assets', 'app.js'), 'utf8');
  assert.match(appJs, /from '\.\/calculators\.js\?v=[a-f0-9]{8}';/);

  const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
  for (const p of PLATFORMS) {
    const htmlPath = path.join(distDir, p.slug, 'index.html');
    assert.ok(fs.existsSync(htmlPath), `Missing ${htmlPath}`);
    const html = fs.readFileSync(htmlPath, 'utf8');
    assert.match(html, /application\/ld\+json/);
    assert.match(html, /SoftwareApplication/);
    assert.match(html, /FAQPage/);
    assert.match(html, /container-1a50ad574c17d451d5e1de60aab313bd/);
    assert.ok(sitemap.includes(`/${p.slug}/`), `Sitemap missing ${p.slug}`);
  }

  const hubHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  assert.match(hubHtml, /container-1a50ad574c17d451d5e1de60aab313bd/);

  assert.ok(fs.existsSync(path.join(distDir, 'blog', 'index.html')));
  assert.ok(sitemap.includes('/blog/'));
  for (const b of BLOG_POSTS) {
    const postPath = path.join(distDir, 'blog', b.slug, 'index.html');
    assert.ok(fs.existsSync(postPath), `Missing blog post ${postPath}`);
    const html = fs.readFileSync(postPath, 'utf8');
    assert.match(html, /"@type":"Article"/);
    assert.match(html, /container-1a50ad574c17d451d5e1de60aab313bd/);
    assert.ok(sitemap.includes(`/blog/${b.slug}/`), `Sitemap missing blog ${b.slug}`);
  }

  for (const pg of STATIC_PAGES) {
    const pgPath = path.join(distDir, pg.slug, 'index.html');
    assert.ok(fs.existsSync(pgPath), `Missing static page ${pgPath}`);
    const pgHtml = fs.readFileSync(pgPath, 'utf8');
    assert.ok(!pgHtml.includes('container-1a50ad574c17d451d5e1de60aab313bd'), `Legal/static page ${pg.slug} should stay ad-free`);
    assert.ok(sitemap.includes(`/${pg.slug}/`), `Sitemap missing ${pg.slug}`);
  }
});
