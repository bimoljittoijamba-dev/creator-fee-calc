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
  if (!el) return;
  el.textContent = text;
  if (id === 'kpi-main') {
    const isNegative = text.trim().startsWith('-');
    el.classList.toggle('negative', isNegative);
    const status = document.getElementById('kpi-status');
    if (status) {
      status.classList.toggle('negative', isNegative);
      status.textContent = isNegative ? 'Warning: negative result — fees or costs exceed revenue.' : '';
    }
  } else if (id.startsWith('out-') && text.trim().startsWith('-')) {
    el.classList.add('negative-text');
  }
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

function initChipNav() {
  const row = document.querySelector('.chip-row');
  if (!row) return;

  const KEY = 'cfc-chip-scroll';
  const clamp = (value) => Math.max(0, Math.min(value, row.scrollWidth - row.clientWidth));
  let raf = 0;

  const save = () => {
    try {
      sessionStorage.setItem(KEY, String(row.scrollLeft));
    } catch {
      /* Storage may be unavailable; scrolling still works. */
    }
  };

  row.addEventListener(
    'scroll',
    () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        save();
      });
    },
    { passive: true }
  );

  const align = () => {
    const active = row.querySelector('.chip[aria-current="page"]');
    if (active) {
      const rowRect = row.getBoundingClientRect();
      const activeRect = active.getBoundingClientRect();
      const activeLeft = activeRect.left - rowRect.left + row.scrollLeft;
      const target = activeLeft - (row.clientWidth - activeRect.width) / 2;
      row.scrollLeft = clamp(target);
    } else {
      let saved = 0;
      try {
        saved = Number(sessionStorage.getItem(KEY)) || 0;
      } catch {
        saved = 0;
      }
      if (Number.isFinite(saved)) row.scrollLeft = clamp(saved);
    }
    save();
  };

  requestAnimationFrame(align);
  window.addEventListener('load', align, { once: true });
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

