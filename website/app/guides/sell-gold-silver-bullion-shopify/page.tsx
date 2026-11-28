import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BlogCta, BlogFooter, BlogNav } from "../../blog/blog-shell";

export const metadata: Metadata = {
  title: {
    absolute: "Sell Gold & Silver on Shopify: 2026 Guide | MetalRate",
  },
  description:
    "Operational guide to selling gold and silver bullion on Shopify: high-risk payments, wire cash discounts, spot repricing, insured shipping, and AML rules.",
  alternates: { canonical: "/guides/sell-gold-silver-bullion-shopify" },
  openGraph: {
    type: "article",
    title: "Sell Gold & Silver on Shopify: 2026 Guide | MetalRate",
    description:
      "Operational guide to selling gold and silver bullion on Shopify: high-risk payments, wire cash discounts, spot repricing, insured shipping, and AML rules.",
    url: "https://metalratesync.com/guides/sell-gold-silver-bullion-shopify",
    images: [
      {
        url: "/images/hero-feature.png",
        width: 1600,
        height: 900,
        alt: "How to Sell Gold and Silver Bullion on Shopify Guide",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sell Gold & Silver on Shopify: 2026 Guide | MetalRate",
    description:
      "Operational guide to selling gold and silver bullion on Shopify: high-risk payments, wire cash discounts, spot repricing, insured shipping, and AML rules.",
    images: ["/images/hero-feature.png"],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "How to Sell Gold, Silver, and Bullion on Shopify: The Complete 2026 Guide",
  description:
    "An operational playbook for bullion dealers on Shopify: high-risk merchant gateways, bank wire cash discounts, automated spot repricing, armored shipping, and AML compliance.",
  image: "https://metalratesync.com/images/hero-feature.png",
  datePublished: "2026-11-15",
  dateModified: "2026-11-27",
  mainEntityOfPage:
    "https://metalratesync.com/guides/sell-gold-silver-bullion-shopify",
  author: {
    "@type": "Organization",
    name: "Water Developments",
    url: "https://metalratesync.com",
  },
  publisher: {
    "@type": "Organization",
    name: "Water Developments",
    url: "https://metalratesync.com",
    logo: {
      "@type": "ImageObject",
      url: "https://metalratesync.com/images/logo.png",
    },
  },
};

const breadcrumbsJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://metalratesync.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Guides",
      item: "https://metalratesync.com/guides",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Sell Gold & Silver on Shopify",
      item: "https://metalratesync.com/guides/sell-gold-silver-bullion-shopify",
    },
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Does Shopify Payments allow bullion and precious metal coin sales?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Shopify Payments (powered by Stripe) restricts investment-grade bullion, sovereign coins, and gold bars as high-risk assets. Bullion dealers must configure specialized merchant gateways like Authorize.Net or Helcim, or accept Bank Wires and ACH.",
      },
    },
    {
      "@type": "Question",
      name: "How do bullion dealers prevent price arbitrage during volatile market hours?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Dealers use automated spot rate synchronization apps like MetalRate Sync combined with stop-loss per-gram rate floors. When the market moves, catalog prices update systematically across tracked variants, and stop-loss rules hold prices if spot drops below your floor.",
      },
    },
    {
      "@type": "Question",
      name: "What carrier is safest for shipping physical gold and silver online?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "USPS Registered Mail provides physical chain-of-custody tracking with postal insurance up to $50,000 per parcel. For overnight expedited courier shipments via FedEx or UPS, merchants must use third-party underwriters like Parcel Pro or Shipsurance.",
      },
    },
  ],
};

