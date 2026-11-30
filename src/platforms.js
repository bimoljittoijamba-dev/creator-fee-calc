const LAST_CHECKED = 'Nov 2026';

export const SITE = {
  name: 'CreatorFeeCalc',
  year: '2027',
  url: 'https://creatorfeecalc.pages.dev',
  lastChecked: LAST_CHECKED,
  tagline: 'Free, instant 2027 fee and profit calculators for modern creator & commerce platforms.',
  defaultDescription:
    'Free 2027 fee and profit calculators for TikTok Shop, Whop, Skool, Patreon, Whatnot, Vinted, Ko-fi, Gumroad and Depop. Compare what you keep, side by side.',
  ogImage: 'https://creatorfeecalc.pages.dev/assets/og-image.png',
  contactEmail: 'hello@creatorfeecalc.pages.dev',
  contactInbox: 'bimoljittoijamba@gmail.com',
  supportUrl: 'https://paypal.me/creatorfeecalc',
  gaMeasurementId: 'G-204M5Q7K4G',
  sponsorRate: '$15/month',
  noChangesNote: `No 2027 changes announced yet (checked ${LAST_CHECKED}).`,
  browserNote: 'Calculations run in your browser. Nothing you enter is sent to a server. Found a wrong fee? Tell us.',
};

