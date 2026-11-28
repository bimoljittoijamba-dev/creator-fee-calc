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
} from './calculators.js';

const MONEY = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function fmt(value, symbol = '$') {
  const abs = MONEY.format(Math.abs(value));
  return value < 0 ? `-${symbol}${abs}` : `${symbol}${abs}`;
}

function pct(value) {
  return `${Number(value).toFixed(1)}%`;
}

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function setBar(segments) {
  const total = segments.reduce((acc, s) => acc + Math.max(0, s.value), 0);
  for (const s of segments) {
    const el = document.getElementById(s.id);
    if (!el) continue;
    const width = total > 0 ? (Math.max(0, s.value) / total) * 100 : 0;
    el.style.width = `${width.toFixed(2)}%`;
  }
}

function initTheme() {
  const btn = document.getElementById('theme-toggle');
  const root = document.documentElement;
  const saved = localStorage.getItem('cfc-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = saved || (prefersDark ? 'dark' : 'light');
  root.setAttribute('data-theme', initial);
  if (btn) {
    btn.textContent = initial === 'dark' ? 'Light mode' : 'Dark mode';
    btn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('cfc-theme', next);
      btn.textContent = next === 'dark' ? 'Light mode' : 'Dark mode';
    });
  }
}

function readParamsIntoForm(form) {
  const params = new URLSearchParams(window.location.search);
  for (const el of form.elements) {
    if (!el.name || !params.has(el.name)) continue;
    const val = params.get(el.name);
    if (el.type === 'checkbox') {
      el.checked = val === '1' || val === 'true';
    } else {
      el.value = val;
    }
  }
}

function getFormValues(form) {
  const out = {};
  for (const el of form.elements) {
    if (!el.name) continue;
    if (el.type === 'checkbox') {
      out[el.name] = el.checked;
    } else if (el.type === 'number') {
      out[el.name] = el.value === '' ? 0 : Number(el.value);
    } else {
      out[el.name] = el.value;
    }
  }
  return out;
}

function applyValuesToForm(form, values) {
  for (const [key, val] of Object.entries(values)) {
    const el = form.elements.namedItem(key);
    if (!el) continue;
    if (el.type === 'checkbox') {
      el.checked = Boolean(val);
    } else {
      el.value = String(val);
    }
  }
}

function bindActions(form, getSummaryText) {
  const copyBtn = document.getElementById('copy-summary-btn');
  const shareBtn = document.getElementById('copy-link-btn');
  const resetBtn = document.getElementById('reset-btn');

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(getSummaryText());
        const prev = copyBtn.textContent;
        copyBtn.textContent = 'Copied!';
        setTimeout(() => (copyBtn.textContent = prev), 1500);
      } catch {
        copyBtn.textContent = 'Copy failed';
      }
    });
  }

  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const params = new URLSearchParams();
      for (const el of form.elements) {
        if (!el.name) continue;
        params.set(el.name, el.type === 'checkbox' ? (el.checked ? '1' : '0') : el.value);
      }
      const url = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
      window.history.replaceState({}, '', url);
      try {
        await navigator.clipboard.writeText(url);
        const prev = shareBtn.textContent;
        shareBtn.textContent = 'Link Copied!';
        setTimeout(() => (shareBtn.textContent = prev), 1500);
      } catch {
        shareBtn.textContent = 'URL Updated';
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      window.history.replaceState({}, '', window.location.pathname);
      form.dispatchEvent(new Event('input', { bubbles: true }));
    });
  }
}

function initPresets(form, onApply) {
  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const values = JSON.parse(btn.getAttribute('data-preset'));
      applyValuesToForm(form, values);
      if (onApply) onApply(values);
      form.dispatchEvent(new Event('input', { bubbles: true }));
    });
  });
}

