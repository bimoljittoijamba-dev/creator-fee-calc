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
  const region = ['us', 'uk', 'au', 'other'].includes(input.region) ? input.region : 'us';
  const buyerShipping = num(input.buyerShipping);
  const salesTax = num(input.salesTax);
  const boosted = Boolean(input.boosted);
  const cogs = num(input.cogs);
  const sellerShipping = num(input.sellerShipping);

  const currency = region === 'uk' ? '£' : region === 'au' ? 'A$' : '$';
  const sellingFee = region === 'other' ? itemPrice * 0.1 : 0;
  const boostedFee = boosted ? itemPrice * 0.12 : 0;

  const totalTx = itemPrice + buyerShipping + salesTax;
  let processingFee = 0;
  if (totalTx > 0) {
    if (region === 'uk') processingFee = totalTx * 0.029 + 0.3;
    else if (region === 'us') processingFee = totalTx * 0.033 + 0.45;
    else if (region === 'au') processingFee = totalTx * 0.026 + 0.3;
    else processingFee = totalTx * 0.029 + 0.3;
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

export function calculateStripe(input = {}) {
  const amount = num(input.amount ?? input.salePrice);
  const monthlySales = Math.round(num(input.monthlySales));
  const paymentMethod = ['card', 'ach', 'in_person'].includes(input.paymentMethod)
    ? input.paymentMethod
    : 'card';
  const international = paymentMethod === 'card' && Boolean(input.international);
  const currencyConvert = paymentMethod === 'card' && Boolean(input.currencyConvert);

  let ratePct = 2.9;
  let fixedFee = 0.3;
  if (paymentMethod === 'ach') {
    ratePct = 0.8;
    fixedFee = 0;
  } else if (paymentMethod === 'in_person') {
    ratePct = 2.7;
    fixedFee = 0.05;
  }

  let perSaleFee = 0;
  if (amount > 0) {
    perSaleFee = (amount * ratePct) / 100 + fixedFee;
    if (international) perSaleFee += amount * 0.015;
    if (currencyConvert) perSaleFee += amount * 0.01;
    if (paymentMethod === 'ach') perSaleFee = Math.min(perSaleFee, 5);
  }

  const grossMonthly = amount * monthlySales;
  const processingMonthly = perSaleFee * monthlySales;
  const netMonthly = grossMonthly - processingMonthly;
  const netPerSale = amount - perSaleFee;
  const effectiveFeePct = amount > 0 ? (perSaleFee / amount) * 100 : 0;

  return {
    amount: round2(amount),
    monthlySales,
    paymentMethod,
    ratePct,
    fixedFee: round2(fixedFee),
    perSaleFee: round2(perSaleFee),
    grossMonthly: round2(grossMonthly),
    processingMonthly: round2(processingMonthly),
    netMonthly: round2(netMonthly),
    netPerSale: round2(netPerSale),
    effectiveFeePct: round2(effectiveFeePct),
  };
}

export function calculatePayPal(input = {}) {
  const amount = num(input.amount ?? input.salePrice);
  const monthlySales = Math.round(num(input.monthlySales));
  const paymentMethod = ['card', 'paypal', 'paylater', 'apple_pay'].includes(input.paymentMethod)
    ? input.paymentMethod
    : 'card';

  const rates = {
    card: { ratePct: 2.89, fixedFee: 0.29 },
    paypal: { ratePct: 3.49, fixedFee: 0.49 },
    paylater: { ratePct: 4.99, fixedFee: 0.49 },
    apple_pay: { ratePct: 2.99, fixedFee: 0.49 },
  };
  const { ratePct, fixedFee } = rates[paymentMethod];

  const perSaleFee = amount > 0 ? (amount * ratePct) / 100 + fixedFee : 0;
  const grossMonthly = amount * monthlySales;
  const processingMonthly = perSaleFee * monthlySales;
  const netMonthly = grossMonthly - processingMonthly;
  const netPerSale = amount - perSaleFee;
  const effectiveFeePct = amount > 0 ? (perSaleFee / amount) * 100 : 0;

  return {
    amount: round2(amount),
    monthlySales,
    paymentMethod,
    ratePct,
    fixedFee: round2(fixedFee),
    perSaleFee: round2(perSaleFee),
    grossMonthly: round2(grossMonthly),
    processingMonthly: round2(processingMonthly),
    netMonthly: round2(netMonthly),
    netPerSale: round2(netPerSale),
    effectiveFeePct: round2(effectiveFeePct),
  };
}

export function calculateEtsy(input = {}) {
  const itemPrice = num(input.itemPrice);
  const buyerShipping = num(input.buyerShipping);
  const giftWrap = num(input.giftWrap);
  const salesTax = num(input.salesTax);
  const monthlySales = Math.round(num(input.monthlySales));
  const offsiteAds = ['none', 'standard', 'discounted'].includes(input.offsiteAds) ? input.offsiteAds : 'none';
  const currencyConvert = Boolean(input.currencyConvert);
  const includeListingFee = Boolean(input.includeListingFee);
  const cogs = num(input.cogs);
  const sellerShipping = num(input.sellerShipping);

  // Etsy transaction fee applies to item + shipping + gift wrap, not buyer-paid tax.
  const orderBase = itemPrice + buyerShipping + giftWrap;
  // Etsy Payments processing and Offsite Ads apply to the full order including tax.
  const orderTotal = orderBase + salesTax;

  const transactionFee = orderBase * 0.065;
  const processingFee = orderTotal > 0 ? orderTotal * 0.03 + 0.25 : 0;
  const offsiteRatePct = offsiteAds === 'standard' ? 15 : offsiteAds === 'discounted' ? 12 : 0;
  const offsiteFee = Math.min(orderTotal * (offsiteRatePct / 100), 100);
  const fxFee = currencyConvert ? orderTotal * 0.025 : 0;
  const listingFee = includeListingFee ? 0.2 : 0;

  const perSaleFee = transactionFee + processingFee + offsiteFee + fxFee + listingFee;
  const payoutPerSale = itemPrice - perSaleFee;
  const netProfitPerSale = payoutPerSale - cogs - sellerShipping;

  const grossMonthly = itemPrice * monthlySales;
  const transactionMonthly = transactionFee * monthlySales;
  const processingMonthly = processingFee * monthlySales;
  const offsiteMonthly = offsiteFee * monthlySales;
  const otherMonthly = (fxFee + listingFee) * monthlySales;
  const costsMonthly = (cogs + sellerShipping) * monthlySales;
  const totalFeesMonthly = perSaleFee * monthlySales;
  const netMonthly = grossMonthly - totalFeesMonthly - costsMonthly;
  const effectiveFeePct = itemPrice > 0 ? (perSaleFee / itemPrice) * 100 : 0;
  const marginPct = itemPrice > 0 ? (netProfitPerSale / itemPrice) * 100 : 0;

  return {
    currency: '$',
    itemPrice: round2(itemPrice),
    orderTotal: round2(orderTotal),
    transactionFee: round2(transactionFee),
    processingFee: round2(processingFee),
    offsiteFee: round2(offsiteFee),
    offsiteRatePct,
    fxFee: round2(fxFee),
    listingFee: round2(listingFee),
    perSaleFee: round2(perSaleFee),
    payoutPerSale: round2(payoutPerSale),
    netProfitPerSale: round2(netProfitPerSale),
    grossMonthly: round2(grossMonthly),
    transactionMonthly: round2(transactionMonthly),
    processingMonthly: round2(processingMonthly),
    offsiteMonthly: round2(offsiteMonthly),
    listingMonthly: round2(listingFee * monthlySales),
    fxMonthly: round2(fxFee * monthlySales),
    otherMonthly: round2(otherMonthly),
    costsMonthly: round2(costsMonthly),
    totalFeesMonthly: round2(totalFeesMonthly),
    netMonthly: round2(netMonthly),
    effectiveFeePct: round2(effectiveFeePct),
    marginPct: round2(marginPct),
  };
}

export function calculateEbay(input = {}) {
  const itemPrice = num(input.itemPrice);
  const buyerShipping = num(input.buyerShipping);
  const salesTax = num(input.salesTax);
  const monthlySales = Math.round(num(input.monthlySales));
  const category = ['most', 'media', 'sneakers', 'jewelry', 'collectibles'].includes(input.category)
    ? input.category
    : 'most';
  const international = Boolean(input.international);
  const adRatePct = Math.min(num(input.adRatePct), 100);
  const currencyConvert = Boolean(input.currencyConvert);
  const includeInsertion = Boolean(input.includeInsertion);
  const cogs = num(input.cogs);
  const sellerShipping = num(input.sellerShipping);

  // eBay's final value fee is charged on the total amount of the sale.
  const totalSale = itemPrice + buyerShipping + salesTax;

  let finalValueFee = 0;
  let perOrderFee = 0;
  if (category === 'sneakers' && totalSale >= 150) {
    // Sneakers $150+ are 8% flat and eBay waives the per-order fee.
    finalValueFee = totalSale * 0.08;
  } else if (totalSale > 0) {
    if (category === 'sneakers') {
      finalValueFee = totalSale * 0.136;
    } else if (category === 'jewelry') {
      finalValueFee = Math.min(totalSale, 5000) * 0.15 + Math.max(0, totalSale - 5000) * 0.09;
    } else {
      const baseRate = category === 'media' ? 0.153 : category === 'collectibles' ? 0.1325 : 0.136;
      finalValueFee = Math.min(totalSale, 7500) * baseRate + Math.max(0, totalSale - 7500) * 0.0235;
    }
    perOrderFee = totalSale <= 10 ? 0.3 : 0.4;
  }

  const intlFee = international ? totalSale * 0.0165 : 0;
  const adFee = totalSale * (adRatePct / 100);
  const insertionFee = includeInsertion ? 0.35 : 0;
  const fxFee = currencyConvert ? totalSale * 0.03 : 0;

  const perSaleFee = finalValueFee + perOrderFee + intlFee + adFee + insertionFee + fxFee;
  const payoutPerSale = itemPrice - perSaleFee;
  const netProfitPerSale = payoutPerSale - cogs - sellerShipping;

  const grossMonthly = itemPrice * monthlySales;
  const finalValueMonthly = finalValueFee * monthlySales;
  const perOrderMonthly = perOrderFee * monthlySales;
  const intlMonthly = intlFee * monthlySales;
  const adMonthly = adFee * monthlySales;
  const otherMonthly = (insertionFee + fxFee) * monthlySales;
  const costsMonthly = (cogs + sellerShipping) * monthlySales;
  const totalFeesMonthly = perSaleFee * monthlySales;
  const netMonthly = grossMonthly - totalFeesMonthly - costsMonthly;
  const effectiveFeePct = itemPrice > 0 ? (perSaleFee / itemPrice) * 100 : 0;
  const marginPct = itemPrice > 0 ? (netProfitPerSale / itemPrice) * 100 : 0;

  return {
    currency: '$',
    itemPrice: round2(itemPrice),
    totalSale: round2(totalSale),
    category,
    finalValueFee: round2(finalValueFee),
    perOrderFee: round2(perOrderFee),
    intlFee: round2(intlFee),
    adFee: round2(adFee),
    insertionFee: round2(insertionFee),
    fxFee: round2(fxFee),
    perSaleFee: round2(perSaleFee),
    payoutPerSale: round2(payoutPerSale),
    netProfitPerSale: round2(netProfitPerSale),
    grossMonthly: round2(grossMonthly),
    finalValueMonthly: round2(finalValueMonthly),
    perOrderMonthly: round2(perOrderMonthly),
    intlMonthly: round2(intlMonthly),
    adMonthly: round2(adMonthly),
    insertionMonthly: round2(insertionFee * monthlySales),
    fxMonthly: round2(fxFee * monthlySales),
    otherMonthly: round2(otherMonthly),
    costsMonthly: round2(costsMonthly),
    totalFeesMonthly: round2(totalFeesMonthly),
    netMonthly: round2(netMonthly),
    effectiveFeePct: round2(effectiveFeePct),
    marginPct: round2(marginPct),
  };
}

export function comparePlatforms(salePrice = 49, monthlyVolume = 30) {
  const price = num(salePrice);
  const count = Math.round(num(monthlyVolume));
  const gross = price * count;

  // Every row is item-price only: no shipping, tax, COGS, FX or affiliate assumptions.
  const ttNoAff = calculateTikTokShop({ region: 'us', salePrice: price, referralRatePct: 6, affiliateRatePct: 0 });
  const whop = calculateWhop({ price, monthlySales: count, paymentMethod: 'card', payoutType: 'none' });
  const skool = calculateSkool({ memberPrice: price, activeMembers: count, plan: 'auto' });
  const patreon = calculatePatreon({ pledgePrice: price, patrons: count, planRatePct: 10, paymentMethod: 'us_card' });
  const whatnot = calculateWhatnot({ itemPrice: price, buyerShipping: 0, salesTax: 0, commissionPct: 8, cap1500: true });
  const vinted = calculateVinted({ listingPrice: price, region: 'us' });
  const kofiFree = calculateKofi({ amount: price, monthlyCount: count, saleType: 'shop', plan: 'free' });
  const kofiGold = calculateKofi({ amount: price, monthlyCount: count, saleType: 'shop', plan: 'gold' });
  const kofi = kofiGold.netMonthly > kofiFree.netMonthly ? kofiGold : kofiFree;
  const gumroadDirect = calculateGumroad({ price, monthlySales: count, channel: 'direct' });
  const depopUs = calculateDepop({ itemPrice: price, region: 'us', buyerShipping: 0, salesTax: 0 });
  const etsy = calculateEtsy({ itemPrice: price, monthlySales: count, offsiteAds: 'none' });
  const ebay = calculateEbay({ itemPrice: price, monthlySales: count, category: 'most' });

  const row = (data) => ({
    ...data,
    keptPct: gross > 0 ? round2((data.monthlyNet / gross) * 100) : 0,
  });

  return [
    row({
      name: 'Vinted (Private Seller)',
      slug: 'vinted-fee-calculator/',
      feePerSale: 0,
      netPerSale: vinted.sellerPayout,
      monthlyNet: round2(vinted.sellerPayout * count),
      effectiveFeePct: 0,
      ruleSummary: '0% seller fee (buyer pays protection fee)',
      itemOnly: true,
    }),
    row({
      name: 'Whop (US Card)',
      slug: 'whop-fee-calculator/',
      feePerSale: whop.perSaleFee,
      netPerSale: whop.netPerSale,
      monthlyNet: round2(whop.netPerSale * count),
      effectiveFeePct: price > 0 ? round2((whop.perSaleFee / price) * 100) : 0,
      ruleSummary: '$0/mo + 2.7% + $0.30 per sale',
    }),
    row({
      name: 'Depop US (Unboosted)',
      slug: 'depop-fee-calculator/',
      feePerSale: depopUs.totalFees,
      netPerSale: depopUs.payoutBeforeCogs,
      monthlyNet: round2(depopUs.payoutBeforeCogs * count),
      effectiveFeePct: depopUs.effectiveFeePct,
      ruleSummary: '0% selling fee + 3.3% + $0.45 processing',
      itemOnly: true,
    }),
    row({
      name: 'eBay Most Categories',
      slug: 'ebay-fee-calculator/',
      feePerSale: ebay.perSaleFee,
      netPerSale: ebay.payoutPerSale,
      monthlyNet: round2(ebay.payoutPerSale * count),
      effectiveFeePct: ebay.effectiveFeePct,
      ruleSummary: '13.6% final value + $0.40 per order',
      itemOnly: true,
    }),
    row({
      name: 'Etsy (No Offsite Ads)',
      slug: 'etsy-fee-calculator/',
      feePerSale: etsy.perSaleFee,
      netPerSale: etsy.payoutPerSale,
      monthlyNet: round2(etsy.payoutPerSale * count),
      effectiveFeePct: etsy.effectiveFeePct,
      ruleSummary: '6.5% transaction + 3% + $0.25 processing',
      itemOnly: true,
    }),
    row({
      name: 'TikTok Shop US (No Affiliate)',
      slug: 'tiktok-shop-fee-calculator/',
      feePerSale: ttNoAff.totalFees,
      netPerSale: round2(price - ttNoAff.totalFees),
      monthlyNet: round2((price - ttNoAff.totalFees) * count),
      effectiveFeePct: ttNoAff.effectiveFeePct,
      ruleSummary: '6% referral fee (excludes optional creator affiliate)',
    }),
    row({
      name: kofi === kofiGold ? 'Ko-fi Shop (Gold)' : 'Ko-fi Shop (Free)',
      slug: 'ko-fi-fee-calculator/',
      feePerSale: count > 0 ? round2((gross - kofi.netMonthly) / count) : 0,
      netPerSale: count > 0 ? round2(kofi.netMonthly / count) : 0,
      monthlyNet: kofi.netMonthly,
      effectiveFeePct: kofi.effectiveFeePct,
      ruleSummary: kofi === kofiGold ? '0% shop fee + $12/mo Gold + processing' : '5% shop fee + 2.9% + $0.30 processing',
    }),
    row({
      name: skool.activePlan === 'pro' ? 'Skool Pro ($99/mo)' : 'Skool Hobby ($9/mo)',
      slug: 'skool-fee-calculator/',
      feePerSale: count > 0 ? round2(skool.activeCost / count) : 0,
      netPerSale: count > 0 ? round2(skool.activeNet / count) : 0,
      monthlyNet: skool.activeNet,
      effectiveFeePct: skool.effectiveFeePct,
      ruleSummary: skool.activePlan === 'pro' ? '$99/mo + 2.9% + $0.30 per tx' : '$9/mo + 10% + $0.30 per tx',
    }),
    row({
      name: 'Whatnot (8% Standard)',
      slug: 'whatnot-fee-calculator/',
      feePerSale: whatnot.totalFees,
      netPerSale: whatnot.payoutBeforeCogs,
      monthlyNet: round2(whatnot.payoutBeforeCogs * count),
      effectiveFeePct: whatnot.effectiveFeePct,
      ruleSummary: '8% item price + 2.9% + $0.30 on item-only total',
      itemOnly: true,
    }),
    row({
      name: 'Patreon Standard (10%)',
      slug: 'patreon-fee-calculator/',
      feePerSale: patreon.totalFeesPerPledge,
      netPerSale: patreon.netPerPledge,
      monthlyNet: patreon.netMonthly,
      effectiveFeePct: patreon.effectiveFeePct,
      ruleSummary: '10% platform + 2.9% + $0.30 processing',
    }),
    row({
      name: 'Gumroad Direct (10% + $0.50)',
      slug: 'gumroad-fee-calculator/',
      feePerSale: gumroadDirect.totalFeePerSale,
      netPerSale: gumroadDirect.netPerSale,
      monthlyNet: gumroadDirect.netMonthly,
      effectiveFeePct: gumroadDirect.effectiveFeePct,
      ruleSummary: '10% + $0.50 + 2.9% + $0.30 processing',
    }),
  ].sort((a, b) => b.monthlyNet - a.monthlyNet);
}