function readHashParams() {
  return new URLSearchParams(window.location.hash.replace(/^#/, ''));
}

function readParamsIntoForm(form) {
  const params = readHashParams();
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

function hashFromForm(form) {
  const params = new URLSearchParams();
  for (const el of form.elements) {
    if (!el.name) continue;
    params.set(el.name, el.type === 'checkbox' ? (el.checked ? '1' : '0') : el.value);
  }
  const mode = document.querySelector('[data-mode][aria-pressed="true"]');
  if (mode && !params.has('mode')) params.set('mode', mode.dataset.mode);
  return params.toString();
}

function syncHashFromForm(form) {
  const hash = hashFromForm(form);
  if (hash === window.location.hash.replace(/^#/, '')) return;
  window.history.replaceState({}, '', `${window.location.pathname}#${hash}`);
}

function findFormValue(form, names) {
  for (const name of names) {
    const el = form.elements.namedItem(name);
    if (el && el.value !== '') return el.value;
  }
  return '';
}

function updateCompareLink(form) {
  const link = document.getElementById('compare-link');
  if (!link) return;
  const price = findFormValue(form, ['salePrice', 'memberPrice', 'pledgePrice', 'itemPrice', 'listingPrice', 'amount', 'price']) || '49';
  const qty = findFormValue(form, ['monthlySales', 'activeMembers', 'patrons', 'monthlyCount']) || '1';
  link.href = `../#price=${encodeURIComponent(price)}&qty=${encodeURIComponent(qty)}`;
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
      syncHashFromForm(form);
      const url = `${window.location.origin}${window.location.pathname}${window.location.hash}`;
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

  updateCompareLink(form);
  const sync = () => {
    updateCompareLink(form);
    syncHashFromForm(form);
  };
  form.addEventListener('input', sync, { passive: true });
  form.addEventListener('change', sync, { passive: true });
}

function initPresets(form, onApply) {
  const buttons = document.querySelectorAll('[data-preset]');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const values = JSON.parse(btn.getAttribute('data-preset'));
      applyValuesToForm(form, values);
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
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

  const cards = document.getElementById('compare-cards');
  const bestCard = document.getElementById('best-card');
  const showAllBtn = document.getElementById('compare-show-all');
  const copyBtn = document.getElementById('hub-copy-link');
  const presetBtns = document.querySelectorAll('[data-hub-price]');
  let showAll = false;

  const hash = readHashParams();
  if (hash.has('price')) priceEl.value = hash.get('price');
  if (hash.has('qty')) volEl.value = hash.get('qty');

  const render = () => {
    const price = Number(priceEl.value) || 0;
    const vol = Math.max(1, Math.round(Number(volEl.value) || 1));
    const rows = comparePlatforms(price, vol);
    const best = rows[0];

    tbody.innerHTML = rows
      .map(
        (r) => `
      <tr>
        <td>
          <a href="./${r.slug}"><strong>${r.name}</strong></a>
          ${r.itemOnly ? '<span class="badge item-only">item only</span>' : ''}
          <br><small class="compare-rule">${r.ruleSummary}</small>
        </td>
        <td class="tabular">${fmt(r.feePerSale)}</td>
        <td class="tabular">${pct(r.effectiveFeePct)}</td>
        <td class="tabular"><strong>${fmt(r.netPerSale)}</strong></td>
        <td class="tabular"><strong>${fmt(r.monthlyNet)}</strong></td>
      </tr>`
      )
      .join('');

    if (bestCard && best) {
      bestCard.innerHTML = `
        <span class="best-label">✓ Best net payout</span>
        <div id="best-value" class="best-value">${fmt(best.monthlyNet)}/mo</div>
        <div id="best-meta" class="best-meta">${best.name} · ${pct(best.keptPct)} of gross kept</div>`;
    }

    if (cards) {
      const top = Math.max(0, best?.monthlyNet || 0);
      cards.innerHTML = rows
        .map(
          (r, i) => `
        <a class="compare-card${i >= 3 && !showAll ? ' is-hidden' : ''}" href="./${r.slug}" data-compare-card>
          <span class="compare-name">${r.name}</span>
          <span class="compare-net tabular" data-net>${fmt(r.monthlyNet)}</span>
          <span class="compare-bar" aria-hidden="true"><span style="width:${top > 0 ? Math.max(0, (r.monthlyNet / top) * 100) : 0}%"></span></span>
          <span class="compare-meta">${r.itemOnly ? 'item only · ' : ''}${fmt(r.feePerSale)} fee/sale · ${fmt(r.netPerSale)} net/sale</span>
        </a>`
        )
        .join('');
    }

    presetBtns.forEach((btn) => {
      btn.setAttribute(
        'aria-pressed',
        String(Number(btn.getAttribute('data-hub-price')) === price && Number(btn.getAttribute('data-hub-vol')) === vol)
      );
    });

    window.history.replaceState({}, '', `${window.location.pathname}#price=${encodeURIComponent(priceEl.value)}&qty=${encodeURIComponent(volEl.value)}`);
  };

  priceEl.addEventListener('input', render);
  volEl.addEventListener('input', render);
  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      priceEl.value = btn.getAttribute('data-hub-price');
      volEl.value = btn.getAttribute('data-hub-vol');
      render();
    });
  });
  showAllBtn?.addEventListener('click', () => {
    showAll = !showAll;
    showAllBtn.setAttribute('aria-expanded', String(showAll));
    const total = document.querySelectorAll('[data-compare-card]').length;
    showAllBtn.textContent = showAll ? 'Show top 3 platforms' : `Show all ${total} platforms`;
    render();
  });
  copyBtn?.addEventListener('click', async () => {
    render();
    const url = `${window.location.origin}${window.location.pathname}${window.location.hash}`;
    try {
      await navigator.clipboard.writeText(url);
      const prev = copyBtn.textContent;
      copyBtn.textContent = 'Link Copied!';
      setTimeout(() => (copyBtn.textContent = prev), 1500);
    } catch {
      copyBtn.textContent = 'URL Updated';
    }
  });
  render();
}

function initTikTokShop(form) {
  let mode = readHashParams().get('mode') === 'reverse' ? 'reverse' : 'forward';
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
      syncHashFromForm(form);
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
    const c = v.region === 'uk' ? '£' : v.region === 'au' ? 'A$' : '$';
    document.querySelectorAll('[data-curr]').forEach((el) => (el.textContent = c));
  });
  form.addEventListener('input', render);
  bindActions(form, () =>
    `Depop Summary (${last.currency}): Item ${fmt(last.itemPrice, last.currency)} | Selling -${fmt(last.sellingFee, last.currency)} | Boosted -${fmt(last.boostedFee, last.currency)} | Processing -${fmt(last.processingFee, last.currency)} | Net ${fmt(last.netProfit, last.currency)}`
  );
  render();
}

