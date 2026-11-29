export const BLOG_POSTS = [
  {
    slug: 'etsy-vs-ebay-fees-2027',
    navLabel: 'Etsy vs eBay fees',
    title: 'Etsy vs eBay Fees 2027: Which Costs Less?',
    description:
      "Compare Etsy's 6.5% + 3% + $0.25 fees with eBay's 13.6% + $0.40 final value fee, including shipping, tax, ads and real per-sale profit.",
    date: '2026-11-29',
    readTime: '5 min read',
    category: 'Marketplace',
    relatedSlug: 'etsy-fee-calculator',
    relatedLabel: 'Open Etsy Calculator',
    excerpt:
      'eBay takes a bigger headline cut, but Etsy Offsite Ads can flip the result. Here is the real math on $20, $100 and shipped orders.',
    tldr: [
      'On a $100 item with no shipping or ads, Etsy costs $9.75 and eBay costs $14.00.',
      'eBay’s 13.6% final value fee includes buyer-paid shipping and sales tax — Etsy’s 6.5% transaction fee does not include tax.',
      'Etsy Offsite Ads add 15% (or 12%), capped at $100 — enough to make eBay cheaper on attributed orders.',
    ],
    contentHtml: `
      <p>Etsy and eBay look like opposite ends of the fee spectrum: Etsy advertises <strong>6.5%</strong>, while eBay’s most-categories final value fee is <strong>13.6% + $0.40</strong>. But the two platforms calculate that percentage on different bases, and Etsy’s optional Offsite Ads can add more than eBay’s entire fee.</p>

      <div class="callout">
        <strong>Quick 2027 Takeaway:</strong> On a $100 item with no shipping or tax, Etsy takes $9.75 and eBay takes $14.00. Add a $15 Offsite Ads charge on Etsy and eBay becomes the cheaper platform by $9.25.
      </div>

      <h2>1. Published US Fees (Checked Nov 2026)</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Fee</th><th>Etsy (US)</th><th>eBay (US)</th></tr>
          </thead>
          <tbody>
            <tr><td>Listing / insertion</td><td>$0.20 per listing, renews every 4 months</td><td>First 250 free per month, then $0.35</td></tr>
            <tr><td>Commission on sale</td><td>6.5% transaction fee</td><td>13.6% final value fee (most categories)</td></tr>
            <tr><td>Per-order fee</td><td>None</td><td>$0.30 at $10 or less, $0.40 above $10</td></tr>
            <tr><td>Payment processing</td><td>3% + $0.25</td><td>Included — no separate processing fee</td></tr>
            <tr><td>Fee base</td><td>Item + shipping + gift wrap (tax excluded for 6.5%)</td><td>Total sale: item + shipping + tax + handling</td></tr>
            <tr><td>Optional ads</td><td>Offsite Ads 15% / 12%, capped at $100 per order</td><td>Promoted Listings rate you set (2%–100%)</td></tr>
            <tr><td>International / FX</td><td>2.5% currency conversion</td><td>1.65% international fee; 3% FX conversion</td></tr>
          </tbody>
        </table>
      </div>
      <p>No 2027-dated fee change was announced by either platform as of Nov 2026.</p>

      <h2>2. Real Cost on $20 and $100 Items</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Order</th><th>Etsy total fees</th><th>Etsy net</th><th>eBay total fees</th><th>eBay net</th></tr>
          </thead>
          <tbody>
            <tr><td>$20 item, no shipping</td><td>$1.30 + $0.85 = $2.15</td><td>$17.85</td><td>$2.72 + $0.40 = $3.12</td><td>$16.88</td></tr>
            <tr><td>$100 item, no shipping</td><td>$6.50 + $3.25 = $9.75</td><td>$90.25</td><td>$13.60 + $0.40 = $14.00</td><td>$86.00</td></tr>
            <tr><td>$100 item + $10 shipping</td><td>$7.15 + $3.55 = $10.70</td><td>$89.30</td><td>$14.96 + $0.40 = $15.36</td><td>$84.64</td></tr>
            <tr><td>$100 item with Etsy Offsite Ads (15%)</td><td>$9.75 + $15.00 = $24.75</td><td>$75.25</td><td>$14.00</td><td>$86.00</td></tr>
          </tbody>
        </table>
      </div>
      <p>These figures exclude product cost, packaging and your own shipping expense. Enter those in the linked calculators to see true profit.</p>

      <h2>3. The Fine Print That Changes the Winner</h2>
      <p><strong>Tax is the big difference.</strong> eBay charges 13.6% on the total amount of the sale, which includes sales tax collected from the buyer. Etsy’s 6.5% transaction fee excludes tax, though its 3% + $0.25 processing fee is charged on the full buyer total. In states with high sales tax, eBay’s effective cut rises noticeably.</p>
      <p><strong>Ads are the other swing.</strong> Etsy Offsite Ads only apply when Etsy attributes an order to its off-site placements, and the fee never exceeds $100 on a single order. eBay Promoted Listings charges only the ad rate you set, and only on attributed sales. On high-ticket items the $100 Etsy cap can be a genuine advantage.</p>
      <p><strong>Categories matter.</strong> eBay books, movies and music are 15.3%, athletic shoes at $150+ are 8% with no per-order fee, and collectible cards are 13.25%. Etsy’s 6.5% applies uniformly, but sellers in some countries face extra regulatory operating fees.</p>

      <h2>4. Which Should You Choose?</h2>
      <p>For low-ticket handmade items with no ad attribution, Etsy is usually cheaper. For high-ticket items in eBay’s discounted categories, or when your Etsy orders come through Offsite Ads, eBay often wins. Use both calculators with your real shipping, tax and product costs before deciding where to list.</p>

      <h2>Verification Notes</h2>
      <p>Etsy rates were checked against Etsy’s official Help Center fee article in Nov 2026. eBay rates were checked against eBay’s official US seller fees page in Nov 2026. Optional ad rates, regulatory operating fees and negotiated rates are not included.</p>
    `,
  },
  {
    slug: 'stripe-vs-paypal-fees-2027',
    navLabel: 'Stripe vs PayPal fees',
    title: 'Stripe vs PayPal Fees 2027: Real Take-Home',
    description:
      'Compare Stripe (2.9% + $0.30) with PayPal business rates (cards from 2.89% + $0.29, PayPal 3.49% + $0.49) and see what creators actually keep.',
    date: '2026-11-29',
    readTime: '4 min read',
    category: 'Payments',
    relatedSlug: 'stripe-fee-calculator',
    relatedLabel: 'Open Stripe Calculator',
    excerpt:
      'The headline percentages are close, but the fixed fee and payment method decide what actually lands in your bank account.',
    tldr: [
      'Stripe US cards: 2.9% + $0.30, so $100 nets $96.80.',
      'PayPal cards start at 2.89% + $0.29 ($96.82); PayPal/Venmo is 3.49% + $0.49 ($96.02).',
      'Stripe ACH is 0.8% capped at $5 — the cheapest option on larger US payments.',
    ],
    contentHtml: `
      <p>Stripe and PayPal both advertise rates that look almost identical. The difference in your bank account comes down to the <strong>fixed per-transaction fee</strong> and which payment method your customer actually uses.</p>

      <div class="callout">
        <strong>Quick 2027 Takeaway:</strong> On a $100 US card payment, Stripe takes $3.20 (2.9% + $0.30) and PayPal cards take $3.18 (2.89% + $0.29). But a PayPal/Venmo payment takes $3.98, and Stripe ACH takes just $0.80.
      </div>

      <h2>1. Published US Rates (Checked Nov 2026)</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Payment method</th><th>Published rate</th><th>Fee on $100</th><th>You keep</th></tr>
          </thead>
          <tbody>
            <tr><td>Stripe online card</td><td>2.9% + $0.30</td><td>$3.20</td><td>$96.80</td></tr>
            <tr><td>Stripe in-person card</td><td>2.7% + $0.05</td><td>$2.75</td><td>$97.25</td></tr>
            <tr><td>Stripe ACH Direct Debit</td><td>0.8%, max $5</td><td>$0.80</td><td>$99.20</td></tr>
            <tr><td>PayPal card processing</td><td>From 2.89% + $0.29</td><td>$3.18</td><td>$96.82</td></tr>
            <tr><td>PayPal / Venmo</td><td>3.49% + $0.49</td><td>$3.98</td><td>$96.02</td></tr>
            <tr><td>PayPal Pay Later</td><td>4.99% + $0.49</td><td>$5.48</td><td>$94.52</td></tr>
            <tr><td>Apple Pay via PayPal</td><td>2.99% + $0.49</td><td>$3.48</td><td>$96.52</td></tr>
          </tbody>
        </table>
      </div>
      <p>Stripe adds <strong>+1.5%</strong> for internationally issued cards and <strong>+1.0%</strong> for currency conversion. Neither rate includes chargebacks, disputes or optional add-on products.</p>

      <h2>2. Why the Fixed Fee Matters More Than the Percentage</h2>
      <p>On a $100 sale, a few cents barely register. On a $10 tip or single-item sale, the fixed fee dominates: Stripe's 2.9% + $0.30 is $0.59 — an effective <strong>5.9%</strong>. PayPal's 3.49% + $0.49 on a $10 PayPal payment is $0.84, or <strong>8.4%</strong>. Low-ticket creators feel this far more than high-ticket sellers.</p>

      <h2>3. Which Is Cheaper for You?</h2>
      <p>For standard US card sales the two are effectively tied. PayPal is cheaper by two cents on $100, but its published card rate is explicitly "starting at" and varies with volume. Stripe becomes clearly cheaper when you can move customers to <strong>ACH</strong>, or when you accept international cards without conversion. PayPal becomes more expensive when buyers choose Pay Later or fund with PayPal/Venmo balance.</p>
      <p>Use the linked calculators to plug in your own price and monthly volume, then compare the real monthly number rather than the marketing percentage.</p>

      <h2>Verification Notes</h2>
      <p>Stripe's standard US rates were checked against its published pricing page in Nov 2026 (the page geo-redirects outside the US). PayPal's US rates come from its official business fees page, also checked Nov 2026; the card rate is a published starting rate, not a guarantee.</p>
    `,
  },
  {
    slug: 'tiktok-shop-fees-2027-us-vs-uk',
    navLabel: 'TikTok Shop fees',
    title: 'TikTok Shop Seller Fees in 2027 (US vs. UK): Referral Fees, Affiliate Cuts & Real Profit Math',
    description:
      'Complete 2027 breakdown of TikTok Shop seller fees in the US (6%) and UK (9%), creator affiliate commissions, FBT shipping costs, and how to price products for profit.',
    date: '2026-11-28',
    readTime: '5 min read',
    category: 'E-Commerce',
    relatedSlug: 'tiktok-shop-fee-calculator',
    relatedLabel: 'Open TikTok Shop Calculator',
    excerpt:
      'Why a 6% referral fee turns into a 21%–26% cut once creator affiliate commissions kick in—and the exact formula to avoid losing money on viral orders.',
    tldr: [
      'US referral is 6% of the item price; UK commission is 9%.',
      'A 15% creator affiliate commission lifts the US cut to 21% before COGS and shipping.',
      'Price from target profit: (profit + costs) ÷ (1 − referral − affiliate).',
    ],
    contentHtml: `
      <p>Many first-time TikTok Shop merchants price their products assuming TikTok only takes <strong>6% in the US</strong> (or <strong>9% in the UK</strong>). Then their first creator video goes viral, affiliate commissions trigger, shipping adds up, and net margins disappear.</p>

      <div class="callout">
        <strong>Quick 2027 Takeaway:</strong> In the US, standard TikTok Shop referral fees are <strong>6%</strong> (with 5% on select categories). In the UK, the standard commission is <strong>9%</strong> (7% on eligible electronics and beauty). On top of that, creator affiliate commissions typically run <strong>10%–20%</strong>.
      </div>

      <h2>1. US vs. UK TikTok Shop Fee Rates (2027)</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Fee Component</th><th>United States (US)</th><th>United Kingdom (UK)</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Standard Referral / Commission</strong></td><td>6% on most categories</td><td>9% (inclusive of VAT)</td></tr>
            <tr><td><strong>Reduced Category Tier</strong></td><td>5% (select jewelry / pre-owned)</td><td>7% (eligible electronics &amp; beauty)</td></tr>
            <tr><td><strong>New Seller Promo</strong></td><td>~3% during initial 30-day window</td><td>Periodic seller mission incentives</td></tr>
            <tr><td><strong>Creator Affiliate Commission</strong></td><td>10%–30% (seller-configured)</td><td>10%–30% (seller-configured)</td></tr>
          </tbody>
        </table>
      </div>

      <h2>2. Real Order Example: A \$39.99 Product</h2>
      <p>Suppose you sell a skincare bundle in the US for <strong>\$39.99</strong> with an \$8.50 product cost (COGS), \$4.50 shipping/FBT cost, and a 15% creator affiliate commission:</p>
      <ul>
        <li><strong>TikTok 6% Referral Fee:</strong> -\$2.40</li>
        <li><strong>15% Creator Affiliate Cut:</strong> -\$6.00</li>
        <li><strong>COGS + Shipping:</strong> -\$13.00</li>
        <li><strong>Net Seller Profit:</strong> <strong>\$18.59 (46.5% margin)</strong></li>
      </ul>
      <p>Now imagine you raise affiliate commission to 25% to attract bigger creators and spend \$6.00 per order on Spark Ads. Your net profit drops to <strong>\$8.59</strong>—more than cut in half on the exact same sale price.</p>

      <h2>3. Use the Reverse Target-Profit Formula</h2>
      <p>Instead of guessing a retail price, work backward from the exact dollar profit you want per order:</p>
      <p><code>Required Price = (Target Profit + COGS + Shipping + Ads) ÷ (1 − Referral Rate − Affiliate Rate)</code></p>
      <p>To keep \$15.00 net profit on an item costing \$13.00 total with 6% referral + 15% affiliate (21% combined fees), you divide \$28.00 by <code>0.79</code> = <strong>\$35.44 minimum listing price</strong>.</p>
    `,
  },
  {
    slug: 'skool-hobby-vs-pro-break-even',
    navLabel: 'Skool Hobby vs Pro',
    title: 'Skool Hobby vs. Pro in 2027: The Exact $1,268/Month Break-Even Point',
    description:
      'Should you pick Skool Hobby ($9/mo + 10%) or Skool Pro ($99/mo + 2.9%)? Here is the exact break-even calculation and when upgrading saves you money.',
    date: '2026-11-28',
    readTime: '4 min read',
    category: 'Communities',
    relatedSlug: 'skool-fee-calculator',
    relatedLabel: 'Open Skool Break-Even Calculator',
    excerpt:
      'Skool’s $9/month Hobby tier looks cheap until transaction fees cross $90/month. Here is the exact member count where Pro becomes cheaper.',
    tldr: [
      'Hobby costs $9/mo + 10% + $0.30; Pro costs $99/mo + 2.9% + $0.30.',
      'The 7.1% transaction saving offsets the $90 plan gap at ~$1,268/mo gross.',
      'Single charges of $900+ move to 3.9% on Pro, raising the break-even.',
    ],
    contentHtml: `
      <p>Skool offers two straightforward pricing plans in 2027: <strong>Hobby (\$9/month)</strong> and <strong>Pro (\$99/month)</strong>. Because both plans charge a flat \$0.30 per transaction, the decision comes down entirely to the percentage cut: <strong>10% on Hobby</strong> versus <strong>2.9% on Pro</strong> (3.9% on single charges of \$900+).</p>

      <h2>The Exact Break-Even Math</h2>
      <p>Upgrading from Hobby (\$9) to Pro (\$99) costs an extra <strong>\$90/month</strong> in fixed software subscription, while saving you <strong>7.1%</strong> (10% − 2.9%) on every membership payment under \$900.</p>
      <p><code>\$90 ÷ 0.071 = \$1,267.61 / month</code></p>

      <div class="callout good">
        <strong>Rule of Thumb:</strong> If your community makes <strong>under \$1,268/month</strong>, stay on Skool Hobby. The moment you pass <strong>\$1,268/month</strong> (for example, 26 members at \$49/mo), switching to Skool Pro immediately saves money every month.
      </div>

      <h2>Side-by-Side Comparison at Different Revenue Levels</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Monthly Revenue</th><th>Hobby Net (\$9 + 10% + \$0.30)</th><th>Pro Net (\$99 + 2.9% + \$0.30)</th><th>Winner</th></tr>
          </thead>
          <tbody>
            <tr><td>\$490 (10 × \$49)</td><td>\$429.00</td><td>\$373.79</td><td><strong>Hobby (+\$55.21)</strong></td></tr>
            <tr><td>\$1,470 (30 × \$49)</td><td>\$1,305.00</td><td>\$1,319.37</td><td><strong>Pro (+\$14.37)</strong></td></tr>
            <tr><td>\$4,950 (50 × \$99)</td><td>\$4,431.00</td><td>\$4,692.45</td><td><strong>Pro (+\$261.45)</strong></td></tr>
          </tbody>
        </table>
      </div>

      <h2>Watch Out for High-Ticket (\$900+) Payments</h2>
      <p>On Skool Pro, single transactions of <strong>\$900 or more</strong> carry a <strong>3.9% + \$0.30</strong> transaction rate instead of 2.9%. That shifts the break-even point slightly higher to <strong>\$1,475.41/month</strong> (<code>\$90 ÷ 0.061</code>), though most high-ticket coaches cross that in just two sales.</p>
    `,
  },
  {
    slug: 'whop-vs-patreon-vs-skool-fees',
    navLabel: 'Whop vs Patreon vs Skool',
    title: 'Whop vs. Patreon vs. Skool (2027 Fee Comparison): Where Creators Keep the Most Money',
    description:
      'Compare 2027 creator fees across Whop (2.7% + $0.30), Patreon (10% + 2.9%), and Skool ($9/$99 + tx fees) on $1,000 to $10,000/month.',
    date: '2026-11-28',
    readTime: '6 min read',
    category: 'Creator Economy',
    relatedSlug: 'whop-fee-calculator',
    relatedLabel: 'Compare With Whop Calculator',
    excerpt:
      'A 10% platform fee doesn’t sound dramatic—until you compare how much cash stays in your pocket over 12 months at $3,000/month.',
    tldr: [
      'Whop charges 2.7% + $0.30 per card sale and no monthly fee.',
      'Patreon takes 10% plus 2.9% + $0.30 on web pledges.',
      'Skool Pro’s $99/mo plan beats Hobby once revenue passes ~$1,268/mo.',
    ],
    contentHtml: `
      <p>Choosing between <strong>Whop</strong>, <strong>Patreon</strong>, and <strong>Skool</strong> isn't just about features—it can mean a difference of <strong>\$3,000 to \$5,000 per year</strong> in platform fees on a modest 50-member community.</p>

      <h2>2027 Fee Structures at a Glance</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Platform</th><th>Monthly Software Fee</th><th>Per-Sale Fee (US Card)</th><th>Hidden / Extra Traps</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Whop</strong></td><td>\$0/mo</td><td>2.7% + \$0.30</td><td>+1.5% intl card, +1% FX, \$2.50 ACH payout</td></tr>
            <tr><td><strong>Skool Hobby</strong></td><td>\$9/mo</td><td>10% + \$0.30</td><td>High 10% cut above \$1,268/mo</td></tr>
            <tr><td><strong>Skool Pro</strong></td><td>\$99/mo</td><td>2.9% + \$0.30 (&lt;\$900)</td><td>3.9% on single charges ≥ \$900</td></tr>
            <tr><td><strong>Patreon Standard</strong></td><td>\$0/mo</td><td>10% platform + 2.9% + \$0.30</td><td>30% Apple iOS In-App fee if fan joins on iOS</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Real Take-Home on \$2,450/Month (50 Members × \$49)</h2>
      <ul>
        <li><strong>Whop:</strong> Keeps ~<strong>\$2,368.85/mo</strong> (with 4 weekly \$2.50 ACH payouts subtracted → \$2,358.85)</li>
        <li><strong>Skool Pro:</strong> Keeps <strong>\$2,264.95/mo</strong> (\$99 sub + 2.9% + \$0.30)</li>
        <li><strong>Skool Hobby:</strong> Keeps <strong>\$2,181.00/mo</strong> (\$9 sub + 10% + \$0.30)</li>
        <li><strong>Patreon Standard (Web):</strong> Keeps <strong>\$2,118.95/mo</strong> (10% + 2.9% + \$0.30)</li>
      </ul>

      <div class="callout warn">
        <strong>Patreon iOS Warning:</strong> If a fan joins inside Patreon’s iOS app via Apple In-App Purchase, Apple deducts <strong>30%</strong> instead of 2.9% + \$0.30—meaning <strong>40% total</strong> goes to platform + Apple fees on that pledge. Always link fans to sign up via mobile/desktop web.
      </div>

      <h2>Which One Should You Pick?</h2>
      <p><strong>Whop</strong> wins purely on take-home margin for digital downloads, courses, software access, and Discord/Telegram communities. <strong>Skool Pro</strong> is strong if you want an all-in-one course + leaderboard community without cobbling tools together. <strong>Patreon</strong> makes sense mainly when you rely on fan discovery and media hosting—just watch the web vs. iOS signup link.</p>
    `,
  },
  {
    slug: 'whatnot-vs-vinted-seller-fees',
    navLabel: 'Whatnot vs Vinted',
    title: 'Whatnot vs. Vinted Seller Fees in 2027: Why Shipping & Buyer Protection Change Your Margin',
    description:
      'Learn the exact difference between Whatnot’s split fee math (commission on item vs. processing on total order) and Vinted’s 0% seller fee model.',
    date: '2026-11-28',
    readTime: '5 min read',
    category: 'Resale & Auctions',
    relatedSlug: 'whatnot-fee-calculator',
    relatedLabel: 'Open Whatnot Fee Calculator',
    excerpt:
      'Many Whatnot sellers underestimate fees because 2.9% + $0.30 applies to shipping and sales tax too—while Vinted flips the fee onto the buyer.',
    tldr: [
      'Whatnot’s 8% commission applies to the item only; processing applies to item + shipping + tax.',
      'Vinted private sellers pay 0% seller commission.',
      'Buyers pay a variable Vinted protection fee at checkout, not the seller.',
    ],
    contentHtml: `
      <p>Resellers expanding across live auctions and peer-to-peer marketplaces in 2027 often compare <strong>Whatnot</strong> and <strong>Vinted</strong>. On the surface, one charges ~8% and the other charges 0%—but the real math lives in <strong>how shipping, tax, and buyer checkout fees</strong> are handled.</p>

      <h2>Whatnot’s Split-Base Fee Formula</h2>
      <p>Whatnot calculates its two fees on <em>different totals</em>:</p>
      <ul>
        <li><strong>Seller Commission:</strong> 8% standard on the item's hammer price, with lower category and volume rates (for example, 4% coins) and a 0% cap above \$1,500 on eligible collectibles/luxury items. Check Whatnot’s current schedule for exact categories.</li>
        <li><strong>Payment Processing (2.9% + \$0.30):</strong> Charged on the <strong>entire order value</strong> — item price + buyer shipping + sales tax.</li>
      </ul>
      <p>On a \$50 collectible with \$5.50 shipping and \$4.00 sales tax (\$59.50 order total), your commission is \$4.00 (8% of \$50), while processing is <strong>\$2.03</strong> (2.9% of \$59.50 + \$0.30)—leaving <strong>\$43.97 before COGS</strong>.</p>

      <h2>Vinted’s 0% Seller Fee (And Buyer Protection Tradeoff)</h2>
      <p>Vinted charges private sellers <strong>0% commission and \$0 payout fees</strong>. If your item sells for \$30, you receive \$30 (minus any optional Bumps or Wardrobe Spotlight you chose to buy).</p>
      <p>Instead, Vinted charges the <em>buyer</em> a variable <strong>Buyer Protection Fee</strong> (often around 5% + \$0.70 in the US; Vinted UK quotes ~3%–8% + £0.30–£0.80) plus shipping at checkout. A \$30 US jacket therefore costs the buyer roughly \$36.70 at checkout—something smart sellers factor in when pricing or accepting offers.</p>

      <div class="callout">
        <strong>Use Both Together:</strong> Use <a href="../../whatnot-fee-calculator/">Whatnot</a> when fast live-stream velocity justifies an ~11%–12% combined fee, and list steady catalog apparel on <a href="../../vinted-fee-calculator/">Vinted</a> where you keep 100% of the sale price.
      </div>
    `,
  },
  {
    slug: 'gumroad-vs-whop-vs-ko-fi-fees',
    navLabel: 'Gumroad vs Whop vs Ko-fi',
    title: 'Gumroad vs. Whop vs. Ko-fi in 2027: Digital Product Fee Breakdown & Net Payouts',
    description:
      'Compare 2027 fees for selling digital products on Gumroad (10% + $0.50 + processing), Whop (2.7% + $0.30), and Ko-fi (5% or $12/mo Gold).',
    date: '2026-11-28',
    readTime: '5 min read',
    category: 'Digital Products',
    relatedSlug: 'gumroad-fee-calculator',
    relatedLabel: 'Open Gumroad Fee Calculator',
    excerpt:
      'Selling a $29 template or e-book? See the exact dollar difference per 100 sales between Gumroad, Whop, and Ko-fi.',
    tldr: [
      'Whop: 2.7% + $0.30, no monthly fee.',
      'Ko-fi: 5% on shop sales free, or $12/mo Gold with 0% Ko-fi fee.',
      'Gumroad Direct: 10% + $0.50 plus processing; Discover is 30% all-in.',
    ],
    contentHtml: `
      <p>Creators selling Notion templates, presets, LUTs, code, or e-books in 2027 usually start on <strong>Gumroad</strong>, <strong>Ko-fi</strong>, or <strong>Whop</strong>. Even though all three have \$0 monthly starter plans, their per-sale cuts differ dramatically.</p>

      <h2>Side-by-Side Digital Product Fee Comparison (2027)</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Platform</th><th>Platform Fee</th><th>Processing Fee</th><th>Net on \$29 Sale</th><th>Net on 100 Sales (\$2,900)</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Whop (US Card)</strong></td><td>\$0</td><td>2.7% + \$0.30</td><td><strong>\$27.92</strong></td><td><strong>\$2,791.70</strong></td></tr>
            <tr><td><strong>Ko-fi Gold (\$12/mo)</strong></td><td>0% (\$12/mo flat)</td><td>2.9% + \$0.30</td><td><strong>\$27.86</strong> (excl. \$12)</td><td><strong>\$2,773.90</strong></td></tr>
            <tr><td><strong>Ko-fi Free Shop</strong></td><td>5%</td><td>2.9% + \$0.30</td><td>\$26.41</td><td>\$2,640.90</td></tr>
            <tr><td><strong>Gumroad Direct</strong></td><td>10% + \$0.50</td><td>2.9% + \$0.30</td><td>\$24.46</td><td>\$2,445.90</td></tr>
            <tr><td><strong>Gumroad Discover</strong></td><td>30% flat</td><td>Included</td><td>\$20.30</td><td>\$2,030.00</td></tr>
          </tbody>
        </table>
      </div>

      <h2>When Gumroad’s Higher Fee Still Makes Sense</h2>
      <p>Gumroad acts as a full <strong>Merchant of Record</strong>—meaning it calculates, collects, and remits global VAT/GST/sales tax automatically—and its <strong>30% Discover</strong> marketplace brings organic buyers you didn't pay ads to reach. If you bring 100% of your own audience via YouTube or X, however, <a href="../../whop-fee-calculator/">Whop</a> or <a href="../../ko-fi-fee-calculator/">Ko-fi Gold</a> saves over <strong>\$320–\$345 per \$2,900 sold</strong>.</p>
    `,
  },
  {
    slug: 'depop-vs-vinted-seller-fees-2027',
    navLabel: 'Depop vs Vinted',
    title: 'Depop vs. Vinted Seller Fees in 2027 (US & UK): 0% Selling Fee vs. Payment Processing Math',
    description:
      'Both Depop and Vinted advertise 0% selling fees in the US and UK—but Depop deducts 3.3% + $0.45 processing and 12% Boosted fees. Compare both.',
    date: '2026-11-28',
    readTime: '4 min read',
    category: 'Resale & Vintage',
    relatedSlug: 'depop-fee-calculator',
    relatedLabel: 'Open Depop Fee Calculator',
    excerpt:
      'Why "0% selling fee" on Depop still costs ~4.5%–6% on US orders—and how 12% Boosted Listings change your margin.',
    tldr: [
      'US/UK Depop sellers pay 0% selling fee but processing on the full order.',
      'US Depop Payments is 3.3% + $0.45; UK is 2.9% + £0.30.',
      'Boosted listings add 12% in the US/UK; Vinted charges the buyer instead.',
    ],
    contentHtml: `
      <p>Both <strong>Depop</strong> and <strong>Vinted</strong> removed standard seller commissions in the US and UK, shifting marketplace fees onto buyers. Still, your actual take-home payout on a \$40 vintage piece is not identical across the two apps.</p>

      <h2>What Actually Gets Deducted on a \$40 Sale (\$6 Shipping + \$3.20 Tax)</h2>
      <ul>
        <li><strong>Vinted (Unbumped):</strong> 0% seller fee and \$0 payment processing → you keep <strong>\$40.00</strong> before item cost.</li>
        <li><strong>Depop US (Unboosted):</strong> 0% commission, <em>plus</em> <strong>3.3% + \$0.45</strong> Depop Payments processing on the \$49.20 total order = <strong>-\$2.07</strong> → you keep <strong>\$37.93</strong>.</li>
        <li><strong>Depop US (Boosted 12%):</strong> Adds <strong>12% of item price (-\$4.80)</strong> on top of processing → total fees <strong>-\$6.87</strong> → you keep <strong>\$33.13</strong>.</li>
      </ul>

      <div class="callout warn">
        <strong>Watch the 12% Boosted Rate:</strong> Depop’s Boosted Listing fee is <strong>12%</strong> on the sale price (up from 8% previously). Only boost high-margin vintage pieces where \$4–\$8 of extra fee still leaves a healthy profit.
      </div>

      <p>Selling outside the US/UK? Depop also charges a <strong>0% selling fee in Australia</strong>, with Depop Payments processing of <strong>2.6% + A\$0.30</strong> on the total order. The <a href="../../depop-fee-calculator/">Depop calculator</a> includes an Australia option; other regions may carry a 10% selling fee, so verify locally.</p>
    `,
  },
  {
    slug: 'ko-fi-free-vs-gold-vs-patreon',
    navLabel: 'Ko-fi vs Patreon',
    title: 'Ko-fi vs. Patreon in 2027: When Ko-fi’s 0% Donation Fee Beats Patreon’s 10% Cut',
    description:
      'Compare Ko-fi Free (0% tips / 5% shop), Ko-fi Gold ($12/mo), and Patreon Standard (10% + 2.9% + $0.30) to see where creators save thousands.',
    date: '2026-11-28',
    readTime: '4 min read',
    category: 'Memberships',
    relatedSlug: 'ko-fi-fee-calculator',
    relatedLabel: 'Check Ko-fi Gold Break-Even',
    excerpt:
      'Ko-fi Gold ($12/mo) beats Patreon’s 10% platform cut above ~$120/mo in pledges. The old “$240/month saves $1,000+/year” claim did not hold up.',
    tldr: [
      'Ko-fi Gold breaks even with Ko-fi Free 5% at $240/mo of shop sales ($12 ÷ 0.05).',
      'Ko-fi Gold beats Patreon’s 10% platform fee at about $120/mo of pledges ($12 ÷ 0.10).',
      'Saving $1,000+/year versus Patreon needs roughly $953/mo in pledges, not $240/mo.',
    ],
    contentHtml: `
      <p>For artists, podcasters, open-source maintainers, and YouTubers, <strong>Ko-fi</strong> is often the quietest fee-saver in the creator economy. While Patreon takes a flat <strong>10% platform fee</strong> on its Standard plan, Ko-fi charges <strong>0% on one-time tips</strong> when Contributor status is off and caps its commercial fee at <strong>\$12/month</strong> via Ko-fi Gold.</p>

      <h2>The Corrected Break-Even Math</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Comparison</th><th>Math</th><th>Break-even</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Ko-fi Free (5%) vs. Gold (\$12/mo)</strong></td><td><code>\$12 ÷ 0.05</code></td><td><strong>\$240/mo</strong> of shop/membership sales</td></tr>
            <tr><td><strong>Ko-fi Gold vs. Patreon 10% platform fee</strong></td><td><code>\$12 ÷ 0.10</code></td><td><strong>~\$120/mo</strong> of pledges</td></tr>
            <tr><td><strong>Saving \$1,000+/year vs. Patreon</strong></td><td><code>(\$1,000 ÷ 12 + \$12) ÷ 0.10</code></td><td><strong>~\$953/mo</strong> of pledges</td></tr>
          </tbody>
        </table>
      </div>
      <p>At \$1,000/month of web pledges, Patreon’s platform fee is \$100 while Ko-fi Gold is \$12—a \$88/month (\$1,056/year) difference before payment processing, which both platforms pass through separately. The earlier claim that \$240/month was enough to save \$1,000+ a year confused Ko-fi’s own 5% Free-plan threshold with the Patreon comparison. It has been corrected above.</p>

      <div class="callout good">
        <strong>Settings Check:</strong> On a free Ko-fi account, check <em>Settings → Payment Settings</em> and make sure <strong>Contributor Mode</strong> is turned <strong>Off</strong>—otherwise Ko-fi takes 5% even on tips.
      </div>
    `,
  },
];