function initHub() {
  const priceEl = document.getElementById('hub-price');
  const volEl = document.getElementById('hub-volume');
  const tbody = document.getElementById('hub-compare-body');
  if (!priceEl || !volEl || !tbody) return;

  const render = () => {
    const price = Number(priceEl.value) || 0;
    const vol = Math.max(1, Math.round(Number(volEl.value) || 1));
    const rows = comparePlatforms(price, vol);
    tbody.innerHTML = rows
      .map(
        (r) => `
      <tr>
        <td><a href="${r.slug}"><strong>${r.name}</strong></a><br><small style="color:var(--text-soft)">${r.ruleSummary}</small></td>
        <td class="tabular">${fmt(r.feePerSale)}</td>
        <td class="tabular">${pct(r.effectiveFeePct)}</td>
        <td class="tabular"><strong>${fmt(r.netPerSale)}</strong></td>
        <td class="tabular"><strong style="color:var(--green)">${fmt(r.monthlyNet)}</strong></td>
      </tr>`
      )
      .join('');
  };

  priceEl.addEventListener('input', render);
  volEl.addEventListener('input', render);
  document.querySelectorAll('[data-hub-price]').forEach((btn) => {
    btn.addEventListener('click', () => {
      priceEl.value = btn.getAttribute('data-hub-price');
      volEl.value = btn.getAttribute('data-hub-vol');
      render();
    });
  });
  render();
}

function initTikTokShop(form) {
  let mode = 'forward';
  const modeButtons = document.querySelectorAll('[data-mode]');
  const forwardGroup = document.getElementById('tt-forward-wrap');
  const reverseGroup = document.getElementById('tt-reverse-wrap');
  const regionSelect = form.elements.namedItem('region');
  const rateInput = form.elements.namedItem('referralRatePct');

  const syncModeUI = () => {
    modeButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
    if (forwardGroup) forwardGroup.hidden = mode !== 'forward';
    if (reverseGroup) reverseGroup.hidden = mode !== 'reverse';
  };

  modeButtons.forEach((b) => {
    b.addEventListener('click', () => {
      mode = b.dataset.mode;
      syncModeUI();
      render();
    });
  });

  regionSelect?.addEventListener('change', () => {
    rateInput.value = regionSelect.value === 'uk' ? '9' : '6';
    document.querySelectorAll('[data-curr]').forEach((el) => {
      el.textContent = regionSelect.value === 'uk' ? '£' : '$';
    });
  });

  let last = null;
  const render = () => {
    const vals = getFormValues(form);
    vals.mode = mode;
    last = calculateTikTokShop(vals);
    const c = last.currency;
    document.querySelectorAll('[data-curr]').forEach((el) => (el.textContent = c));

    const kpiEl = document.getElementById('kpi-main');
    if (mode === 'reverse') {
      setText('kpi-label', 'Required Listing Price');
      setText('kpi-main', fmt(last.salePrice, c));
      kpiEl?.classList.remove('negative');
      setText('kpi-sub', `Nets ${fmt(last.netProfit, c)} (${pct(last.marginPct)} margin) after ${pct(last.effectiveFeePct)} fees`);
    } else {
      setText('kpi-label', 'Net Profit Per Order');
      setText('kpi-main', fmt(last.netProfit, c));
      kpiEl?.classList.toggle('negative', last.netProfit < 0);
      setText('kpi-sub', `${pct(last.marginPct)} profit margin · ${pct(last.effectiveFeePct)} total platform + affiliate fees`);
    }

    setText('out-sale-price', fmt(last.salePrice, c));
    setText('out-platform-fee', `-${fmt(last.platformFee, c)}`);
    setText('out-affiliate-fee', `-${fmt(last.affiliateFee, c)}`);
    setText('out-fixed-costs', `-${fmt(last.fixedCosts, c)}`);
    setText('out-net-profit', fmt(last.netProfit, c));

    setBar([
      { id: 'bar-net', value: last.netProfit },
      { id: 'bar-platform', value: last.platformFee },
      { id: 'bar-processing', value: last.affiliateFee },
      { id: 'bar-extra', value: last.fixedCosts },
    ]);
  };

  initPresets(form, (v) => {
    if (v.region) {
      document.querySelectorAll('[data-curr]').forEach((el) => (el.textContent = v.region === 'uk' ? '£' : '$'));
    }
  });
  form.addEventListener('input', render);
  bindActions(form, () =>
    `TikTok Shop (${last.currency}): Price ${fmt(last.salePrice, last.currency)} | Referral -${fmt(last.platformFee, last.currency)} | Affiliate -${fmt(last.affiliateFee, last.currency)} | Costs -${fmt(last.fixedCosts, last.currency)} | Net Profit ${fmt(last.netProfit, last.currency)} (${pct(last.marginPct)})`
  );
  syncModeUI();
  render();
}