function initStripe(form) {
  let last = null;
  const render = () => {
    last = calculateStripe(getFormValues(form));
    setText('kpi-main', fmt(last.netMonthly));
    document.getElementById('kpi-main')?.classList.toggle('negative', last.netMonthly < 0);
    setText('kpi-sub', `${fmt(last.netPerSale)} net per payment · ${pct(last.effectiveFeePct)} effective fee`);

    setText('out-gross', fmt(last.grossMonthly));
    setText('out-per-sale-fee', `-${fmt(last.perSaleFee)}`);
    setText('out-processing-monthly', `-${fmt(last.processingMonthly)}`);
    setText('out-net-monthly', fmt(last.netMonthly));

    setBar([
      { id: 'bar-net', value: last.netMonthly },
      { id: 'bar-platform', value: last.processingMonthly },
    ]);
  };

  initPresets(form);
  form.addEventListener('input', render);
  bindActions(form, () =>
    `Stripe Summary: Gross ${fmt(last.grossMonthly)} | Processing -${fmt(last.processingMonthly)} | Net Take-Home ${fmt(last.netMonthly)} (${pct(last.effectiveFeePct)} total fees)`
  );
  render();
}

function initPayPal(form) {
  let last = null;
  const render = () => {
    last = calculatePayPal(getFormValues(form));
    setText('kpi-main', fmt(last.netMonthly));
    document.getElementById('kpi-main')?.classList.toggle('negative', last.netMonthly < 0);
    setText('kpi-sub', `${fmt(last.netPerSale)} net per payment · ${pct(last.effectiveFeePct)} effective fee`);

    setText('out-gross', fmt(last.grossMonthly));
    setText('out-per-sale-fee', `-${fmt(last.perSaleFee)}`);
    setText('out-processing-monthly', `-${fmt(last.processingMonthly)}`);
    setText('out-net-monthly', fmt(last.netMonthly));

    setBar([
      { id: 'bar-net', value: last.netMonthly },
      { id: 'bar-platform', value: last.processingMonthly },
    ]);
  };

  initPresets(form);
  form.addEventListener('input', render);
  bindActions(form, () =>
    `PayPal Summary: Gross ${fmt(last.grossMonthly)} | Processing -${fmt(last.processingMonthly)} | Net Take-Home ${fmt(last.netMonthly)} (${pct(last.effectiveFeePct)} total fees)`
  );
  render();
}