export default function SellGoldSilverGuidePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <BlogNav />
      <main className="legal">
        <h1>How to Sell Gold &amp; Silver Bullion on Shopify (2026 Guide)</h1>
        <p className="legal-date">
          Published November 15, 2026 &middot; Updated November 27, 2026 &middot;
          Operational Playbook by Water Developments
        </p>

        <p>
          Online precious metals bullion is one of the highest average-order-value
          categories in e-commerce. A single checkout routinely exceeds $15,000
          for a tube of 1 oz Gold American Eagles or a 500-coin monster box of
          Silver Philharmonics. At the same time, bullion operates on razor-thin
          gross margins—often 1.5% to 4.5% over spot—leaving zero room for
          stale catalog pricing, processor freezes, or uninsured parcel losses.
        </p>

        <p>
          Standard Shopify setup tutorials assume apparel or consumer packaged
          goods where prices stay static for months and Stripe handles every
          card swipe. Physical bullion requires a different operational stack
          across four pillars: high-risk payment gateways, automated spot-linked
          repricing, specialized transit underwriting, and federal AML plus
          state tax compliance.
        </p>

        <h2>1. Payment Gateways &amp; High-Risk Merchant Compliance</h2>
        <p>
          The first operational blocker for new coin and bullion stores is
          payment acceptance. While finished karat jewelry (rings, chains,
          bracelets) is ordinarily permitted on Shopify Payments, investment-grade
          bullion bars, ingots, and legal tender coins fall under restricted
          financial-equivalent categories in Stripe and Shopify Payments
          acceptable-use policies.
        </p>
        <p>
          Running bullion volume through an unapproved standard card gateway
          exposes your store to sudden 180-day rolling reserves, chargeback
          losses on irreversible physical assets, and account shutdowns.
          Established bullion merchants pair dedicated high-risk card
          underwriting with low-cost irreversible payment rails:
        </p>

        <div
          className="docs-table-wrap table-scroll"
          role="region"
          tabIndex={0}
          aria-label="Payment methods comparison for bullion dealers"
        >
          <table className="docs-table">
            <thead>
              <tr>
                <th>Payment Method</th>
                <th>Typical Fee Structure</th>
                <th>Settlement &amp; Chargeback Risk</th>
                <th>Primary Checkout Use Case</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Bank Wire Transfer</strong>
                </td>
                <td>Flat bank fee ($15 &ndash; $25)</td>
                <td>Zero chargeback risk once funds clear</td>
                <td>Wholesale orders &amp; carts over $2,500</td>
              </tr>
              <tr>
                <td>
                  <strong>ACH / eCheck</strong>
                </td>
                <td>0.5% &ndash; 1.0% (often capped at $5 &ndash; $10)</td>
                <td>Low risk after 3-to-5-day clearing hold</td>
                <td>Repeat verified buyers ($500 &ndash; $5,000)</td>
              </tr>
              <tr>
                <td>
                  <strong>High-Risk Credit Gateway (Authorize.Net / Helcim / Specialized ISO)</strong>
                </td>
                <td>2.2% &ndash; 2.8% + $0.30</td>
                <td>Card-not-present fraud target; enforce AVS + 3D Secure 2.0</td>
                <td>Retail collector orders under $1,500</td>
              </tr>
              <tr>
                <td>
                  <strong>Cryptocurrency (USDC / BTC)</strong>
                </td>
                <td>0.5% &ndash; 1.0% processor fee</td>
                <td>Irreversible on-chain finality</td>
                <td>International and self-custody buyers</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>Implementing the Cash Discount Pricing Pattern</h3>
        <p>
          If your gross bullion spread is 2.5% over spot and a card processor
          charges 2.9% interchange, every credit card order loses money. That is
          why major bullion desks such as APMEX and JM Bullion anchor their
          catalog around a <strong>cash/wire price</strong> (typically 3% to 4%
          lower) alongside a higher credit-card checkout tier or card surcharge
          where legally permitted.
        </p>
        <p>
          In practice, many Shopify dealers set their catalog base price to the
          card-inclusive tier using automated markup formulas, then configure a
          manual Wire/ACH payment method or verified-buyer discount workflow for
          irreversible bank transfers. Keep card orders gated with strict AVS
          billing-shipping matching, CVV verification, and manual ID checks on
          first-time orders above $1,000.
        </p>

        <h2>2. Dynamic Spot Pricing &amp; Stop-Loss Margin Protection</h2>
        <p>
          Gold, silver, platinum, and palladium trade across London (LBMA) and
          New York (COMEX) sessions nearly around the clock. When macro news
          pushes gold up $40/oz overnight while a Shopify store stays static,
          bargain hunters and automated scrapers buy underpriced 1 oz bars and
          90% silver bags before staff arrive in the morning.
        </p>

        <h3>Structuring Bullion Formulas Across Coins, Bars, and Fractionals</h3>
        <p>
          Unlike jewelry with making charges and wastage, bullion pricing
          depends primarily on metal weight, purity (<code>1.000</code> for
          .9999 bars/coins, <code>0.9167</code> for 22K sovereigns like Gold
          Eagles/Krugerrands, or <code>0.900</code> / <code>0.999</code> for
          silver), and your fixed or percentage dealer premium over melt. For
          fractional gold coins (<code>1/10 oz</code>, <code>1/4 oz</code>,{" "}
          <code>1/2 oz</code>), dealer mint premiums are proportionally higher
          than 1 oz bars—so create separate formulas per weight bracket rather
          than using one percentage markup across everything.
        </p>

        <ul>
          <li>
            <strong>Batched Catalog Sync:</strong> MetalRate Sync discovers
            stores above 2,000 variants via Shopify Bulk Operations API and
            pushes updates in batches of <code>250</code> variants per{" "}
            <code>productVariantsBulkUpdate</code> call with retry backoff.
            Starter ($30/mo, up to 800 SKUs) schedules 2&times;/day; Pro
            ($50/mo, unlimited SKUs) schedules up to 5&times;/day.
          </li>
          <li>
            <strong>Stop-Loss Per-Gram Rate Floors:</strong> Set a{" "}
            <code>stopLossPerGram</code> threshold on any bullion formula. If
            spot falls below your floor, MetalRate Sync skips repricing those
            variants—holding their current Shopify price and flagging them as
            stop-loss holds in Preview and History rather than dumping inventory
            below replacement cost.
          </li>
          <li>
            <strong>Preview Before Commit &amp; Audit History:</strong> Every
            manual sync generates a variant-level dry-run diff showing current
            price, proposed price, and percent delta. Applying writes the exact
            approved snapshot, and every manual or scheduled run is logged per
            variant in History with the exact rate snapshot used.
          </li>
        </ul>

        <figure style={{ margin: "28px 0" }}>
          <div className="shot-img" style={{ maxWidth: "100%" }}>
            <Image
              src="/images/shot-dashboard.png"
              alt="MetalRate Sync dashboard showing live gold, silver, platinum, and palladium rates and last sync status"
              width={1918}
              height={903}
              sizes="(max-width: 820px) 100vw, 712px"
              priority
            />
          </div>
          <figcaption style={{ marginTop: "10px", fontSize: "13px", color: "var(--muted)" }}>
            Track all four bullion metals in one Shopify Admin dashboard and
            add a storefront spot ticker for customer price transparency.
          </figcaption>
        </figure>

        <h3>Displaying Live Spot Context on Your Storefront</h3>
        <p>
          Bullion buyers compare dealer premiums against spot constantly.
          MetalRate Sync includes a{" "}
          <Link href="/features/storefront-ticker">
            storefront rate ticker
          </Link>{" "}
          on both Starter and Pro plans—installable on OS 2.0 themes as a
          section or on vintage themes via App Embeds—so shoppers see current
          Gold, Silver, Platinum, and Palladium prices per troy ounce right
          above your catalog.
        </p>

        <h2>3. High-Security Shipping &amp; Transit Insurance</h2>
        <p>
          Standard retail parcel insurance fails bullion merchants immediately.
          Both FedEx and UPS standard service conditions exclude or cap declared
          liability on bullion, coins, and precious metals (typically at $1,000
          or lower depending on service terms), meaning a lost $12,000 box of
          gold coins leaves you absorbing almost the entire loss.
        </p>
        <ul>
          <li>
            <strong>USPS Registered Mail:</strong> Widely regarded as the
            safest domestic channel for bullion parcels up to{" "}
            <strong>$50,000</strong> per package. Registered items move under
            locked-cage custody with hand-signed chain-of-custody logs at every
            postal transfer. Note that paper Kraft tape (not plastic tape) is
            required so postal stamps seal seams visibly.
          </li>
          <li>
            <strong>Third-Party Transit Underwriters:</strong> When customers
            pay for FedEx Priority Overnight or UPS Next Day Air, insure full
            invoice value through specialized underwriters such as{" "}
            <strong>Parcel Pro</strong>, <strong>Shipsurance</strong>, or{" "}
            <strong>Cabrella</strong> (commonly up to $100,000 per parcel under
            approved packaging rules).
          </li>
          <li>
            <strong>Armored Vault Couriers:</strong> Wholesale shipments
            exceeding $50,000&ndash;$100,000 move via armored logistics such as
            Brink&apos;s, Malca-Amit, or Loomis.
          </li>
          <li>
            <strong>Packaging &amp; Delivery Rules:</strong> Never print
            &ldquo;Gold&rdquo;, &ldquo;Bullion&rdquo;, &ldquo;Coins&rdquo;, or
            &ldquo;Mint&rdquo; on return labels—use a neutral fulfillment LLC
            name. Double-box heavy silver shipments with fiber-reinforced tape
            so coin tubes cannot rattle or tear through cardboard, and require
            adult signature confirmation on every delivery.
          </li>
        </ul>

        <figure style={{ margin: "28px 0" }}>
          <div className="shot-img" style={{ maxWidth: "100%" }}>
            <Image
              src="/images/shot-history.png"
              alt="MetalRate Sync History table documenting per-variant price updates and spot rate snapshots"
              width={1918}
              height={910}
              sizes="(max-width: 820px) 100vw, 712px"
            />
          </div>
          <figcaption style={{ marginTop: "10px", fontSize: "13px", color: "var(--muted)" }}>
            Full per-variant History logs give bullion accounting teams exact
            rate snapshots behind every historical price change.
          </figcaption>
        </figure>

        <h2>4. Fraud Mitigation, AML &amp; State Sales Tax Rules</h2>
        <p>
          Physical gold and silver carry near-cash liquidity, which brings strict
          federal reporting and state tax complexity in the United States and
          abroad:
        </p>
        <ul>
          <li>
            <strong>FinCEN AML Compliance (31 CFR Part 1027):</strong> Under
            the USA PATRIOT Act, US dealers who buy and sell more than{" "}
            <strong>$50,000</strong> in covered precious metals, stones, or
            jewels during a calendar year must maintain a formal written
            Anti-Money Laundering (AML) program, designate a compliance officer,
            conduct annual independent testing, and train staff on suspicious
            transaction flags.
          </li>
          <li>
            <strong>IRS / FinCEN Form 8300:</strong> Any trade or business
            receiving more than <strong>$10,000</strong> in cash or certain
            cash equivalents (including cashier&apos;s checks, bank drafts, or
            money orders in structured transactions) within 12 months from one
            buyer must file Form 8300 within 15 days.
          </li>
          <li>
            <strong>State Sales Tax Exemptions:</strong> More than 40 US states
            exempt investment bullion or legal tender coins from sales tax,
            often conditioned on purity or dollar thresholds (for example,
            California exempts qualifying monetized/non-monetized bullion
            transactions above $2,000, while Florida exempts qualifying coin and
            bullion sales over $500; thresholds and item rules change by
            legislature, so verify current state schedules). Configure Shopify
            Tax or dedicated tax engines such as Avalara with explicit product
            tax codes so exempt buyers are never overcharged at checkout.
          </li>
        </ul>
        <p>
          <em>Compliance note:</em> This operational guide summarizes general US
          industry frameworks and is not legal or tax advice; always verify
          gateway terms, underwriting caps, and state tax statutes with your
          counsel and CPA.
        </p>

        <h2>Frequently Asked Questions</h2>
        <h3>Does Shopify Payments allow bullion and precious metal coin sales?</h3>
        <p>
          Shopify Payments (powered by Stripe) restricts investment-grade
          bullion, sovereign coins, and gold bars as high-risk assets. Bullion
          dealers must configure specialized merchant gateways like
          Authorize.Net or Helcim, or accept Bank Wires and ACH.
        </p>
        <h3>How do bullion dealers prevent price arbitrage during volatile market hours?</h3>
        <p>
          Dealers use automated spot rate synchronization apps like MetalRate
          Sync combined with stop-loss per-gram rate floors. When the market
          moves, catalog prices update systematically across tracked variants,
          and stop-loss rules hold prices if spot drops below your floor.
        </p>
        <h3>What carrier is safest for shipping physical gold and silver online?</h3>
        <p>
          USPS Registered Mail provides physical chain-of-custody tracking with
          postal insurance up to $50,000 per parcel. For overnight expedited
          courier shipments via FedEx or UPS, merchants must use third-party
          underwriters like Parcel Pro or Shipsurance.
        </p>

        <h2>Next Steps for Your Bullion Store</h2>
        <p>
          Dive deeper into{" "}
          <Link href="/features/bullion-repricing">
            automated bullion repricing &amp; stop-loss rules
          </Link>
          , compare bullion-ready Shopify tools in our{" "}
          <Link href="/vs/best-shopify-gold-rate-apps">
            2026 Shopify gold rate app roundup
          </Link>{" "}
          or{" "}
          <Link href="/vs/gold-feed-alternative">
            Gold Feed Inc. migration guide
          </Link>
          , test margins in the{" "}
          <Link href="/calculator">live price calculator</Link>, or follow step-by-step
          onboarding in the <Link href="/docs">MetalRate Sync docs</Link>.
        </p>

        <BlogCta />

        <p style={{ marginTop: "32px" }}>
          <Link href="/guides">&larr; All guides</Link>
        </p>
      </main>
      <BlogFooter />
    </>
  );
}