function initWhop(form) {
  let last = null;
  const render = () => {
    last = calculateWhop(getFormValues(form));
    const kpiEl = document.getElementById('kpi-main');
    setText('kpi-main', fmt(last.netMonthly));
    kpiEl?.classList.toggle('negative', last.netMonthly < 0);
    setText(
      'kpi-sub',
      `${fmt(last.netPerSale)} net per sale · ${pct(last.effectiveFeePct)} total effective fee`
    );

    setText('out-gross', fmt(last.grossMonthly));
    setText('out-per-sale-fee', `-${fmt(last.perSaleFee)}`);
    setText('out-processing-monthly', `-${fmt(last.processingMonthly)}`);
    setText('out-payout-monthly', `-${fmt(last.payoutFeeMonthly)}`);
    setText('out-net-monthly', fmt(last.netMonthly));

    setBar([
      { id: 'bar-net', value: last.netMonthly },
      { id: 'bar-platform', value: last.processingMonthly },
      { id: 'bar-processing', value: last.payoutFeeMonthly },
    ]);
  };

  initPresets(form);
  form.addEventListener('input', render);
  bindActions(form, () =>
    `Whop Monthly Summary: Gross ${fmt(last.grossMonthly)} | Processing -${fmt(last.processingMonthly)} | Payout Fees -${fmt(last.payoutFeeMonthly)} | Net Take-Home ${fmt(last.netMonthly)} (${pct(last.effectiveFeePct)} total fees)`
  );
  render();
}

function initSkool(form) {
  let last = null;
  const render = () => {
    last = calculateSkool(getFormValues(form));
    const kpiEl = document.getElementById('kpi-main');
    setText('kpi-label', `Net Monthly Payout (${last.activePlan === 'pro' ? 'Pro Plan' : 'Hobby Plan'})`);
    setText('kpi-main', fmt(last.activeNet));
    kpiEl?.classList.toggle('negative', last.activeNet < 0);
    setText(
      'kpi-sub',
      `${pct(last.effectiveFeePct)} effective total cost · Pro tx rate: ${last.proRatePct}% + $0.30`
    );

    setText('out-gross', fmt(last.grossMonthly));
    setText('out-sub', `-${fmt(last.activeSub)}`);
    setText('out-tx', `-${fmt(last.activeTxMonthly)}`);
    setText('out-hobby-net', fmt(last.hobbyNet));
    setText('out-pro-net', fmt(last.proNet));

    const callout = document.getElementById('skool-callout');
    if (callout) {
      if (last.proMonthlySavings > 0) {
        callout.className = 'callout good';
        callout.textContent = `Recommendation: Skool Pro saves you ${fmt(last.proMonthlySavings)}/month compared to Hobby at this revenue level (break-even is ${fmt(last.breakEvenRevenue)}/mo).`;
      } else {
        callout.className = 'callout';
        callout.textContent = `Recommendation: Skool Hobby saves you ${fmt(Math.abs(last.proMonthlySavings))}/month right now. Switch to Pro once you pass ${fmt(last.breakEvenRevenue)}/mo.`;
      }
    }

    setBar([
      { id: 'bar-net', value: last.activeNet },
      { id: 'bar-platform', value: last.activeSub },
      { id: 'bar-processing', value: last.activeTxMonthly },
    ]);
  };

  initPresets(form);
  form.addEventListener('input', render);
  bindActions(form, () =>
    `Skool Summary: Gross ${fmt(last.grossMonthly)} | Hobby Net ${fmt(last.hobbyNet)} | Pro Net ${fmt(last.proNet)} | Recommended: ${last.recommendedPlan.toUpperCase()}`
  );
  render();
}