function initEtsy(form) {
  let last = null;
  const render = () => {
    last = calculateEtsy(getFormValues(form));
    setText('kpi-main', fmt(last.netMonthly));
    document.getElementById('kpi-main')?.classList.toggle('negative', last.netMonthly < 0);
    setText('kpi-sub', `${fmt(last.netProfitPerSale)} net profit per order · ${pct(last.effectiveFeePct)} effective fees`);

    setText('out-gross', fmt(last.grossMonthly));
    setText('out-transaction', `-${fmt(last.transactionMonthly)}`);
    setText('out-processing', `-${fmt(last.processingMonthly)}`);
    setText('out-offsite', `-${fmt(last.offsiteMonthly)}`);
    setText('out-other', `-${fmt(last.otherMonthly)}`);
    setText('out-costs', `-${fmt(last.costsMonthly)}`);
    setText('out-net', fmt(last.netMonthly));

    setBar([
      { id: 'bar-net', value: last.netMonthly },
      { id: 'bar-platform', value: last.transactionMonthly + last.offsiteMonthly + last.listingMonthly },
      { id: 'bar-processing', value: last.processingMonthly + last.fxMonthly },
      { id: 'bar-extra', value: last.costsMonthly },
    ]);
  };

  initPresets(form);
  form.addEventListener('input', render);
  bindActions(form, () =>
    `Etsy Summary: Gross ${fmt(last.grossMonthly)} | Transaction -${fmt(last.transactionMonthly)} | Processing -${fmt(last.processingMonthly)} | Offsite Ads -${fmt(last.offsiteMonthly)} | Costs -${fmt(last.costsMonthly)} | Net ${fmt(last.netMonthly)} (${pct(last.effectiveFeePct)} fees)`
  );
  render();
}

function initEbay(form) {
  let last = null;
  const render = () => {
    last = calculateEbay(getFormValues(form));
    setText('kpi-main', fmt(last.netMonthly));
    document.getElementById('kpi-main')?.classList.toggle('negative', last.netMonthly < 0);
    setText('kpi-sub', `${fmt(last.netProfitPerSale)} net profit per order · ${pct(last.effectiveFeePct)} effective fees`);

    setText('out-gross', fmt(last.grossMonthly));
    setText('out-final-value', `-${fmt(last.finalValueMonthly)}`);
    setText('out-per-order', `-${fmt(last.perOrderMonthly)}`);
    setText('out-international', `-${fmt(last.intlMonthly)}`);
    setText('out-ads', `-${fmt(last.adMonthly)}`);
    setText('out-other', `-${fmt(last.otherMonthly)}`);
    setText('out-costs', `-${fmt(last.costsMonthly)}`);
    setText('out-net', fmt(last.netMonthly));

    setBar([
      { id: 'bar-net', value: last.netMonthly },
      { id: 'bar-platform', value: last.finalValueMonthly + last.perOrderMonthly + last.adMonthly + last.insertionMonthly },
      { id: 'bar-processing', value: last.intlMonthly + last.fxMonthly },
      { id: 'bar-extra', value: last.costsMonthly },
    ]);
  };

  initPresets(form);
  form.addEventListener('input', render);
  bindActions(form, () =>
    `eBay Summary: Gross ${fmt(last.grossMonthly)} | Final Value -${fmt(last.finalValueMonthly)} | Per-Order -${fmt(last.perOrderMonthly)} | Ads -${fmt(last.adMonthly)} | Costs -${fmt(last.costsMonthly)} | Net ${fmt(last.netMonthly)} (${pct(last.effectiveFeePct)} fees)`
  );
  render();
}

