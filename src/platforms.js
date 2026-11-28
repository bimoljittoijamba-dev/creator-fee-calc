export const SITE = {
  name: 'CreatorFeeCalc',
  year: '2027',
  tagline: 'Free, instant 2027 fee and profit calculators for modern creator & commerce platforms.',
};

export const PLATFORMS = [
  {
    id: 'tiktok-shop',
    slug: 'tiktok-shop-fee-calculator',
    shortName: 'TikTok Shop',
    tag: 'E-Commerce',
    rateHeadline: '6% US / 9% UK referral + affiliate %',
    title: 'TikTok Shop Fee & Profit Calculator (2027 US & UK)',
    description:
      'Free 2027 TikTok Shop seller fee and profit margin calculator. Calculate US (6%) and UK (9%) referral fees, creator affiliate commissions, COGS, shipping, and target profit pricing.',
    h1: 'TikTok Shop Fee & Profit Calculator (2027)',
    subtitle:
      'Calculate your exact net payout after TikTok Shop referral fees, creator affiliate commissions, shipping, and product cost — or reverse-calculate your required listing price.',
    pills: ['US 6% & UK 9% Rates', 'Affiliate Commission %', 'Reverse Target Price Mode'],
    presets: [
      { label: '$24.99 Impulse Item', values: { salePrice: 24.99, referralRatePct: 6, affiliateRatePct: 15, cogs: 5, sellerShipping: 4 } },
      { label: '$49.00 Beauty Bundle', values: { salePrice: 49, referralRatePct: 6, affiliateRatePct: 20, cogs: 10, sellerShipping: 5 } },
      { label: '£35.00 UK Order', values: { region: 'uk', salePrice: 35, referralRatePct: 9, affiliateRatePct: 15, cogs: 8, sellerShipping: 3.5 } },
    ],
    formulaRows: [
      ['US Standard Referral Fee', '6% of item sale price (5% select jewelry/pre-owned; 3% new seller promo window)'],
      ['UK Standard Commission', '9% of item sale price inclusive of VAT (7% eligible electronics & beauty)'],
      ['Creator Affiliate Commission', 'Self-set seller rate (typically 10%–30% of sale price)'],
      ['Reverse Pricing Formula', '(Target Profit + Fixed Costs) ÷ (1 − Referral Rate − Affiliate Rate)'],
    ],
    faqs: [
      {
        q: 'What is the TikTok Shop seller fee in 2027?',
        a: 'In the US, TikTok Shop charges a standard 6% referral fee on most categories (with select 5% categories and temporary 3% new-seller promotions). In the UK, the standard commission rate is 9% (7% on eligible electronics and beauty subcategories).',
      },
      {
        q: 'Are creator affiliate commissions included in the TikTok Shop fee?',
        a: 'No. Affiliate commissions are separate from TikTok Shop’s referral fee. If you enroll products in the creator affiliate program at 15%, your combined platform + affiliate cut is 21% in the US (6% + 15%) or 24% in the UK (9% + 15%).',
      },
      {
        q: 'How do I price a TikTok Shop product for a target profit?',
        a: 'Switch the calculator above to "Target Profit → Price". Enter the dollar profit you want to pocket per order along with your COGS and shipping, and it solves the exact listing price automatically.',
      },
      {
        q: 'Does this calculator store my product costs?',
        a: 'No. Everything calculates locally inside your browser with zero tracking or server uploads.',
      },
    ],
  },
  {
    id: 'whop',
    slug: 'whop-fee-calculator',
    shortName: 'Whop',
    tag: 'Digital & Communities',
    rateHeadline: '$0/mo + 2.7% + $0.30 card fee',
    title: 'Whop Fee & Payout Calculator (2027)',
    description:
      'Calculate Whop card processing fees (2.7% + $0.30), international and FX surcharges, ACH fees, and payout fees to see your real monthly take-home revenue.',
    h1: 'Whop Fee & Payout Calculator (2027)',
    subtitle:
      'Estimate your per-sale and monthly take-home pay on Whop across domestic cards, ACH, international surcharges, currency conversion, and payout methods.',
    pills: ['$0 Monthly Fee', '2.7% + $0.30 US Card', 'International & Payout Math'],
    presets: [
      { label: '$29/mo × 50 Members', values: { price: 29, monthlySales: 50, paymentMethod: 'card', payoutType: 'standard_ach' } },
      { label: '$99 Course × 20 Sales', values: { price: 99, monthlySales: 20, paymentMethod: 'card', payoutType: 'standard_ach' } },
      { label: '$499 High-Ticket ACH', values: { price: 499, monthlySales: 10, paymentMethod: 'ach', payoutType: 'standard_ach' } },
    ],
    formulaRows: [
      ['Whop Monthly Software Fee', '$0/month (free to start)'],
      ['Domestic Credit / Debit Card', '2.7% + $0.30 per successful charge'],
      ['ACH Bank Transfer', '1.5% per transaction (capped at $5.00)'],
      ['International / FX Add-ons', '+1.5% for international cards; +1.0% if currency conversion applies'],
      ['Payout Fees', '$2.50 next-day ACH per withdrawal, or 4% + $2.50 for instant payouts'],
    ],
    faqs: [
      {
        q: 'What percentage does Whop take in 2027?',
        a: 'Whop charges no monthly subscription and 2.7% + $0.30 on domestic US card transactions. International cards add 1.5%, and currency conversion adds 1%.',
      },
      {
        q: 'How much are Whop payout fees?',
        a: 'Next-day ACH bank withdrawals carry a flat $2.50 payout fee, while instant bank payouts cost 4% + $2.50. Batching payouts weekly or monthly instead of daily keeps fixed payout fees low.',
      },
      {
        q: 'Is Whop cheaper than Skool or Patreon?',
        a: 'For most digital creators under $1,200/month—or anyone selling one-time digital products—Whop’s 2.7% + $0.30 with $0 monthly fee is significantly cheaper than Patreon (10% + processing) and Skool Hobby ($9/mo + 10% + $0.30).',
      },
    ],
  },
  {
    id: 'skool',
    slug: 'skool-fee-calculator',
    shortName: 'Skool',
    tag: 'Paid Communities',
    rateHeadline: 'Hobby $9+10% vs Pro $99+2.9%',
    title: 'Skool Fee & Hobby vs Pro Break-Even Calculator (2027)',
    description:
      'Compare Skool Hobby ($9/mo + 10% + $0.30) vs Skool Pro ($99/mo + 2.9% + $0.30) automatically. Find your exact break-even revenue and monthly net payout.',
    h1: 'Skool Fee & Hobby vs. Pro Calculator (2027)',
    subtitle:
      'Enter your membership price and member count to instantly see whether Skool Hobby ($9/mo) or Skool Pro ($99/mo) puts more cash in your bank.',
    pills: ['Hobby vs. Pro Auto-Compare', 'Exact $1,268 Break-Even', '$900+ Tier Logic'],
    presets: [
      { label: '$29 × 20 Members (Starter)', values: { memberPrice: 29, activeMembers: 20, plan: 'auto' } },
      { label: '$49 × 30 Members ($1,470/mo)', values: { memberPrice: 49, activeMembers: 30, plan: 'auto' } },
      { label: '$99 × 50 Members ($4,950/mo)', values: { memberPrice: 99, activeMembers: 50, plan: 'auto' } },
    ],
    formulaRows: [
      ['Skool Hobby Plan', '$9/month + 10% + $0.30 per transaction'],
      ['Skool Pro Plan (under $900)', '$99/month + 2.9% + $0.30 per transaction'],
      ['Skool Pro Plan ($900+)', '$99/month + 3.9% + $0.30 per single transaction ≥ $900'],
      ['Hobby → Pro Break-Even', '~$1,267.61/month in gross revenue (for memberships under $900)'],
    ],
    faqs: [
      {
        q: 'When should I upgrade from Skool Hobby to Skool Pro?',
        a: 'Once your community crosses ~$1,268/month in gross membership revenue, Skool Pro ($99/mo + 2.9% + $0.30) becomes cheaper than Skool Hobby ($9/mo + 10% + $0.30) because the 7.1% transaction savings outweigh the $90 monthly plan difference.',
      },
      {
        q: 'Why does Skool Pro switch to 3.9% on $900+ payments?',
        a: 'Skool’s Pro transaction fee is 2.9% + $0.30 for charges up to $899 and 3.9% + $0.30 for single charges of $900 or more.',
      },
      {
        q: 'Does Skool charge extra for Discovery sales?',
        a: 'Organic traffic you bring yourself only pays the plan + payment processing fees shown above. If you opt into Skool Discovery / Growth Boost promotions, platform-sourced conversions can carry an extra discovery revenue split.',
      },
    ],
  },
  {
    id: 'patreon',
    slug: 'patreon-fee-calculator',
    shortName: 'Patreon',
    tag: 'Memberships',
    rateHeadline: '10% platform + 2.9% + $0.30',
    title: 'Patreon Fee & Creator Payout Calculator (2027)',
    description:
      'Free 2027 Patreon fee calculator. Calculate the 10% Standard plan (or legacy 5%/8%/12% plans), card/PayPal processing, currency conversion, and Apple 30% iOS in-app fees.',
    h1: 'Patreon Fee & Payout Calculator (2027)',
    subtitle:
      'See how much you actually keep from Patreon pledges after the 10% platform fee, card or PayPal processing, optional currency conversion, and iOS in-app fees.',
    pills: ['10% Standard Plan', 'Legacy 5%/8%/12% Options', 'iOS 30% Fee Check'],
    presets: [
      { label: '$5 Tier × 200 Patrons', values: { pledgePrice: 5, patrons: 200, planRatePct: '10', paymentMethod: 'us_card' } },
      { label: '$15 Tier × 80 Patrons', values: { pledgePrice: 15, patrons: 80, planRatePct: '10', paymentMethod: 'us_card' } },
      { label: '$10 iOS App Pledge', values: { pledgePrice: 10, patrons: 50, planRatePct: '10', paymentMethod: 'ios_iap' } },
    ],
    formulaRows: [
      ['Standard Platform Fee (Post-Aug 2025)', '10% of gross pledges and digital shop sales'],
      ['Grandfathered Legacy Plans', 'Lite 5%, Pro 8%, or Premium 12% (if continuously published)'],
      ['US Card / Apple Pay / US PayPal', '2.9% + $0.30 per pledge (> $3)'],
      ['Non-US PayPal / Micro-Pledges', '3.9% + $0.30 (Non-US PayPal) or 5% + $0.10 (pledges ≤ $3)'],
      ['Apple iOS In-App Purchase', '30% Apple fee replaces standard payment processing (40% total with 10% platform fee)'],
    ],
    faqs: [
      {
        q: 'How much does Patreon take per $10 patron in 2027?',
        a: 'On the Standard 10% plan with a US card (2.9% + $0.30), Patreon takes $1.00 platform fee + $0.59 processing = $1.59 total (15.9%), leaving you $8.41 before payout/FX fees.',
      },
      {
        q: 'Why does the iOS App fee take 30%?',
        a: 'When fans subscribe inside the Patreon iOS app via Apple In-App Purchase, Apple deducts a 30% fee instead of standard 2.9% + $0.30 card processing. Encouraging members to join on the web avoids this extra cut.',
      },
      {
        q: 'Do smaller tiers lose a higher percentage?',
        a: 'Yes. Fixed per-transaction fees ($0.30) hit $3–$5 tiers much harder than $15–$25 tiers. Annual billing or bundling perks into a higher tier can noticeably increase net margins.',
      },
    ],
  },
  {
    id: 'whatnot',
    slug: 'whatnot-fee-calculator',
    shortName: 'Whatnot',
    tag: 'Live Auctions',
    rateHeadline: '8% item + 2.9%+$0.30 order total',
    title: 'Whatnot Seller Fee & Profit Calculator (2027)',
    description:
      'Accurate 2027 Whatnot seller fee calculator. Computes 8% (or 5%/4%/volume tier) commission on item price only, plus 2.9% + $0.30 processing on item + shipping + tax.',
    h1: 'Whatnot Seller Fee & Profit Calculator (2027)',
    subtitle:
      'Calculate Whatnot’s split fee structure accurately: seller commission applies only to the item price, while 2.9% + $0.30 processing applies to item + shipping + tax.',
    pills: ['Exact Split-Base Math', 'Category & Volume Tiers', '$1,500 Cap Toggle'],
    presets: [
      { label: '$25 Card / Break', values: { itemPrice: 25, buyerShipping: 4.5, salesTax: 2, commissionPct: '8', cogs: 10 } },
      { label: '$120 Sneakers / Vintage', values: { itemPrice: 120, buyerShipping: 8.5, salesTax: 9.6, commissionPct: '8', cogs: 60 } },
      { label: '$2,000 Luxury / Slab (Cap)', values: { itemPrice: 2000, buyerShipping: 12, salesTax: 160, commissionPct: '8', cap1500: true, cogs: 1300 } },
    ],
    formulaRows: [
      ['Standard Seller Commission', '8% on item sale price (5% Electronics, 4% Coins & Money, 3%–7% volume tiers)'],
      ['High-Value $1,500 Cap', '0% commission on the portion of a single item price above $1,500 (eligible categories)'],
      ['Payment Processing Fee', '2.9% + $0.30 calculated on (Item Price + Buyer Shipping + Sales Tax)'],
      ['Seller Payout Before COGS', 'Item Price − Commission Fee − Payment Processing Fee'],
    ],
    faqs: [
      {
        q: 'Does Whatnot charge 2.9% + $0.30 on shipping and sales tax?',
        a: 'Yes. While Whatnot’s 8% seller commission is calculated strictly on the item’s final sale price, the 2.9% + $0.30 payment processing fee applies to the total order amount (item price + buyer-paid shipping + sales tax).',
      },
      {
        q: 'How does the Whatnot $1,500 commission cap work?',
        a: 'In qualifying categories (such as TCG, Comics, Coins, Toys, Luxury Bags, Watches, and Jewelry), Whatnot charges 0% seller commission on the slice of a single item’s price above $1,500—only the 2.9% processing fee applies above $1,500.',
      },
      {
        q: 'Which Whatnot categories have lower commission?',
        a: 'Electronics carry a 5% baseline commission and Coins & Money carry a 4% commission, while high-volume sellers can unlock reduced 3%–7% commission tiers every 4 weeks.',
      },
    ],
  },
  {
    id: 'vinted',
    slug: 'vinted-fee-calculator',
    shortName: 'Vinted',
    tag: 'Resale Marketplace',
    rateHeadline: '0% seller fee (buyer pays ~5%+$0.70)',
    title: 'Vinted Seller Profit & Buyer Fee Calculator (2027)',
    description:
      'Free 2027 Vinted fee calculator for sellers and buyers. Verify your 0% seller fee payout after item cost or bumps, and estimate the buyer’s total checkout price.',
    h1: 'Vinted Seller & Buyer Fee Calculator (2027)',
    subtitle:
      'Private sellers pay 0% commission on Vinted. Check your net profit after optional Bumps/item cost, and see the exact Buyer Protection Fee total your buyer sees at checkout.',
    pills: ['0% Seller Commission', 'Buyer Checkout Preview', 'US / UK / EU Currencies'],
    presets: [
      { label: '$25 Clothing Sale (US)', values: { listingPrice: 25, region: 'us', buyerShipping: 4.5, bumpCost: 0, cogs: 8 } },
      { label: '£40 Jacket + £1.99 Bump', values: { listingPrice: 40, region: 'uk', buyerShipping: 3.29, bumpCost: 1.99, cogs: 12 } },
      { label: '€65 Designer Item (EU)', values: { listingPrice: 65, region: 'eu', buyerShipping: 5.5, bumpCost: 0, cogs: 25 } },
    ],
    formulaRows: [
      ['Seller Commission & Payout Fee', '0% / $0 (private sellers keep 100% of the listed sale price)'],
      ['Optional Seller Marketing', 'Vinted Bumps or Wardrobe Spotlight (deducted only if purchased)'],
      ['Buyer Protection Fee (Checkout)', 'Paid by buyer at checkout — ~5% of item price + $0.70 / £0.70 / €0.70'],
      ['Buyer Total Checkout Price', 'Listing Price + Buyer Protection Fee + Shipping'],
    ],
    faqs: [
      {
        q: 'Does Vinted really charge 0% seller fees in 2027?',
        a: 'Yes. For private sellers, Vinted charges zero listing fees and zero selling commissions—you receive 100% of the accepted item price. You only pay if you buy optional Bumps or Wardrobe Spotlights.',
      },
      {
        q: 'Why does the buyer see a higher price on Vinted?',
        a: 'Vinted shifts platform monetization to the buyer via a mandatory Buyer Protection Fee (typically ~5% + a flat $0.70/£0.70/€0.70 fee, varying slightly by region/tier) plus shipping at checkout.',
      },
      {
        q: 'Why check the buyer checkout price as a seller?',
        a: 'Knowing the buyer’s real total (item + Buyer Protection + shipping) helps you price items competitively when buyers send offers.',
      },
    ],
  },
  {
    id: 'ko-fi',
    slug: 'ko-fi-fee-calculator',
    shortName: 'Ko-fi',
    tag: 'Tips & Digital Shop',
    rateHeadline: '0% tips / 5% shop + Stripe/PayPal',
    title: 'Ko-fi Fee & Gold Break-Even Calculator (2027)',
    description:
      'Calculate Ko-fi fees in 2027 across 0% tips, 5% shop/membership fees, Ko-fi Gold ($12/mo), and Stripe/PayPal processing fees.',
    h1: 'Ko-fi Fee & Gold Break-Even Calculator (2027)',
    subtitle:
      'See how much you keep from Ko-fi donations, digital shop sales, and memberships after Stripe/PayPal processing—and when Ko-fi Gold ($12/mo) pays for itself.',
    pills: ['0% Tips (Non-Contributor)', '5% Shop vs. $12 Gold', '$240/mo Break-Even'],
    presets: [
      { label: '$5 Coffee Tip × 40', values: { amount: 5, monthlyCount: 40, saleType: 'tips', plan: 'free' } },
      { label: '$25 Digital Pack × 20', values: { amount: 25, monthlyCount: 20, saleType: 'shop', plan: 'free' } },
      { label: '$15 Membership × 35', values: { amount: 15, monthlyCount: 35, saleType: 'shop', plan: 'gold' } },
    ],
    formulaRows: [
      ['One-Time Tips / Donations (Free)', '0% Ko-fi platform fee (turn off "Contributor Mode" in settings to keep 0%)'],
      ['Shop, Memberships & Commissions (Free)', '5% Ko-fi platform fee per sale'],
      ['Ko-fi Gold ($12/month)', '0% Ko-fi fee on shop, memberships, and commissions (breaks even at $240/mo)'],
      ['Stripe / PayPal Processing', 'Standard ~2.9% + $0.30 per transaction (paid directly to processor)'],
    ],
    faqs: [
      {
        q: 'Does Ko-fi really take 0% in 2027?',
        a: 'Ko-fi takes 0% on one-time tips/donations (make sure "Contributor Mode" is toggled off in Payment Settings, as new accounts can default to 5%). For shop sales, memberships, and commissions, the free plan charges 5% unless you upgrade to Ko-fi Gold ($12/mo).',
      },
      {
        q: 'When is Ko-fi Gold ($12/month) worth it?',
        a: 'Once your monthly shop, commission, or membership sales exceed $240/month, saving the 5% fee ($12+) pays for the $12/month Ko-fi Gold subscription.',
      },
      {
        q: 'Does Ko-fi still charge Stripe or PayPal fees?',
        a: 'Yes. Payments settle directly into your Stripe or PayPal account, so standard card/PayPal processing (~2.9% + $0.30) still applies to every transaction.',
      },
    ],
  },
  {
    id: 'gumroad',
    slug: 'gumroad-fee-calculator',
    shortName: 'Gumroad',
    tag: 'Digital Products',
    rateHeadline: '10%+$0.50 direct / 30% Discover',
    title: 'Gumroad Fee & Net Payout Calculator (2027)',
    description:
      'Free 2027 Gumroad fee calculator. Compare Direct sales (10% + $0.50 + card processing), $20k+ volume discount (5% + $0.50), and Gumroad Discover (30% flat).',
    h1: 'Gumroad Fee & Payout Calculator (2027)',
    subtitle:
      'Calculate your exact Gumroad take-home on Direct links (10% + $0.50 plus Stripe/PayPal processing), $20k+ monthly tier (5% + $0.50), Discover (30% flat), or Mobile App sales (40%).',
    pills: ['10% + $0.50 Direct', '30% Discover (All-In)', '$20k/mo 5% Tier'],
    presets: [
      { label: '$29 Notion Template (Direct)', values: { price: 29, monthlySales: 35, channel: 'direct' } },
      { label: '$49 E-Book (Discover 30%)', values: { price: 49, monthlySales: 20, channel: 'discover' } },
      { label: '$99 Course ($20k+ Tier)', values: { price: 99, monthlySales: 250, channel: 'direct_20k' } },
    ],
    formulaRows: [
      ['Direct Sale (Own Traffic)', '10% + $0.50 Gumroad fee + separate payment processing (~2.9% + $0.30)'],
      ['High-Volume Tier ($20,000+/mo)', '5% + $0.50 Gumroad fee + separate payment processing (~2.9% + $0.30)'],
      ['Gumroad Discover Marketplace', '30% flat fee (payment processing included)'],
      ['iOS / Android Mobile App Sale', '40% flat fee (app store + processing included)'],
    ],
    faqs: [
      {
        q: 'Does Gumroad charge payment processing on top of 10% + $0.50?',
        a: 'Yes. On Direct sales, Gumroad charges 10% + $0.50 plus separate Stripe/PayPal processing (typically ~2.9% + $0.30), bringing total fees on a $29 product to roughly $4.54 (~15.7%).',
      },
      {
        q: 'What is included in Gumroad’s 30% Discover fee?',
        a: 'When a buyer finds your product through Gumroad Discover recommendations, Gumroad charges a flat 30% cut with payment processing already included (no extra 2.9% + $0.30 added).',
      },
      {
        q: 'Does Gumroad handle global VAT and sales tax?',
        a: 'Yes. Gumroad acts as the Merchant of Record, automatically collecting and remitting VAT/GST/sales tax worldwide.',
      },
    ],
  },
  {
    id: 'depop',
    slug: 'depop-fee-calculator',
    shortName: 'Depop',
    tag: 'Vintage & Streetwear',
    rateHeadline: '0% US/UK selling + 3.3%+$0.45',
    title: 'Depop Seller Fee & Profit Calculator (2027 US & UK)',
    description:
      'Free 2027 Depop seller fee calculator. Computes 0% US/UK selling fee, Depop Payments processing (3.3% + $0.45 US / 2.9% + £0.30 UK) on total order, and 12% Boosted fees.',
    h1: 'Depop Seller Fee & Profit Calculator (2027)',
    subtitle:
      'Calculate your exact Depop payout in the US and UK after 0% selling fees, Depop Payments processing on item + shipping + tax, optional 12% Boosted Listing fees, and COGS.',
    pills: ['0% US & UK Selling Fee', '3.3%+$0.45 US / 2.9%+£0.30 UK', '12% Boosted Toggle'],
    presets: [
      { label: '$35 Vintage Tee (US)', values: { itemPrice: 35, region: 'us', buyerShipping: 5.5, salesTax: 2.8, boosted: false, cogs: 10 } },
      { label: '$60 Boosted Jacket (US)', values: { itemPrice: 60, region: 'us', buyerShipping: 8, salesTax: 4.8, boosted: true, cogs: 20 } },
      { label: '£45 Streetwear (UK)', values: { itemPrice: 45, region: 'uk', buyerShipping: 3.99, salesTax: 0, boosted: false, cogs: 15 } },
    ],
    formulaRows: [
      ['US & UK Selling Commission', '0% commission on standard listings (10% in regions outside US/UK/AU)'],
      ['US Depop Payments Processing', '3.3% + $0.45 on total transaction (Item Price + Shipping + Sales Tax)'],
      ['UK Depop Payments Processing', '2.9% + £0.30 on total transaction (Item Price + Shipping + Tax)'],
      ['Boosted Listings (Optional)', '12% of item sale price when sold via a boosted interaction'],
    ],
    faqs: [
      {
        q: 'How much are Depop seller fees in 2027?',
        a: 'Depop charges 0% selling commission in the US and UK, but every sale pays Depop Payments processing on the total order (item + shipping + tax): 3.3% + $0.45 in the US, or 2.9% + £0.30 in the UK.',
      },
      {
        q: 'How much does Depop charge for Boosted Listings?',
        a: 'If an item sells through a Boosted Listing, Depop charges a 12% boosting fee on the item’s sale price (up from the older 8% rate).',
      },
      {
        q: 'Why is Depop processing slightly higher than 3.3% of my item price?',
        a: 'Depop Payments calculates 3.3% + $0.45 (US) on the entire buyer checkout amount—including shipping and sales tax—then deducts that fee from your payout.',
      },
    ],
  },
];