function initPatreon(form) {
  let last = null;
  const render = () => {
    last = calculatePatreon(getFormValues(form));
    const kpiEl = document.getElementById('kpi-main');
    setText('kpi-main', fmt(last.netMonthly));
    kpiEl?.classList.toggle('negative', last.netMonthly < 0);
    setText(
      'kpi-sub',
      `${fmt(last.netPerPledge)} net per pledge · ${pct(last.effectiveFeePct)} total fees`
    );

    setText('out-gross', fmt(last.grossMonthly));
    setText('out-platform', `-${fmt(last.platformMonthly)}`);
    setText('out-processing', `-${fmt(last.processingMonthly)}`);
    setText('out-fx', `-${fmt(last.fxMonthly)}`);
    setText('out-net', fmt(last.netMonthly));

    const callout = document.getElementById('patreon-callout');
    if (callout) {
      const method = form.elements.namedItem('paymentMethod')?.value;
      if (method === 'ios_iap') {
        callout.className = 'callout warn';
        callout.textContent = 'Apple iOS In-App Purchase deducts 30% on top of Patreon’s platform fee. Web signups keep your processing cost down to 2.9% + $0.30.';
      } else {
        callout.className = 'callout';
        callout.textContent = `Tip: Each ${fmt(last.pledgePrice)} pledge clears ${fmt(last.netPerPledge)} after ${fmt(last.totalFeesPerPledge)} in fees.`;
      }
    }

    setBar([
      { id: 'bar-net', value: last.netMonthly },
      { id: 'bar-platform', value: last.platformMonthly },
      { id: 'bar-processing', value: last.processingMonthly },
      { id: 'bar-extra', value: last.fxMonthly },
    ]);
  };

  initPresets(form);
  form.addEventListener('input', render);
  bindActions(form, () =>
    `Patreon Summary: Gross ${fmt(last.grossMonthly)} | Platform -${fmt(last.platformMonthly)} | Processing -${fmt(last.processingMonthly)} | FX -${fmt(last.fxMonthly)} | Net ${fmt(last.netMonthly)}`
  );
  render();
}

function initWhatnot(form) {
  let last = null;
  const render = () => {
    last = calculateWhatnot(getFormValues(form));
    const kpiEl = document.getElementById('kpi-main');
    setText('kpi-main', fmt(last.netProfit));
    kpiEl?.classList.toggle('negative', last.netProfit < 0);
    setText(
      'kpi-sub',
      `Payout before COGS: ${fmt(last.payoutBeforeCogs)} · ${pct(last.effectiveFeePct)} effective fees on item price`
    );

    setText('out-item-price', fmt(last.itemPrice));
    setText('out-order-total', fmt(last.totalOrderValue));
    setText('out-commission', `-${fmt(last.commissionFee)}`);
    setText('out-processing', `-${fmt(last.processingFee)}`);
    setText('out-payout', fmt(last.payoutBeforeCogs));
    setText('out-net', fmt(last.netProfit));

    const vals = getFormValues(form);
    setBar([
      { id: 'bar-net', value: last.netProfit },
      { id: 'bar-platform', value: last.commissionFee },
      { id: 'bar-processing', value: last.processingFee },
      { id: 'bar-extra', value: vals.cogs + vals.sellerExtraCost },
    ]);
  };

  initPresets(form);
  form.addEventListener('input', render);
  bindActions(form, () =>
    `Whatnot Sale: Item ${fmt(last.itemPrice)} (Order total ${fmt(last.totalOrderValue)}) | Commission -${fmt(last.commissionFee)} | Processing -${fmt(last.processingFee)} | Payout ${fmt(last.payoutBeforeCogs)} | Net Profit ${fmt(last.netProfit)}`
  );
  render();
}

function initVinted(form) {
  let last = null;
  const render = () => {
    last = calculateVinted(getFormValues(form));
    const c = last.currency;
    document.querySelectorAll('[data-curr]').forEach((el) => (el.textContent = c));

    const kpiEl = document.getElementById('kpi-main');
    setText('kpi-main', fmt(last.sellerNetProfit, c));
    kpiEl?.classList.toggle('negative', last.sellerNetProfit < 0);
    setText(
      'kpi-sub',
      `Seller payout: ${fmt(last.sellerPayout, c)} (0% Vinted fee) · Buyer sees ${fmt(last.buyerTotalCheckout, c)} at checkout`
    );

    setText('out-listing', fmt(last.listingPrice, c));
    setText('out-seller-fee', fmt(0, c));
    setText('out-bump', `-${fmt(last.bumpCost, c)}`);
    setText('out-payout', fmt(last.sellerPayout, c));
    setText('out-buyer-fee', fmt(last.buyerProtectionFee, c));
    setText('out-buyer-total', fmt(last.buyerTotalCheckout, c));

    const vals = getFormValues(form);
    setBar([
      { id: 'bar-net', value: last.sellerNetProfit },
      { id: 'bar-processing', value: last.bumpCost },
      { id: 'bar-extra', value: vals.cogs },
    ]);
  };

  initPresets(form, (v) => {
    const c = v.region === 'uk' ? '£' : v.region === 'eu' ? '€' : '$';
    document.querySelectorAll('[data-curr]').forEach((el) => (el.textContent = c));
  });
  form.addEventListener('input', render);
  bindActions(form, () =>
    `Vinted Summary: Sale ${fmt(last.listingPrice, last.currency)} | Seller Fee ${fmt(0, last.currency)} | Seller Net ${fmt(last.sellerNetProfit, last.currency)} | Buyer Checkout Total ${fmt(last.buyerTotalCheckout, last.currency)}`
  );
  render();
}