function initContact() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const emailBtn = document.getElementById('ct-email-btn');
  const copyBtn = document.getElementById('ct-copy-btn');
  const statusEl = document.getElementById('ct-status');

  const topicSelect = form.elements.namedItem('topic');
  if (location.hash === '#sponsor' && topicSelect) {
    topicSelect.value = 'Sponsorship Inquiry';
    const messageField = form.elements.namedItem('message');
    if (messageField && !messageField.value) {
      messageField.placeholder = 'Which calculator would you like to sponsor, and for which month?';
    }
  }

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
    window.location.href = `mailto:bimoljittoijamba@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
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

const GA_CONSENT_KEY = 'cfc-ga-consent';

function readConsent() {
  try {
    return localStorage.getItem(GA_CONSENT_KEY);
  } catch {
    return null;
  }
}

function writeConsent(value) {
  try {
    localStorage.setItem(GA_CONSENT_KEY, value);
  } catch {
    /* Storage may be unavailable; the choice still applies for this page view. */
  }
}

function loadAnalytics(id) {
  if (!id) return;
  window[`ga-disable-${id}`] = false;
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
  }
  if (window.__cfcGaLoaded) return;
  window.__cfcGaLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', id, { send_page_view: true });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
}

function disableAnalytics(id) {
  if (!id) return;
  window[`ga-disable-${id}`] = true;
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', { analytics_storage: 'denied' });
  }
}

function initConsent() {
  const banner = document.getElementById('consent-banner');
  const id = banner?.dataset.gaId;
  if (!banner || !id) return;

  const status = document.getElementById('consent-status');
  const accept = document.getElementById('consent-accept');
  const decline = document.getElementById('consent-decline');
  const settings = document.getElementById('analytics-settings');

  const applyChoice = (choice) => {
    writeConsent(choice);
    banner.hidden = true;
    if (choice === 'declined') disableAnalytics(id);
    else loadAnalytics(id);
    if (status) status.textContent = choice === 'declined' ? 'Analytics opted out.' : 'Analytics enabled.';
  };

  const savedChoice = readConsent();
  if (savedChoice === 'declined') disableAnalytics(id);
  else loadAnalytics(id);
  if (!savedChoice) banner.hidden = false;

  accept?.addEventListener('click', () => applyChoice('accepted'));
  decline?.addEventListener('click', () => applyChoice('declined'));
  settings?.addEventListener('click', () => {
    banner.hidden = false;
    if (status) status.textContent = 'Analytics settings opened.';
  });
}

function initLaunchRibbon() {
  const ribbon = document.getElementById('launch-ribbon');
  if (!ribbon) return;
  try {
    if (localStorage.getItem('cfc-launch-ribbon-dismissed') === '1') return;
  } catch (e) {
    /* storage may be unavailable; the ribbon still auto-hides after launch */
  }
  // Product Hunt day is Dec 1, 2026 (PT). Hide the strip from Dec 2 onward.
  if (Date.now() >= Date.parse('2026-12-02T08:00:00Z')) return;
  ribbon.hidden = false;
  document.body.classList.add('has-launch-ribbon');
  const close = document.getElementById('launch-ribbon-close');
  close?.addEventListener('click', () => {
    ribbon.hidden = true;
    document.body.classList.remove('has-launch-ribbon');
    try {
      localStorage.setItem('cfc-launch-ribbon-dismissed', '1');
    } catch (e) {
      /* ignore */
    }
  });
}

function initAds() {
  const slots = document.querySelectorAll('[data-ad-slot]');
  if (!slots.length) return;
  const filledNow = [];
  const check = () => {
    slots.forEach((slot, i) => {
      const container = slot.querySelector('[data-ad-container]');
      const filled = Boolean(
        container?.childElementCount ||
          slot.querySelector('iframe, ins, .adsbygoogle, [data-ad-iframe]')
      );
      if (filled) filledNow[i] = true;
      slot.classList.toggle('is-filled', filled);
      // If an ad appears after the fallback showed, switch back to the ad.
      if (filled) slot.classList.remove('is-fallback');
    });
  };
  const observer = new MutationObserver(check);
  observer.observe(document.body, { childList: true, subtree: true });
  check();
  setTimeout(check, 1200);
  setTimeout(() => {
    check();
    // No fill (ad blocker, empty inventory, or script failure): offer the slot to a sponsor.
    slots.forEach((slot, i) => {
      if (!filledNow[i]) slot.classList.add('is-fallback');
    });
  }, 3500);
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initLaunchRibbon();
  initConsent();
  initChipNav();
  initAds();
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
    stripe: initStripe,
    paypal: initPayPal,
    etsy: initEtsy,
    ebay: initEbay,
  };
  handlers[page]?.(form);
  syncHashFromForm(form);
});