export const PLATFORMS = [
  {
    id: 'tiktok-shop',
    slug: 'tiktok-shop-fee-calculator',
    shortName: 'TikTok Shop',
    tag: 'E-Commerce',
    keyFee: '6% US / 9% UK referral, plus affiliate',
    feeUrl: 'https://seller-us.tiktok.com/university/essay?knowledge_id=5982454398175018',
    relatedGuide: 'tiktok-shop-fees-2027-us-vs-uk',
    rateHeadline: '6% US / 9% UK referral + affiliate %',
    title: 'TikTok Shop Fee Calculator (2027)',
    description:
      'Calculate TikTok Shop referral fees (6% US / 9% UK), affiliate commissions, COGS, shipping and target-profit pricing.',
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
        a: 'No. Calculations run in your browser. Nothing you enter is sent to a server.',
      },
    ],
  },
  {
    id: 'whop',
    slug: 'whop-fee-calculator',
    shortName: 'Whop',
    tag: 'Digital & Communities',
    keyFee: '2.7% + $0.30, no monthly fee',
    feeUrl: 'https://docs.whop.com/fees',
    relatedGuide: 'whop-vs-patreon-vs-skool-fees',
    rateHeadline: '$0/mo + 2.7% + $0.30 card fee',
    title: 'Whop Fee Calculator (2027)',
    description:
      'Calculate Whop card processing (2.7% + $0.30), international and FX surcharges, ACH fees and payout fees to see your real take-home.',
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
    keyFee: 'Hobby $9 + 10% or Pro $99 + 2.9%',
    feeUrl: 'https://help.skool.com/article/86-subscriptions-and-payments-faq',
    relatedGuide: 'skool-hobby-vs-pro-break-even',
    rateHeadline: 'Hobby $9+10% vs Pro $99+2.9%',
    title: 'Skool Fee Calculator (2027)',
    description:
      'Compare Skool Hobby ($9/mo + 10% + $0.30) and Pro ($99/mo + 2.9% + $0.30), find your break-even and monthly net payout.',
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
    keyFee: '10% platform + 2.9% + $0.30 card',
    feeUrl: 'https://support.patreon.com/hc/en-us/articles/11111747095181-Creator-fees-overview',
    relatedGuide: 'whop-vs-patreon-vs-skool-fees',
    rateHeadline: '10% platform + 2.9% + $0.30',
    title: 'Patreon Fee Calculator (2027)',
    description:
      'Calculate the Patreon 10% Standard plan, legacy tiers, card/PayPal processing, currency conversion and Apple 30% iOS in-app fees.',
    h1: 'Patreon Fee & Payout Calculator (2027)',
    subtitle:
      'See how much you actually keep from Patreon pledges after the 10% platform fee, card or PayPal processing, optional currency conversion, and iOS in-app fees.',
    pills: ['10% Standard Plan', 'Legacy 5%/8%/11% Options', 'iOS 30% Fee Check'],
    presets: [
      { label: '$5 Tier × 200 Patrons', values: { pledgePrice: 5, patrons: 200, planRatePct: '10', paymentMethod: 'us_card' } },
      { label: '$15 Tier × 80 Patrons', values: { pledgePrice: 15, patrons: 80, planRatePct: '10', paymentMethod: 'us_card' } },
      { label: '$10 iOS App Pledge', values: { pledgePrice: 10, patrons: 50, planRatePct: '10', paymentMethod: 'ios_iap' } },
    ],
    formulaRows: [
      ['Standard Platform Fee (Post-Aug 2025)', '10% of gross pledges and digital shop sales'],
      ['Grandfathered Legacy Plans', 'Lite 5%, Pro 8%, or Premium 11% (if continuously published)'],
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
    keyFee: '8% item commission + 2.9% + $0.30',
    feeUrl: 'https://www.whatnot.com/seller/fees',
    relatedGuide: 'whatnot-vs-vinted-seller-fees',
    rateHeadline: '8% item + 2.9%+$0.30 order total',
    title: 'Whatnot Seller Fee Calculator (2027)',
    description:
      'Calculate Whatnot commission on item price only (8% or category tiers) plus 2.9% + $0.30 processing on item, shipping and tax.',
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
      ['Standard Seller Commission', '8% on item price (lower category/volume rates exist — e.g. 4% Coins & Money; verify current schedule)'],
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
        a: 'Whatnot lists lower rates for some categories (for example, Coins & Money at 4%) and volume tiers down to 7% or lower for high-volume sellers. Rates change by category and promotion, so confirm the current official schedule before pricing.',
      },
    ],
  },
  {
    id: 'vinted',
    slug: 'vinted-fee-calculator',
    shortName: 'Vinted',
    tag: 'Resale Marketplace',
    keyFee: '0% seller fee; buyer pays protection',
    feeUrl: 'https://www.vinted.com/help/342',
    relatedGuide: 'depop-vs-vinted-seller-fees-2027',
    rateHeadline: '0% seller fee (buyer pays ~5%+$0.70)',
    title: 'Vinted Fee Calculator (2027)',
    description:
      'Verify your 0% seller-fee payout after bumps or item cost, and estimate the buyer’s Buyer Protection Fee and checkout total.',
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
      ['Buyer Protection Fee (Checkout)', 'Paid by buyer — US often ~5% + $0.70; UK is variable (~3%–8% + £0.30–£0.80 per Vinted UK)'],
      ['Buyer Total Checkout Price', 'Listing Price + Buyer Protection Fee + Shipping'],
    ],
    faqs: [
      {
        q: 'Does Vinted really charge 0% seller fees in 2027?',
        a: 'Yes. For private sellers, Vinted charges zero listing fees and zero selling commissions—you receive 100% of the accepted item price. You only pay if you buy optional Bumps or Wardrobe Spotlights.',
      },
      {
        q: 'Why does the buyer see a higher price on Vinted?',
        a: 'Vinted shifts platform monetization to the buyer via a mandatory, variable Buyer Protection Fee (often ~5% + $0.70 in the US; Vinted UK states ~3%–8% + £0.30–£0.80) plus shipping at checkout. Sellers still pay 0% commission.',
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
    keyFee: '0% tips / 5% shop, Gold $12/mo',
    feeUrl: 'https://help.ko-fi.com/hc/en-us/articles/360002506494-Does-Ko-fi-take-a-fee',
    relatedGuide: 'ko-fi-free-vs-gold-vs-patreon',
    rateHeadline: '0% tips / 5% shop + Stripe/PayPal',
    title: 'Ko-fi Fee Calculator (2027)',
    description:
      'Calculate Ko-fi fees for tips (0% when Contributor is off), shop/memberships (5%), Gold ($12/mo) and separate processor fees.',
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
    keyFee: '10% + $0.50 direct / 30% Discover',
    feeUrl: 'https://gumroad.com/help/article/66-gumroads-fees',
    relatedGuide: 'gumroad-vs-whop-vs-ko-fi-fees',
    rateHeadline: '10%+$0.50 direct / 30% Discover',
    title: 'Gumroad Fee Calculator (2027)',
    description:
      'Compare Gumroad Direct (10% + $0.50 plus processing), the $20k/month 5% tier, Discover (30% flat) and mobile-app sales.',
    h1: 'Gumroad Fee & Payout Calculator (2027)',
    subtitle:
      'Calculate Gumroad take-home on Direct links (10% + $0.50 plus processing), the $20k+ monthly tier (5% + $0.50), Discover (30% flat), and an approximate in-app scenario (store fees vary — verify).',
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
      ['iOS / Android Mobile App Sale', 'Approximate 40% store-fee scenario only (unverified — check current app-store terms)'],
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
    keyFee: '0% US/UK selling + 3.3% + $0.45',
    feeUrl: 'https://www.depop.com/help/seller-fees-and-charges',
    relatedGuide: 'depop-vs-vinted-seller-fees-2027',
    rateHeadline: '0% US/UK selling + 3.3%+$0.45',
    title: 'Depop Seller Fee Calculator (2027)',
    description:
      'Calculate 0% US/UK/AU selling fee, Depop Payments processing (3.3% + $0.45 US / 2.9% + £0.30 UK / 2.6% + A$0.30 AU) and 12% Boosted fees.',
    h1: 'Depop Seller Fee & Profit Calculator (2027)',
    subtitle:
      'Calculate your exact Depop payout in the US, UK and Australia after 0% selling fees, Depop Payments processing on item + shipping + tax, optional 12% Boosted Listing fees, and COGS.',
    pills: ['0% US / UK / AU Selling Fee', 'US 3.3%+$0.45 · UK 2.9%+£0.30 · AU 2.6%+A$0.30', '12% Boosted Toggle'],
    presets: [
      { label: '$35 Vintage Tee (US)', values: { itemPrice: 35, region: 'us', buyerShipping: 5.5, salesTax: 2.8, boosted: false, cogs: 10 } },
      { label: '$60 Boosted Jacket (US)', values: { itemPrice: 60, region: 'us', buyerShipping: 8, salesTax: 4.8, boosted: true, cogs: 20 } },
      { label: '£45 Streetwear (UK)', values: { itemPrice: 45, region: 'uk', buyerShipping: 3.99, salesTax: 0, boosted: false, cogs: 15 } },
    ],
    formulaRows: [
      ['US / UK / AU Selling Commission', '0% on standard listings in all three regions; the “Other” option assumes 10% — verify locally'],
      ['US Depop Payments Processing', '3.3% + $0.45 on total transaction (Item Price + Shipping + Sales Tax)'],
      ['UK Depop Payments Processing', '2.9% + £0.30 on total transaction (Item Price + Shipping + Tax)'],
      ['AU Depop Payments Processing', '2.6% + A$0.30 on total transaction (Item Price + Shipping + Tax)'],
      ['Boosted Listings (Optional)', '12% of item sale price when sold via a boosted interaction'],
    ],
    faqs: [
      {
        q: 'How much are Depop seller fees in 2027?',
        a: 'Depop charges 0% selling commission in the US, UK and Australia, but every sale pays Depop Payments processing on the total order (item + shipping + tax): 3.3% + $0.45 in the US, 2.9% + £0.30 in the UK, and 2.6% + A$0.30 in Australia.',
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
  {
    id: 'stripe',
    slug: 'stripe-fee-calculator',
    shortName: 'Stripe',
    tag: 'Payment Processing',
    keyFee: '2.9% + $0.30 card, no monthly fee',
    feeUrl: 'https://stripe.com/us/pricing',
    relatedGuide: 'stripe-vs-paypal-fees-2027',
    rateHeadline: '2.9% + $0.30 card · 0.8% ACH max $5',
    title: 'Stripe Fee Calculator (2027)',
    description:
      'Calculate Stripe fees for cards (2.9% + $0.30), ACH (0.8%, max $5), international cards and currency conversion, then see real monthly take-home.',
    h1: 'Stripe Fee & Payout Calculator (2027)',
    subtitle:
      'See what a Stripe payment actually nets you after processing, international card surcharges and currency conversion — with no sign-up.',
    pills: ['2.9% + $0.30 Online Card', '0.8% ACH, Max $5', 'International & FX Add-ons'],
    presets: [
      { label: '$49 × 30 Card Sales', values: { amount: 49, monthlySales: 30, paymentMethod: 'card' } },
      { label: '$199 × 10 ACH', values: { amount: 199, monthlySales: 10, paymentMethod: 'ach' } },
      {
        label: '$99 × 20 Intl Cards',
        values: { amount: 99, monthlySales: 20, paymentMethod: 'card', international: true, currencyConvert: true },
      },
    ],
    formulaRows: [
      ['Domestic Online Card', '2.9% + $0.30 per successful US card payment on standard pricing'],
      ['In-Person Card', '2.7% + $0.05 per in-person payment'],
      ['ACH Direct Debit', '0.8% of the amount, capped at $5.00 per transaction'],
      ['International Card', '+1.5% when the card is issued outside the United States'],
      ['Currency Conversion', '+1.0% when conversion to your settlement currency is required'],
      ['Monthly / Setup Fees', '$0 on standard pay-as-you-go pricing'],
    ],
    faqs: [
      {
        q: 'What are Stripe fees in 2027?',
        a: 'On standard US pricing, Stripe charges 2.9% + $0.30 for online card payments, 2.7% + $0.05 in person, and 0.8% for ACH Direct Debit capped at $5.00 per transaction.',
      },
      {
        q: 'Does Stripe charge extra for international cards or currency conversion?',
        a: 'Yes. International cards add 1.5%, and currency conversion adds 1.0%. Both are applied on top of the base card rate in this calculator.',
      },
      {
        q: 'Does Stripe have a monthly fee?',
        a: 'No. Standard Stripe pricing has no setup fee, monthly fee, or hidden closure fee. Custom volume pricing is negotiated separately.',
      },
      {
        q: 'Does this calculator store my numbers?',
        a: 'No. Calculations run in your browser. Nothing you enter is sent to a server.',
      },
    ],
  },
  {
    id: 'paypal',
    slug: 'paypal-fee-calculator',
    shortName: 'PayPal',
    tag: 'Payment Processing',
    keyFee: 'Card from 2.89% + $0.29; PayPal 3.49% + $0.49',
    feeUrl: 'https://www.paypal.com/us/business/fees',
    relatedGuide: 'stripe-vs-paypal-fees-2027',
    rateHeadline: 'Card from 2.89% + $0.29 · PayPal 3.49% + $0.49',
    title: 'PayPal Fee Calculator (2027)',
    description:
      'Calculate PayPal US business fees: card processing from 2.89% + $0.29, PayPal/Venmo 3.49% + $0.49, Pay Later and Apple Pay, with monthly net.',
    h1: 'PayPal Business Fee & Payout Calculator (2027)',
    subtitle:
      'Compare PayPal, Venmo, card, Pay Later and Apple Pay rates side by side and see your real monthly take-home in seconds.',
    pills: ['Cards From 2.89% + $0.29', 'PayPal / Venmo 3.49% + $0.49', 'Pay Later & Apple Pay'],
    presets: [
      { label: '$49 × 30 PayPal', values: { amount: 49, monthlySales: 30, paymentMethod: 'paypal' } },
      { label: '$49 × 30 Cards', values: { amount: 49, monthlySales: 30, paymentMethod: 'card' } },
      { label: '$199 × 10 Pay Later', values: { amount: 199, monthlySales: 10, paymentMethod: 'paylater' } },
    ],
    formulaRows: [
      ['Card Processing', 'From 2.89% + $0.29 per transaction (US standard rate, volume-dependent)'],
      ['PayPal / Venmo', '3.49% + $0.49 per transaction'],
      ['Pay Later', '4.99% + $0.49 per transaction'],
      ['Apple Pay', '2.99% + $0.49 per transaction'],
      ['Monthly / Setup Fees', '$0 on a standard PayPal Business account'],
    ],
    faqs: [
      {
        q: 'What are PayPal business fees in 2027?',
        a: 'Current published US rates start at 2.89% + $0.29 for card processing and 3.49% + $0.49 for PayPal and Venmo payments. Pay Later is 4.99% + $0.49 and Apple Pay is 2.99% + $0.49.',
      },
      {
        q: 'Is the PayPal card rate guaranteed?',
        a: 'No. PayPal publishes the card rate as "starting at" 2.89% + $0.29, so your negotiated rate can differ by volume and account history. Check the official fee page before pricing.',
      },
      {
        q: 'Does PayPal charge a monthly fee?',
        a: 'A standard PayPal Business account has no monthly fee. Separate products such as PayPal Advanced Credit and Debit Card Processing or Payflow have their own schedules.',
      },
      {
        q: 'Does this calculator store my numbers?',
        a: 'No. Calculations run in your browser. Nothing you enter is sent to a server.',
      },
    ],
  },
  {
    id: 'etsy',
    slug: 'etsy-fee-calculator',
    shortName: 'Etsy',
    tag: 'Marketplace',
    keyFee: '6.5% transaction + 3% + $0.25 processing',
    feeUrl: 'https://help.etsy.com/hc/en-us/articles/115014483627-What-are-the-Fees-and-Taxes-for-Selling-on-Etsy',
    relatedGuide: 'etsy-vs-ebay-fees-2027',
    rateHeadline: '6.5% transaction · 3% + $0.25 processing · Offsite Ads capped $100',
    title: 'Etsy Fee Calculator (2027)',
    description:
      'Calculate Etsy seller fees: 6.5% transaction, 3% + $0.25 processing, $0.20 listing and Offsite Ads, with real monthly profit.',
    h1: 'Etsy Seller Fee & Profit Calculator (2027)',
    subtitle:
      'See what an Etsy order actually nets you after the 6.5% transaction fee, Etsy Payments processing, Offsite Ads and your product costs.',
    pills: ['6.5% Transaction Fee', '3% + $0.25 Processing', 'Offsite Ads 15% / 12% Cap $100'],
    presets: [
      { label: '$49 × 30 No Ads', values: { itemPrice: 49, monthlySales: 30, offsiteAds: 'none', cogs: 12 } },
      {
        label: '$49 × 30 With Offsite Ads',
        values: { itemPrice: 49, monthlySales: 30, offsiteAds: 'standard', cogs: 12 },
      },
      {
        label: '$120 × 10 Shipped Order',
        values: {
          itemPrice: 120,
          buyerShipping: 8,
          salesTax: 9,
          monthlySales: 10,
          offsiteAds: 'discounted',
          cogs: 35,
        },
      },
    ],
    formulaRows: [
      ['Listing Fee', '$0.20 per listing, renewed every 4 months; another $0.20 per extra quantity sold'],
      ['Transaction Fee', '6.5% of item price + buyer shipping + gift wrap (sales tax excluded)'],
      ['Payment Processing (US)', '3% + $0.25 of the full order total, including shipping and sales tax'],
      ['Offsite Ads', '15% below $10,000 trailing-12-month sales, 12% at or above $10,000; capped at $100 per order'],
      ['Currency Conversion', '2.5% when your listing currency differs from your payment account currency'],
      ['Regulatory Operating Fee', 'Varies by seller country — not included here; check your Etsy fee page'],
    ],
    faqs: [
      {
        q: 'What are Etsy seller fees in 2027?',
        a: 'Etsy charges $0.20 per listing, a 6.5% transaction fee on the item price plus shipping and gift wrap, and US payment processing of 3% + $0.25 on the full order including tax. Offsite Ads add 15% (or 12% for shops above $10,000 in trailing sales), capped at $100 per order.',
      },
      {
        q: 'Does Etsy charge the transaction fee on shipping and tax?',
        a: 'The 6.5% transaction fee applies to your item price plus any shipping and gift wrap you charge, but not to sales tax. Etsy Payments processing of 3% + $0.25 is charged on the full buyer total including shipping and tax.',
      },
      {
        q: 'What is the Etsy Offsite Ads cap?',
        a: 'The Offsite Ads fee is capped at $100 for a single order, no matter how large. It only applies when Etsy attributes an order to one of its off-site advertising placements.',
      },
      {
        q: 'Does this calculator store my numbers?',
        a: 'No. Calculations run in your browser. Nothing you enter is sent to a server.',
      },
    ],
  },
  {
    id: 'ebay',
    slug: 'ebay-fee-calculator',
    shortName: 'eBay',
    tag: 'Marketplace',
    keyFee: '13.6% final value + $0.40 per order',
    feeUrl: 'https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822',
    relatedGuide: 'etsy-vs-ebay-fees-2027',
    rateHeadline: '13.6% + $0.40 most categories · 1.65% international',
    title: 'eBay Fee Calculator (2027)',
    description:
      'Calculate eBay final value fees (13.6% + $0.40), international fees, promoted listing costs and your real monthly take-home.',
    h1: 'eBay Seller Fee & Profit Calculator (2027)',
    subtitle:
      'Work out your true eBay payout after final value fees, per-order fees, international surcharges, ads and product costs — in seconds.',
    pills: ['13.6% + $0.40 Most Categories', '1.65% International Fee', 'Optional Promoted Listings'],
    presets: [
      { label: '$49 × 30 Most Categories', values: { itemPrice: 49, monthlySales: 30, category: 'most', cogs: 15 } },
      {
        label: '$24 × 50 Small Orders',
        values: { itemPrice: 24, monthlySales: 50, category: 'most', cogs: 7 },
      },
      {
        label: '$199 × 10 Sneakers + 5% Ad',
        values: { itemPrice: 199, monthlySales: 10, category: 'sneakers', adRatePct: 5, cogs: 70 },
      },
    ],
    formulaRows: [
      ['Insertion Fees', 'First 250 listings free per month, then $0.35 per listing'],
      ['Final Value Fee (Most)', '13.6% of total sale up to $7,500 per item, then 2.35% above $7,500'],
      ['Per-Order Fee', '$0.30 when the total sale is $10 or less, $0.40 above $10'],
      ['Category Exceptions', 'Books/media 15.3%; collectible cards 13.25%; sneakers $150+ 8% with no per-order fee'],
      ['International Fee', '1.65% of the total sale when the buyer or delivery address is outside the US'],
      ['Currency Conversion', '3% when eBay converts funds for a US-registered seller'],
      ['Promoted Listings', 'Optional ad rate you set (2%–100%), charged only on attributed sales'],
    ],
    faqs: [
      {
        q: 'What are eBay seller fees in 2027?',
        a: 'For most categories eBay charges a 13.6% final value fee on the total amount of the sale up to $7,500 per item (2.35% above that), plus $0.30 per order at $10 or less and $0.40 above $10. There is no separate third-party payment processing fee.',
      },
      {
        q: 'Does eBay charge the final value fee on shipping and sales tax?',
        a: 'Yes. eBay calculates its final value fee on the total amount of the sale, which includes the item price, handling, buyer-paid shipping and sales tax. This is why the fee is higher than 13.6% of the item price alone.',
      },
      {
        q: 'When does eBay charge the 1.65% international fee?',
        a: 'eBay charges 1.65% of the total sale if the delivery address or the buyer’s registered address is outside the US, unless you use eBay International Shipping for an eligible listing. Sellers outside the US use their local fee schedule instead.',
      },
      {
        q: 'Does this calculator store my numbers?',
        a: 'No. Calculations run in your browser. Nothing you enter is sent to a server.',
      },
    ],
  },
];
