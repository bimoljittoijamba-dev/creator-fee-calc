import { SITE } from './platforms.js';

export const STATIC_PAGES = [
  {
    id: 'about',
    slug: 'about',
    navLabel: 'About',
    title: `About Us | ${SITE.name}`,
    description:
      'Learn how CreatorFeeCalc builds accurate, privacy-first 2027 fee and profit calculators for modern creator and commerce platforms.',
    h1: `About ${SITE.name}`,
    subtitle: 'Transparent, browser-only fee math for creators, live sellers, and independent merchants.',
    bodyHtml: `
      <div class="prose-card">
        <h2>Why We Built ${SITE.name}</h2>
        <p>Modern creators and resellers don’t just sell on legacy marketplaces anymore. Platforms like <strong>TikTok Shop</strong>, <strong>Whop</strong>, <strong>Skool</strong>, <strong>Patreon</strong>, <strong>Whatnot</strong>, <strong>Vinted</strong>, <strong>Ko-fi</strong>, <strong>Gumroad</strong>, <strong>Depop</strong>, <strong>Stripe</strong>, <strong>PayPal</strong>, <strong>Etsy</strong>, and <strong>eBay</strong> each use different fee rules—split shipping bases, monthly plan break-evens, regional VAT commissions, and mobile app-store cuts.</p>
        <p>${SITE.name} puts clean, instant, no-signup calculators in one place so you can check your real take-home profit in seconds before launching a product, setting an affiliate commission, or upgrading a community tier.</p>

        <h2>How Our Calculators Work</h2>
        <ul>
          <li><strong>100% Browser-Side:</strong> Every calculation runs locally in JavaScript on your device. Your product costs, margins, and sales volumes are never uploaded to a server.</li>
          <li><strong>Updated for ${SITE.year}:</strong> We track official platform pricing changes—including Patreon’s 10% Standard plan, Skool’s Hobby vs. Pro tiers, Whatnot’s \$1,500 commission cap and split processing base, and US vs. UK TikTok Shop rates.</li>
          <li><strong>Zero Bloat:</strong> No forced accounts, no email gates, and shareable URL parameters so you can bookmark or send exact pricing scenarios to a partner or bookkeeper.</li>
        </ul>

        <div class="callout">
          <strong>Spot a platform fee change?</strong> Reach out via our <a href="../contact/">Contact page</a> and we will verify and update the formula promptly.
        </div>
      </div>
    `,
  },
  {
    id: 'contact',
    slug: 'contact',
    navLabel: 'Contact',
    title: `Contact Us | ${SITE.name}`,
    description:
      'Contact CreatorFeeCalc to report a 2027 platform fee update, suggest a new creator calculator, or ask a question.',
    h1: 'Contact Us',
    subtitle: 'Report a fee change, suggest a platform calculator, or send feedback.',
    bodyHtml: `
      <div class="calc-grid">
        <div class="card" id="sponsor">
          <div class="card-title">
            <span>Send a Message</span>
            <span class="tag">Direct</span>
          </div>
          <p style="color:var(--text-muted);margin-top:0;font-size:0.92rem;">
            Notice a fee update on TikTok Shop, Whop, Skool, Patreon, Whatnot, Vinted, Ko-fi, Gumroad, Depop, Stripe, PayPal, Etsy or eBay? Fill out the note below to copy a formatted message or open your email app.
          </p>
          <form id="contact-form" class="form-grid">
            <div class="field full">
              <label for="ct-topic">Topic</label>
              <select id="ct-topic" name="topic">
                <option value="Fee Rate Update">Report a Platform Fee Change</option>
                <option value="New Platform Request">Request a New Calculator</option>
                <option value="Bug / Calculation Check">Bug or Formula Question</option>
                <option value="Sponsorship Inquiry">Sponsorship Inquiry</option>
                <option value="General Inquiry">General Inquiry</option>
              </select>
            </div>
            <div class="field full">
              <label for="ct-platform">Platform (Optional)</label>
              <input id="ct-platform" name="platform" type="text" placeholder="e.g., TikTok Shop, Whop, Skool...">
            </div>
            <div class="field full">
              <label for="ct-message">Details</label>
              <textarea id="ct-message" name="message" rows="5" placeholder="Share the fee rule, link to official docs, or feature idea..."></textarea>
            </div>
            <div class="field full">
              <div class="actions-row" style="margin-top:4px;">
                <button id="ct-email-btn" type="button" class="btn-primary">Open in Email App</button>
                <button id="ct-copy-btn" type="button" class="btn-secondary">Copy Message</button>
              </div>
              <p id="ct-status" style="font-size:0.84rem;color:var(--green);margin:8px 0 0;min-height:1.2em;"></p>
            </div>
          </form>
        </div>

        <div class="card">
          <div class="card-title">
            <span>Direct Channels</span>
            <span class="tag">Support</span>
          </div>
          <div class="breakdown-list" style="border-top:0;padding-top:0;">
            <div class="breakdown-row">
              <span>Email</span>
              <span class="val"><a href="mailto:${SITE.contactEmail}">${SITE.contactEmail}</a></span>
            </div>
            <div class="breakdown-row">
              <span>GitHub Issues</span>
              <span class="val"><a href="https://github.com/bimoljittoijamba-dev/creator-fee-calc/issues" target="_blank" rel="noopener">Open an Issue</a></span>
            </div>
            <div class="breakdown-row">
              <span>Typical Response</span>
              <span class="val">1–2 business days</span>
            </div>
          </div>
          <div class="callout" style="margin-top:16px;">
            <strong>Tip for fee updates:</strong> Including a link to the platform’s official help center or pricing page helps us verify and ship updates the same week.
          </div>
        </div>
      </div>
    `,
  },
  {
    id: 'support',
    slug: 'support',
    navLabel: 'Support',
    title: `Support ${SITE.name} | ${SITE.name}`,
    description:
      'Support CreatorFeeCalc via PayPal or sponsor a calculator, and keep the fee tools free, browser-only and independent.',
    h1: `Support ${SITE.name}`,
    subtitle: 'Keep the calculators free, fast and independent.',
    bodyHtml: `
      <div class="support-grid">
        <article class="card support-card support-card-primary">
          <div class="card-title">
            <span>Sponsor a calculator</span>
            <span class="tag">${SITE.sponsorRate}</span>
          </div>
          <p>One clearly labeled sponsor card on one calculator page, seen by people actively checking fees before they price a product. 30-day minimum.</p>
          <ul class="support-list">
            <li>One calculator, one sponsor — no stacked sponsor cards.</li>
            <li>Sponsor copy is a short text link; fee rates, rankings and results stay independent.</li>
            <li>No gambling, crypto, VPN or adult-category sponsors.</li>
          </ul>
          <div class="actions-row">
            <a class="btn-primary" href="../contact/#sponsor">Email a sponsorship inquiry</a>
            <a class="btn-secondary" href="../">Browse the calculators</a>
          </div>
        </article>

        <article class="card support-card">
          <div class="card-title">
            <span>One-time support</span>
            <span class="tag">PayPal</span>
          </div>
          <p>If a calculator saved you time, you can send a one-time tip through PayPal.me. The payment is handled by PayPal; CreatorFeeCalc never receives your card details.</p>
          <div class="actions-row">
            <a class="btn-primary" href="${SITE.supportUrl}" target="_blank" rel="noopener">Support via PayPal ↗</a>
            <a class="btn-secondary" href="../contact/">Report a fee</a>
          </div>
          <p class="support-fineprint">Prefer not to pay? Share a calculator or link a guide — both help just as much.</p>
        </article>
      </div>
      <div class="callout good support-disclosure" id="sponsor-disclosure">
        <strong>Sponsorship disclosure:</strong> sponsor placements are clearly labeled and never change a fee rate, comparison rank, or calculated result. Sponsorship is not endorsement by the platforms we cover.
      </div>
    `,
  },
  {
    id: 'privacy-policy',
    slug: 'privacy-policy',
    navLabel: 'Privacy Policy',
    title: `Privacy Policy | ${SITE.name}`,
    description:
      'Privacy Policy for CreatorFeeCalc. Learn how client-side calculations, optional Google Analytics with opt-out, browser storage, and third-party hosting work.',
    h1: 'Privacy Policy',
    subtitle: 'Last updated: December 2, 2026',
    bodyHtml: `
      <div class="prose-card">
        <h2>1. Your Numbers Stay in Your Browser</h2>
        <p>Calculations run in your browser. Nothing you enter is sent to a server. Found a wrong fee? <a href="../contact/">Tell us</a>.</p>
        <p>All fee, margin, and profit calculators on <strong>${SITE.name}</strong> execute locally on your device. We do not collect, transmit, store, or sell the prices, product costs (COGS), member counts, or revenue figures you enter.</p>

        <h2>2. Local Browser Storage &amp; URL Parameters</h2>
        <ul>
          <li><strong>Theme Preference:</strong> We store your Light/Dark mode choice in your browser’s <code>localStorage</code> under the key <code>cfc-theme</code> so the interface matches your preference on return visits.</li>
          <li><strong>Shareable Links:</strong> When you click <em>Copy shareable link</em>, your current input numbers are stored in the URL hash (after <code>#</code>) on your device so you can share or bookmark that calculation. The hash is not sent to our host when the page loads.</li>
          <li><strong>Analytics Choice:</strong> If you dismiss the banner or opt out of analytics, that choice is stored locally under <code>cfc-ga-consent</code>. You can change it with <em>Analytics settings</em> in the footer.</li>
        </ul>

        <h2>3. Hosting &amp; Standard Infrastructure Logs</h2>
        <p>This static website is hosted on <strong>Cloudflare Pages</strong>. Like all standard web hosts, Cloudflare may process basic network request metadata (such as IP address, user agent, and requested path) transiently to deliver pages, mitigate DDoS attacks, and enforce security.</p>

        <h2>4. Cookies &amp; Third-Party Advertising</h2>
        <p>To keep all calculators free, we display non-intrusive native banner ads served by third-party advertising partners (such as Adsterra). These third-party ad networks may use standard cookies or browser/network signals to deliver and measure ads in accordance with their own privacy policies.</p>
        <p>Clearly labeled sponsor cards and support links may also appear. Sponsors never change fee rates, rankings, or calculated results, and sponsor placements do not add tracking by us. One-time support through PayPal.me is processed by PayPal; we do not receive your payment card details.</p>

        <h2>5. Optional Google Analytics</h2>
        <p>Google Analytics 4 (Measurement ID <code>${SITE.gaMeasurementId}</code>) is active unless you click <strong>Opt out</strong>. If you opt out, future page loads do not load the Google Analytics script and analytics storage is denied. Calculator prices, costs, member counts, and other inputs are never sent to Google.</p>
        <p>When enabled, Google may set first-party cookies and process standard web data (such as pages viewed, approximate region, device type, and referral source) to help us understand which calculators and guides are useful. You can opt out or re-enable at any time with <em>Analytics settings</em> in the footer; clearing this site's data in your browser also resets the banner.</p>

        <h2>6. Contact</h2>
        <p>If you have questions about this Privacy Policy, please reach out through our <a href="../contact/">Contact Us</a> page.</p>
      </div>
    `,
  },
  {
    id: 'terms',
    slug: 'terms',
    navLabel: 'Terms of Use',
    title: `Terms of Use | ${SITE.name}`,
    description:
      'Terms of Use and financial disclaimer for CreatorFeeCalc fee and profit calculators.',
    h1: 'Terms of Use',
    subtitle: 'Last updated: November 28, 2026',
    bodyHtml: `
      <div class="prose-card">
        <h2>1. Informational Estimates Only</h2>
        <p><strong>${SITE.name}</strong> provides fee, margin, and net-payout calculators for general informational and planning purposes only. It does not constitute financial, tax, accounting, or legal advice.</p>

        <h2>2. Platform Fee Accuracy</h2>
        <p>Third-party platforms—including TikTok Shop, Whop, Skool, Patreon, Whatnot, Vinted, Ko-fi, Gumroad, Depop, Stripe, PayPal, Etsy, and eBay—frequently update category rates, promotional discounts, regional taxes, payment processing surcharges, and payout fees. Always verify your final fee schedule inside your official seller or creator dashboard before making binding pricing or tax decisions.</p>

        <h2>3. No Affiliation</h2>
        <p>${SITE.name} is an independent utility website and is not affiliated with, endorsed by, or sponsored by TikTok, ByteDance, Whop, Skool, Patreon, Whatnot, Vinted, Ko-fi, Gumroad, Depop, Stripe, PayPal, Etsy, or eBay. All trademarks belong to their respective owners. Paid sponsor placements are separate from these platforms and are not endorsement by them or by us of a sponsor’s claims.</p>

        <h2>4. Limitation of Liability</h2>
        <p>This service is provided "as is" without warranties of any kind. By using ${SITE.name}, you agree that we are not liable for any pricing errors, lost profits, or business decisions made using estimates from these tools.</p>

        <h2>5. Changes to Terms</h2>
        <p>We may update these Terms of Use periodically. Continued use of the site after changes are posted constitutes acceptance of the updated terms.</p>
      </div>
    `,
  },
];