function initKofi(form) {
  let last = null;
  const render = () => {
    last = calculateKofi(getFormValues(form));
    const kpiEl = document.getElementById('kpi-main');
    setText('kpi-main', fmt(last.netMonthly));
    kpiEl?.classList.toggle('negative', last.netMonthly < 0);
    setText('kpi-sub', `${fmt(last.netPerSale)} net per transaction · ${pct(last.effectiveFeePct)} total effective fee`);

    setText('out-gross', fmt(last.grossMonthly));
    setText('out-kofi-fee', `-${fmt(last.kofiMonthly)}`);
    setText('out-proc-fee', `-${fmt(last.procMonthly)}`);
    setText('out-gold-sub', `-${fmt(last.goldSub)}`);
    setText('out-net', fmt(last.netMonthly));

    const callout = document.getElementById('kofi-callout');
    if (callout) {
      const vals = getFormValues(form);
      if (vals.saleType === 'tips') {
        callout.className = vals.contributorMode ? 'callout warn' : 'callout good';
        callout.textContent = vals.contributorMode
          ? 'Contributor Mode takes 5% on tips. Turn it off in Ko-fi Payment Settings to pay 0% Ko-fi fee on tips.'
          : 'Tips pay 0% Ko-fi platform fee (as long as Contributor Mode is off)—you only pay Stripe/PayPal processing.';
      } else if (last.goldMonthlySavings > 0) {
        callout.className = 'callout good';
        callout.textContent = `Ko-fi Gold ($12/mo) saves you ${fmt(last.goldMonthlySavings)}/month at this volume (break-even is $240/mo in shop/membership sales).`;
      } else {
        callout.className = 'callout';
        callout.textContent = `Free Plan (5% fee) saves you ${fmt(Math.abs(last.goldMonthlySavings))}/month right now. Upgrade to Gold ($12/mo) once shop/membership sales pass $240/mo.`;
      }
    }

    setBar([
      { id: 'bar-net', value: last.netMonthly },
      { id: 'bar-platform', value: last.kofiMonthly + last.goldSub },
      { id: 'bar-processing', value: last.procMonthly },
    ]);
  };

  initPresets(form);
  form.addEventListener('input', render);
  bindActions(form, () =>
    `Ko-fi Summary: Gross ${fmt(last.grossMonthly)} | Ko-fi Fee -${fmt(last.kofiMonthly)} | Processing -${fmt(last.procMonthly)} | Gold Sub -${fmt(last.goldSub)} | Net ${fmt(last.netMonthly)}`
  );
  render();
}

function initGumroad(form) {
  let last = null;
  const render = () => {
    last = calculateGumroad(getFormValues(form));
    const kpiEl = document.getElementById('kpi-main');
    setText('kpi-main', fmt(last.netMonthly));
    kpiEl?.classList.toggle('negative', last.netMonthly < 0);
    setText('kpi-sub', `${fmt(last.netPerSale)} net per sale · ${pct(last.effectiveFeePct)} total fee`);

    setText('out-gross', fmt(last.grossMonthly));
    setText('out-per-sale-fee', `-${fmt(last.totalFeePerSale)}`);
    setText('out-gumroad-monthly', `-${fmt(last.gumroadMonthly)}`);
    setText('out-proc-monthly', `-${fmt(last.procMonthly)}`);
    setText('out-net', fmt(last.netMonthly));

    setBar([
      { id: 'bar-net', value: last.netMonthly },
      { id: 'bar-platform', value: last.gumroadMonthly },
      { id: 'bar-processing', value: last.procMonthly },
    ]);
  };

  initPresets(form);
  form.addEventListener('input', render);
  bindActions(form, () =>
    `Gumroad Summary: Gross ${fmt(last.grossMonthly)} | Gumroad -${fmt(last.gumroadMonthly)} | Processing -${fmt(last.procMonthly)} | Net ${fmt(last.netMonthly)} (${pct(last.effectiveFeePct)})`
  );
  render();
}

