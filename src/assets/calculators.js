function num(v) {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function round2(v) {
  return Math.round((v + Number.EPSILON) * 100) / 100;
}

export function calculateTikTokShop(input = {}) {
  const region = input.region === 'uk' ? 'uk' : 'us';
  const mode = input.mode === 'reverse' ? 'reverse' : 'forward';
  const referralRatePct = Math.min(num(input.referralRatePct ?? (region === 'uk' ? 9 : 6)), 99);
  const affiliateRatePct = Math.min(num(input.affiliateRatePct ?? 0), 99);
  const cogs = num(input.cogs);
  const sellerShipping = num(input.sellerShipping);
  const adSpend = num(input.adSpend);

  let salePrice = num(input.salePrice);
  if (mode === 'reverse') {
    const targetProfit = num(input.targetProfit);
    const totalRate = (referralRatePct + affiliateRatePct) / 100;
    salePrice = totalRate < 0.99 ? (targetProfit + cogs + sellerShipping + adSpend) / (1 - totalRate) : 0;
  }

  const platformFee = salePrice * (referralRatePct / 100);
  const affiliateFee = salePrice * (affiliateRatePct / 100);
  const totalFees = platformFee + affiliateFee;
  const fixedCosts = cogs + sellerShipping + adSpend;
  const netProfit = salePrice - totalFees - fixedCosts;
  const marginPct = salePrice > 0 ? (netProfit / salePrice) * 100 : 0;
  const effectiveFeePct = salePrice > 0 ? (totalFees / salePrice) * 100 : 0;

  return {
    currency: region === 'uk' ? '£' : '$',
    mode,
    salePrice: round2(salePrice),
    platformFee: round2(platformFee),
    affiliateFee: round2(affiliateFee),
    totalFees: round2(totalFees),
    fixedCosts: round2(fixedCosts),
    netProfit: round2(netProfit),
    marginPct: round2(marginPct),
    effectiveFeePct: round2(effectiveFeePct),
  };
}

export function calculateWhop(input = {}) {
  const price = num(input.price);
  const monthlySales = Math.round(num(input.monthlySales));
  const paymentMethod = input.paymentMethod === 'ach' ? 'ach' : 'card';
  const international = Boolean(input.international);
  const currencyConvert = Boolean(input.currencyConvert);
  const payoutType = ['none', 'standard_ach', 'instant'].includes(input.payoutType)
    ? input.payoutType
    : 'standard_ach';
  const payoutsPerMonth = Math.round(num(input.payoutsPerMonth ?? 4));

  let baseFee = 0;
  if (price > 0) {
    baseFee = paymentMethod === 'ach' ? Math.min(price * 0.015, 5) : price * 0.027 + 0.3;
  }
  const intlFee = international ? price * 0.015 : 0;
  const fxFee = currencyConvert ? price * 0.01 : 0;
  const perSaleFee = baseFee + intlFee + fxFee;
  const netPerSale = price - perSaleFee;

  const grossMonthly = price * monthlySales;
  const processingMonthly = perSaleFee * monthlySales;
  const afterProcessingMonthly = grossMonthly - processingMonthly;

  let payoutFeeMonthly = 0;
  if (grossMonthly > 0 && payoutsPerMonth > 0) {
    if (payoutType === 'standard_ach') {
      payoutFeeMonthly = payoutsPerMonth * 2.5;
    } else if (payoutType === 'instant') {
      payoutFeeMonthly = afterProcessingMonthly * 0.04 + payoutsPerMonth * 2.5;
    }
  }

  const netMonthly = afterProcessingMonthly - payoutFeeMonthly;
  const totalFeesMonthly = processingMonthly + payoutFeeMonthly;
  const effectiveFeePct = grossMonthly > 0 ? (totalFeesMonthly / grossMonthly) * 100 : price > 0 ? (perSaleFee / price) * 100 : 0;

  return {
    currency: '$',
    price: round2(price),
    monthlySales,
    baseFee: round2(baseFee),
    surchargeFee: round2(intlFee + fxFee),
    perSaleFee: round2(perSaleFee),
    netPerSale: round2(netPerSale),
    grossMonthly: round2(grossMonthly),
    processingMonthly: round2(processingMonthly),
    payoutFeeMonthly: round2(payoutFeeMonthly),
    totalFeesMonthly: round2(totalFeesMonthly),
    netMonthly: round2(netMonthly),
    effectiveFeePct: round2(effectiveFeePct),
  };
}

export function calculateSkool(input = {}) {
  const memberPrice = num(input.memberPrice);
  const activeMembers = Math.round(num(input.activeMembers));
  const selectedPlan = ['auto', 'hobby', 'pro'].includes(input.plan) ? input.plan : 'auto';
  const grossMonthly = memberPrice * activeMembers;

  const hobbySub = 9;
  const hobbyTxFeePerMember = memberPrice > 0 ? memberPrice * 0.1 + 0.3 : 0;
  const hobbyTxMonthly = hobbyTxFeePerMember * activeMembers;
  const hobbyTotalCost = hobbySub + hobbyTxMonthly;
  const hobbyNet = grossMonthly - hobbyTotalCost;

  const proSub = 99;
  const proRate = memberPrice >= 900 ? 0.039 : 0.029;
  const proTxFeePerMember = memberPrice > 0 ? memberPrice * proRate + 0.3 : 0;
  const proTxMonthly = proTxFeePerMember * activeMembers;
  const proTotalCost = proSub + proTxMonthly;
  const proNet = grossMonthly - proTotalCost;

  const proMonthlySavings = hobbyTotalCost - proTotalCost;
  const recommendedPlan = proMonthlySavings > 0 ? 'pro' : 'hobby';
  const activePlan = selectedPlan === 'auto' ? recommendedPlan : selectedPlan;
  const activeCost = activePlan === 'pro' ? proTotalCost : hobbyTotalCost;
  const activeNet = activePlan === 'pro' ? proNet : hobbyNet;
  const activeTxMonthly = activePlan === 'pro' ? proTxMonthly : hobbyTxMonthly;
  const activeSub = activePlan === 'pro' ? proSub : hobbySub;

  const breakEvenRevenue = memberPrice >= 900 ? 90 / (0.1 - 0.039) : 90 / (0.1 - 0.029);
  const effectiveFeePct = grossMonthly > 0 ? (activeCost / grossMonthly) * 100 : 0;

  return {
    currency: '$',
    grossMonthly: round2(grossMonthly),
    activePlan,
    recommendedPlan,
    activeSub: round2(activeSub),
    activeTxMonthly: round2(activeTxMonthly),
    activeCost: round2(activeCost),
    activeNet: round2(activeNet),
    hobbyTotalCost: round2(hobbyTotalCost),
    hobbyNet: round2(hobbyNet),
    proTotalCost: round2(proTotalCost),
    proNet: round2(proNet),
    proRatePct: round2(proRate * 100),
    proMonthlySavings: round2(proMonthlySavings),
    breakEvenRevenue: round2(breakEvenRevenue),
    effectiveFeePct: round2(effectiveFeePct),
  };
}

export function calculatePatreon(input = {}) {
  const pledgePrice = num(input.pledgePrice);
  const patrons = Math.round(num(input.patrons));
  const planRatePct = Math.min(num(input.planRatePct ?? 10), 99);
  const paymentMethod = ['us_card', 'non_us_paypal', 'micro', 'ios_iap'].includes(input.paymentMethod)
    ? input.paymentMethod
    : 'us_card';
  const currencyConvert = Boolean(input.currencyConvert);

  const platformFee = pledgePrice * (planRatePct / 100);
  let processingFee = 0;
  if (pledgePrice > 0) {
    if (paymentMethod === 'ios_iap') {
      processingFee = pledgePrice * 0.3;
    } else if (paymentMethod === 'non_us_paypal') {
      processingFee = pledgePrice * 0.039 + 0.3;
    } else if (paymentMethod === 'micro') {
      processingFee = pledgePrice * 0.05 + 0.1;
    } else {
      processingFee = pledgePrice * 0.029 + 0.3;
    }
  }
  const fxFee = currencyConvert ? pledgePrice * 0.025 : 0;
  const totalFeesPerPledge = platformFee + processingFee + fxFee;
  const netPerPledge = pledgePrice - totalFeesPerPledge;

  const grossMonthly = pledgePrice * patrons;
  const platformMonthly = platformFee * patrons;
  const processingMonthly = processingFee * patrons;
  const fxMonthly = fxFee * patrons;
  const totalFeesMonthly = totalFeesPerPledge * patrons;
  const netMonthly = netPerPledge * patrons;
  const effectiveFeePct = pledgePrice > 0 ? (totalFeesPerPledge / pledgePrice) * 100 : 0;

  return {
    currency: '$',
    pledgePrice: round2(pledgePrice),
    patrons,
    platformFee: round2(platformFee),
    processingFee: round2(processingFee),
    fxFee: round2(fxFee),
    totalFeesPerPledge: round2(totalFeesPerPledge),
    netPerPledge: round2(netPerPledge),
    grossMonthly: round2(grossMonthly),
    platformMonthly: round2(platformMonthly),
    processingMonthly: round2(processingMonthly),
    fxMonthly: round2(fxMonthly),
    totalFeesMonthly: round2(totalFeesMonthly),
    netMonthly: round2(netMonthly),
    effectiveFeePct: round2(effectiveFeePct),
  };
}

export function calculateWhatnot(input = {}) {
  const itemPrice = num(input.itemPrice);
  const buyerShipping = num(input.buyerShipping);
  const salesTax = num(input.salesTax);
  const commissionPct = Math.min(num(input.commissionPct ?? 8), 99);
  const cap1500 = Boolean(input.cap1500);
  const cogs = num(input.cogs);
  const sellerExtraCost = num(input.sellerExtraCost);

  const commissionableAmount = cap1500 ? Math.min(itemPrice, 1500) : itemPrice;
  const commissionFee = commissionableAmount * (commissionPct / 100);
  const totalOrderValue = itemPrice + buyerShipping + salesTax;
  const processingFee = totalOrderValue > 0 ? totalOrderValue * 0.029 + 0.3 : 0;
  const totalFees = commissionFee + processingFee;
  const payoutBeforeCogs = itemPrice - totalFees;
  const netProfit = payoutBeforeCogs - cogs - sellerExtraCost;
  const effectiveFeePct = itemPrice > 0 ? (totalFees / itemPrice) * 100 : 0;
  const marginPct = itemPrice > 0 ? (netProfit / itemPrice) * 100 : 0;

  return {
    currency: '$',
    itemPrice: round2(itemPrice),
    totalOrderValue: round2(totalOrderValue),
    commissionFee: round2(commissionFee),
    processingFee: round2(processingFee),
    totalFees: round2(totalFees),
    payoutBeforeCogs: round2(payoutBeforeCogs),
    netProfit: round2(netProfit),
    effectiveFeePct: round2(effectiveFeePct),
    marginPct: round2(marginPct),
  };
}

export function calculateVinted(input = {}) {
  const listingPrice = num(input.listingPrice);
  const region = ['us', 'uk', 'eu'].includes(input.region) ? input.region : 'us';
  const buyerShipping = num(input.buyerShipping);
  const bumpCost = num(input.bumpCost);
  const cogs = num(input.cogs);

  const currency = region === 'uk' ? '£' : region === 'eu' ? '€' : '$';
  const sellerCommission = 0;
  const sellerPayout = listingPrice - bumpCost;
  const sellerNetProfit = sellerPayout - cogs;
  const buyerProtectionFee = listingPrice > 0 ? listingPrice * 0.05 + 0.7 : 0;
  const buyerTotalCheckout = listingPrice + buyerProtectionFee + buyerShipping;
  const marginPct = listingPrice > 0 ? (sellerNetProfit / listingPrice) * 100 : 0;

  return {
    currency,
    listingPrice: round2(listingPrice),
    sellerCommission,
    bumpCost: round2(bumpCost),
    sellerPayout: round2(sellerPayout),
    sellerNetProfit: round2(sellerNetProfit),
    buyerProtectionFee: round2(buyerProtectionFee),
    buyerTotalCheckout: round2(buyerTotalCheckout),
    marginPct: round2(marginPct),
  };
}

export function calculateKofi(input = {}) {
  const amount = num(input.amount);
  const monthlyCount = Math.round(num(input.monthlyCount));
  const saleType = ['tips', 'shop'].includes(input.saleType) ? input.saleType : 'shop';
  const plan = ['free', 'gold'].includes(input.plan) ? input.plan : 'free';
  const contributorMode = Boolean(input.contributorMode);
  const procPct = Math.min(num(input.procPct ?? 2.9), 50);
  const procFixed = num(input.procFixed ?? 0.3);

  let kofiRate = 0;
  if (saleType === 'tips') {
    kofiRate = contributorMode ? 0.05 : 0;
  } else {
    kofiRate = plan === 'gold' ? 0 : 0.05;
  }

  const kofiFeePerSale = amount * kofiRate;
  const procFeePerSale = amount > 0 ? amount * (procPct / 100) + procFixed : 0;
  const perSaleFee = kofiFeePerSale + procFeePerSale;
  const netPerSale = amount - perSaleFee;

  const grossMonthly = amount * monthlyCount;
  const kofiMonthly = kofiFeePerSale * monthlyCount;
  const procMonthly = procFeePerSale * monthlyCount;
  const goldSub = plan === 'gold' ? 12 : 0;

  const freeKofiRate = saleType === 'tips' ? (contributorMode ? 0.05 : 0) : 0.05;
  const freeTotalCost = grossMonthly * freeKofiRate + procMonthly;
  const goldTotalCost = 12 + (saleType === 'tips' && contributorMode ? grossMonthly * 0.05 : 0) + procMonthly;
  const goldMonthlySavings = freeTotalCost - goldTotalCost;

  const totalCostMonthly = kofiMonthly + procMonthly + goldSub;
  const netMonthly = grossMonthly - totalCostMonthly;
  const effectiveFeePct = grossMonthly > 0 ? (totalCostMonthly / grossMonthly) * 100 : 0;

  return {
    currency: '$',
    amount: round2(amount),
    monthlyCount,
    kofiFeePerSale: round2(kofiFeePerSale),
    procFeePerSale: round2(procFeePerSale),
    netPerSale: round2(netPerSale),
    grossMonthly: round2(grossMonthly),
    kofiMonthly: round2(kofiMonthly),
    procMonthly: round2(procMonthly),
    goldSub: round2(goldSub),
    netMonthly: round2(netMonthly),
    goldMonthlySavings: round2(goldMonthlySavings),
    recommendedPlan: goldMonthlySavings > 0 ? 'gold' : 'free',
    effectiveFeePct: round2(effectiveFeePct),
  };
}

export function calculateGumroad(input = {}) {
  const price = num(input.price);
  const monthlySales = Math.round(num(input.monthlySales));
  const channel = ['direct', 'direct_20k', 'discover', 'mobile_app'].includes(input.channel)
    ? input.channel
    : 'direct';
  const procPct = Math.min(num(input.procPct ?? 2.9), 50);
  const procFixed = num(input.procFixed ?? 0.3);

  let gumroadFeePerSale = 0;
  let procFeePerSale = 0;
  if (price > 0) {
    if (channel === 'discover') {
      gumroadFeePerSale = price * 0.3;
    } else if (channel === 'mobile_app') {
      gumroadFeePerSale = price * 0.4;
    } else if (channel === 'direct_20k') {
      gumroadFeePerSale = price * 0.05 + 0.5;
      procFeePerSale = price * (procPct / 100) + procFixed;
    } else {
      gumroadFeePerSale = price * 0.1 + 0.5;
      procFeePerSale = price * (procPct / 100) + procFixed;
    }
  }

  const totalFeePerSale = gumroadFeePerSale + procFeePerSale;
  const netPerSale = price - totalFeePerSale;
  const grossMonthly = price * monthlySales;
  const gumroadMonthly = gumroadFeePerSale * monthlySales;
  const procMonthly = procFeePerSale * monthlySales;
  const netMonthly = netPerSale * monthlySales;
  const effectiveFeePct = price > 0 ? (totalFeePerSale / price) * 100 : 0;

  return {
    currency: '$',
    price: round2(price),
    monthlySales,
    gumroadFeePerSale: round2(gumroadFeePerSale),
    procFeePerSale: round2(procFeePerSale),
    totalFeePerSale: round2(totalFeePerSale),
    netPerSale: round2(netPerSale),
    grossMonthly: round2(grossMonthly),
    gumroadMonthly: round2(gumroadMonthly),
    procMonthly: round2(procMonthly),
    netMonthly: round2(netMonthly),
    effectiveFeePct: round2(effectiveFeePct),
  };
}

export function calculateDepop(input = {}) {
  const itemPrice = num(input.itemPrice);
  const region = ['us', 'uk', 'other'].includes(input.region) ? input.region : 'us';
  const buyerShipping = num(input.buyerShipping);
  const salesTax = num(input.salesTax);
  const boosted = Boolean(input.boosted);
  const cogs = num(input.cogs);
  const sellerShipping = num(input.sellerShipping);

  const currency = region === 'uk' ? '£' : '$';
  const sellingFee = region === 'other' ? itemPrice * 0.1 : 0;
  const boostedFee = boosted ? itemPrice * 0.12 : 0;

  const totalTx = itemPrice + buyerShipping + salesTax;
  let processingFee = 0;
  if (totalTx > 0) {
    processingFee = region === 'uk' ? totalTx * 0.029 + 0.3 : region === 'us' ? totalTx * 0.033 + 0.45 : totalTx * 0.029 + 0.3;
  }

  const totalFees = sellingFee + boostedFee + processingFee;
  const payoutBeforeCogs = itemPrice - totalFees;
  const netProfit = payoutBeforeCogs - cogs - sellerShipping;
  const effectiveFeePct = itemPrice > 0 ? (totalFees / itemPrice) * 100 : 0;
  const marginPct = itemPrice > 0 ? (netProfit / itemPrice) * 100 : 0;

  return {
    currency,
    itemPrice: round2(itemPrice),
    totalTx: round2(totalTx),
    sellingFee: round2(sellingFee),
    boostedFee: round2(boostedFee),
    processingFee: round2(processingFee),
    totalFees: round2(totalFees),
    payoutBeforeCogs: round2(payoutBeforeCogs),
    netProfit: round2(netProfit),
    effectiveFeePct: round2(effectiveFeePct),
    marginPct: round2(marginPct),
  };
}

export function comparePlatforms(salePrice = 50, monthlyVolume = 30) {
  const price = num(salePrice);
  const count = Math.round(num(monthlyVolume));
  const gross = price * count;

  const ttNoAff = calculateTikTokShop({ region: 'us', salePrice: price, referralRatePct: 6, affiliateRatePct: 0 });
  const whop = calculateWhop({ price, monthlySales: count, paymentMethod: 'card', payoutType: 'none' });
  const skoolHobby = calculateSkool({ memberPrice: price, activeMembers: count, plan: 'hobby' });
  const skoolPro = calculateSkool({ memberPrice: price, activeMembers: count, plan: 'pro' });
  const patreon = calculatePatreon({ pledgePrice: price, patrons: count, planRatePct: 10, paymentMethod: 'us_card' });
  const whatnot = calculateWhatnot({ itemPrice: price, buyerShipping: 5, salesTax: 0, commissionPct: 8 });
  const vinted = calculateVinted({ listingPrice: price, region: 'us' });
  const kofiShop = calculateKofi({ amount: price, monthlyCount: count, saleType: 'shop', plan: 'free' });
  const gumroadDirect = calculateGumroad({ price, monthlySales: count, channel: 'direct' });
  const depopUs = calculateDepop({ itemPrice: price, region: 'us', buyerShipping: 5, salesTax: 0 });

  return [
    {
      name: 'Vinted (Private Seller)',
      slug: 'vinted-fee-calculator/',
      feePerSale: 0,
      netPerSale: vinted.sellerPayout,
      monthlyNet: round2(vinted.sellerPayout * count),
      effectiveFeePct: 0,
      ruleSummary: '0% seller fee (buyer pays protection fee)',
    },
    {
      name: 'Whop (US Card)',
      slug: 'whop-fee-calculator/',
      feePerSale: whop.perSaleFee,
      netPerSale: whop.netPerSale,
      monthlyNet: round2(whop.netPerSale * count),
      effectiveFeePct: price > 0 ? round2((whop.perSaleFee / price) * 100) : 0,
      ruleSummary: '$0/mo + 2.7% + $0.30 per sale',
    },
    {
      name: 'Depop US (Unboosted)',
      slug: 'depop-fee-calculator/',
      feePerSale: depopUs.totalFees,
      netPerSale: depopUs.payoutBeforeCogs,
      monthlyNet: round2(depopUs.payoutBeforeCogs * count),
      effectiveFeePct: depopUs.effectiveFeePct,
      ruleSummary: '0% selling fee + 3.3% + $0.45 processing',
    },
    {
      name: 'TikTok Shop US (No Affiliate)',
      slug: 'tiktok-shop-fee-calculator/',
      feePerSale: ttNoAff.totalFees,
      netPerSale: round2(price - ttNoAff.totalFees),
      monthlyNet: round2((price - ttNoAff.totalFees) * count),
      effectiveFeePct: ttNoAff.effectiveFeePct,
      ruleSummary: '6% referral fee (excludes optional creator affiliate)',
    },
    {
      name: 'Ko-fi Shop (Free Plan)',
      slug: 'ko-fi-fee-calculator/',
      feePerSale: round2(kofiShop.kofiFeePerSale + kofiShop.procFeePerSale),
      netPerSale: kofiShop.netPerSale,
      monthlyNet: kofiShop.netMonthly,
      effectiveFeePct: kofiShop.effectiveFeePct,
      ruleSummary: '5% shop fee + 2.9% + $0.30 Stripe/PayPal',
    },
    {
      name: 'Skool Pro ($99/mo)',
      slug: 'skool-fee-calculator/',
      feePerSale: count > 0 ? round2(skoolPro.activeCost / count) : 0,
      netPerSale: count > 0 ? round2(skoolPro.proNet / count) : 0,
      monthlyNet: skoolPro.proNet,
      effectiveFeePct: gross > 0 ? round2((skoolPro.proTotalCost / gross) * 100) : 0,
      ruleSummary: '$99/mo + 2.9% + $0.30 per tx',
    },
    {
      name: 'Whatnot (8% Standard)',
      slug: 'whatnot-fee-calculator/',
      feePerSale: whatnot.totalFees,
      netPerSale: whatnot.payoutBeforeCogs,
      monthlyNet: round2(whatnot.payoutBeforeCogs * count),
      effectiveFeePct: whatnot.effectiveFeePct,
      ruleSummary: '8% item price + 2.9%+$0.30 on order total',
    },
    {
      name: 'Skool Hobby ($9/mo)',
      slug: 'skool-fee-calculator/',
      feePerSale: count > 0 ? round2(skoolHobby.hobbyTotalCost / count) : 0,
      netPerSale: count > 0 ? round2(skoolHobby.hobbyNet / count) : 0,
      monthlyNet: skoolHobby.hobbyNet,
      effectiveFeePct: gross > 0 ? round2((skoolHobby.hobbyTotalCost / gross) * 100) : 0,
      ruleSummary: '$9/mo + 10% + $0.30 per tx',
    },
    {
      name: 'Patreon Standard (10%)',
      slug: 'patreon-fee-calculator/',
      feePerSale: patreon.totalFeesPerPledge,
      netPerSale: patreon.netPerPledge,
      monthlyNet: patreon.netMonthly,
      effectiveFeePct: patreon.effectiveFeePct,
      ruleSummary: '10% platform + 2.9% + $0.30 processing',
    },
    {
      name: 'Gumroad Direct (10% + $0.50)',
      slug: 'gumroad-fee-calculator/',
      feePerSale: gumroadDirect.totalFeePerSale,
      netPerSale: gumroadDirect.netPerSale,
      monthlyNet: gumroadDirect.netMonthly,
      effectiveFeePct: gumroadDirect.effectiveFeePct,
      ruleSummary: '10% + $0.50 + 2.9% + $0.30 processing',
    },
  ].sort((a, b) => b.monthlyNet - a.monthlyNet);
}