function initDepop(form) {
  let last = null;
  const render = () => {
    last = calculateDepop(getFormValues(form));
    const c = last.currency;
    document.querySelectorAll('[data-curr]').forEach((el) => (el.textContent = c));

    const kpiEl = document.getElementById('kpi-main');
    setText('kpi-main', fmt(last.netProfit, c));
    kpiEl?.classList.toggle('negative', last.netProfit < 0);
    setText('kpi-sub', `Payout before COGS: ${fmt(last.payoutBeforeCogs, c)} · ${pct(last.effectiveFeePct)} effective fees on item price`);

    setText('out-item-price', fmt(last.itemPrice, c));
    setText('out-order-total', fmt(last.totalTx, c));
    setText('out-selling-fee', `-${fmt(last.sellingFee, c)}`);
    setText('out-boosted-fee', `-${fmt(last.boostedFee, c)}`);
    setText('out-processing', `-${fmt(last.processingFee, c)}`);
    setText('out-payout', fmt(last.payoutBeforeCogs, c));
    setText('out-net', fmt(last.netProfit, c));

    const vals = getFormValues(form);
    setBar([
      { id: 'bar-net', value: last.netProfit },
      { id: 'bar-platform', value: last.sellingFee + last.boostedFee },
      { id: 'bar-processing', value: last.processingFee },
      { id: 'bar-extra', value: vals.cogs + vals.sellerShipping },
    ]);
  };

  initPresets(form, (v) => {
    const c = v.region === 'uk' ? '£' : '$';
    document.querySelectorAll('[data-curr]').forEach((el) => (el.textContent = c));
  });
  form.addEventListener('input', render);
  bindActions(form, () =>
    `Depop Summary (${last.currency}): Item ${fmt(last.itemPrice, last.currency)} | Selling -${fmt(last.sellingFee, last.currency)} | Boosted -${fmt(last.boostedFee, last.currency)} | Processing -${fmt(last.processingFee, last.currency)} | Net ${fmt(last.netProfit, last.currency)}`
  );
  render();
}

function initContact() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const emailBtn = document.getElementById('ct-email-btn');
  const copyBtn = document.getElementById('ct-copy-btn');
  const statusEl = document.getElementById('ct-status');

  const buildText = () => {
    const topic = form.elements.namedItem('topic')?.value || 'Inquiry';
    const platform = form.elements.namedItem('platform')?.value?.trim() || 'N/A';
    const message = form.elements.namedItem('message')?.value?.trim() || '';
    return {
      subject: `[CreatorFeeCalc] ${topic} (${platform})`,
      body: `Topic: ${topic}\nPlatform: ${platform}\n\nDetails:\n${message}`,
    };
  };

  emailBtn?.addEventListener('click', () => {
    const { subject, body } = buildText();
    window.location.href = `mailto:hello@creatorfeecalc.pages.dev?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  copyBtn?.addEventListener('click', async () => {
    const { subject, body } = buildText();
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`);
      if (statusEl) statusEl.textContent = 'Message copied to clipboard!';
    } catch {
      if (statusEl) statusEl.textContent = 'Unable to copy automatically — please copy from the box above.';
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  const page = document.body.dataset.page;
  if (page === 'hub') {
    initHub();
    return;
  }
  if (page === 'contact') {
    initContact();
    return;
  }

  const form = document.getElementById('calc-form');
  if (!form) return;
  readParamsIntoForm(form);

  const handlers = {
    'tiktok-shop': initTikTokShop,
    whop: initWhop,
    skool: initSkool,
    patreon: initPatreon,
    whatnot: initWhatnot,
    vinted: initVinted,
    'ko-fi': initKofi,
    gumroad: initGumroad,
    depop: initDepop,
  };
  handlers[page]?.(form);
});
