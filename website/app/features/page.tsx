import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BlogCta, BlogNav } from "../blog/blog-shell";

const CONTACT_EMAIL = "metalratesync@gmail.com";

export const metadata: Metadata = {
  title: {
    absolute: "Precious Metals Pricing Features for Shopify | MetalRate",
  },
  description:
    "Explore Shopify precious metals pricing features: automated bullion repricing, stop-loss floors, preview diffs, bulk CSV import, and storefront ticker.",
  alternates: { canonical: "/features" },
  openGraph: {
    type: "website",
    title: "Precious Metals Pricing Features for Shopify | MetalRate",
    description:
      "Explore Shopify precious metals pricing features: automated bullion repricing, stop-loss floors, preview diffs, bulk CSV import, and storefront ticker.",
    url: "https://metalratesync.com/features",
    images: [
      {
        url: "/images/hero-feature.png",
        width: 1600,
        height: 900,
        alt: "Precious Metals Shopify Pricing Features",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Precious Metals Pricing Features for Shopify | MetalRate",
    description:
      "Explore Shopify precious metals pricing features: automated bullion repricing, stop-loss floors, preview diffs, bulk CSV import, and storefront ticker.",
    images: ["/images/hero-feature.png"],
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
      name: "Features",
      item: "https://metalratesync.com/features",
    },
  ],
};

const FEATURES = [
  {
    slug: "bullion-repricing",
    title: "Automated Bullion Repricing & Stop-Loss Protection",
    description:
      "Live spot synchronization for gold, silver, platinum, and palladium, per-gram stop-loss rate floors on formulas, dry-run preview diffs, and batched GraphQL variant updates.",
    cta: "Explore Bullion Repricing",
  },
  {
    slug: "silver-price-sync",
    title: "Shopify Silver Price Sync (925 Sterling & 999 Bullion)",
    description:
      "Configure separate silver formulas for lightweight 925 rings, heavy silverware or chains, and 999 silver bars with making charges, minimum change filters, and GST/tax rules.",
    cta: "Explore Silver Price Sync",
  },
  {
    slug: "gold-price-drop-protection",
    title: "Gold Price Drop Protection & Per-Gram Stop-Loss Floors",
    description:
      "Shield physical bullion and jewelry acquisition costs when market spot plunges steeply using per-gram stop-loss thresholds, locked preview snapshots, and clear audit skips.",
    cta: "Explore Price Drop Protection",
  },
  {
    slug: "bulk-price-import",
    title: "Bulk CSV Price Import Without SKUs (variant_id + Bulk Ops)",
    description:
      "Onboard thousands of variants using permanent Shopify variant_id CSV spreadsheets in grams, tola, vori, troy oz, or dwt—without SKU churn or 429 API timeouts.",
    cta: "Explore Bulk CSV Import",
  },
  {
    slug: "storefront-ticker",
    title: "Live Precious Metal Spot Rates Ticker for Themes",
    description:
      "Embed a lightweight (~11.7KB) troy-ounce spot rate ticker in scrolling marquee or static card layout on Online Store 2.0 and vintage Shopify themes via App Proxy.",
    cta: "Explore Storefront Ticker",
  },
];

export default function FeaturesIndexPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <BlogNav />
      <main className="legal">
        <h1>Precious Metals E-Commerce Features</h1>
        <p className="legal-date">
          Engineered by Water Developments for catalog accuracy, preview safety,
          and margin protection
        </p>

        <p>
          MetalRate Sync equips Shopify jewelry brands, coin dealers, and
          bullion merchants with dedicated precious metals pricing
          infrastructure inside Shopify Admin. Generic price-rule apps fail for
          gold, silver, platinum, and palladium sellers because spot rates move
          independently of percentage discounts or static spreadsheets.
        </p>

        <p>
          Instead of running fragile sequential REST updates, MetalRate Sync
          calculates prices deterministically from weight, purity, wastage,
          making charges, markup, and tax, then pushes updates through batched
          Shopify Admin GraphQL{" "}
          <code>productVariantsBulkUpdate</code> mutations (up to 250 variants
          per call with exponential backoff retries). For reading catalogs larger
          than 2,000 variants during bulk import, it escalates automatically to
          Shopify&rsquo;s Bulk Operations API (<code>bulkOperationRunQuery</code>
          ).
        </p>

        <div style={{ display: "grid", gap: "24px", margin: "32px 0 40px" }}>
          {FEATURES.map((f) => (
            <article
              key={f.slug}
              style={{
                background: "var(--coal, #121212)",
                border: "1px solid var(--line, rgba(255, 255, 255, 0.12))",
                borderRadius: "var(--radius, 14px)",
                padding: "24px",
              }}
            >
              <h2 style={{ margin: "0 0 10px", fontSize: "1.2rem", fontWeight: 600 }}>
                <Link
                  href={`/features/${f.slug}`}
                  style={{ color: "var(--text, #ede9df)", borderBottom: "none" }}
                >
                  {f.title}
                </Link>
              </h2>
              <p style={{ color: "var(--silver, #c9cdd3)", fontSize: "0.95rem", marginBottom: "14px", lineHeight: 1.6 }}>
                {f.description}
              </p>
              <Link
                href={`/features/${f.slug}`}
                style={{
                  color: "var(--gold, #e8b54a)",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  borderBottom: "1px solid var(--gold-deep, #8a6519)",
                }}
              >
                {f.cta} &rarr;
              </Link>
            </article>
          ))}
        </div>

        <h2>1. Native Dashboard &amp; Included Rate Feed</h2>
        <p>
          Live market rates for Gold (XAU), Silver (XAG), Platinum (XPT), and
          Palladium (XPD) are built directly into the app in your store&rsquo;s
          base currency — no separate rate-feed API key required. Prefer to
          price from your own IBJA or in-house bullion desk sheet? Switch to
          Manual entry mode in Settings and tag per-gram rates in your chosen
          currency.
        </p>

        <figure className="inline-shot">
          <Image
            src="/images/shot-dashboard.png"
            alt="MetalRate Sync dashboard in Shopify admin showing live gold, silver, platinum and palladium rate cards and last sync summary"
            width={1918}
            height={903}
            sizes="(max-width: 820px) 100vw, 720px"
            priority
          />
          <figcaption>
            Live Dashboard inside Shopify Admin showing current four-metal spot
            rates and the most recent sync outcome.
          </figcaption>
        </figure>

        <h2>2. Formula Builder with Seven Built-In Purity Presets</h2>
        <p>
          Define reusable pricing recipes for every product line without writing
          custom scripts. Each formula combines one of four metals with{" "}
          <strong>7 built-in purity presets</strong> (24K <code>0.999</code>,
          22K <code>0.916</code>, 18K <code>0.750</code>, 14K <code>0.585</code>
          , 10K <code>0.417</code>, Sterling 925 <code>0.925</code>, and Bullion
          .9999 <code>1.0</code>), wastage percentage, flat or per-gram or
          percentage making charges, retail markup, tax percentage, rounding
          steps, <code>.99</code> endings, minimum change thresholds, and a
          per-gram stop-loss floor. Test numbers anytime in our{" "}
          <Link href="/calculator">online jewelry &amp; bullion calculator</Link>.
        </p>

        <figure className="inline-shot">
          <Image
            src="/images/shot-formulas.png"
            alt="MetalRate Sync formula editor showing metal, purity preset, making charge, wastage, markup, tax, rounding and stop-loss fields"
            width={1913}
            height={911}
            sizes="(max-width: 820px) 100vw, 720px"
          />
          <figcaption>
            Formula editor with purity presets, wastage, making charges,
            markup, tax, rounding, and stop-loss rate per gram.
          </figcaption>
        </figure>

        <h2>3. SKU-Optional Bulk CSV Import &amp; Export</h2>
        <p>
          Export your Shopify catalog from{" "}
          <Link href="/docs#bulk-import">Products &rarr; Bulk import</Link>, fill
          in weights in <code>weight_grams</code>, <code>weight_tola</code>,{" "}
          <code>weight_vori</code>, <code>weight_troy_oz</code>, or{" "}
          <code>weight_dwt</code> alongside formula names in Excel or Google
          Sheets, and upload once. The importer matches on Shopify{" "}
          <code>variant_id</code> first and falls back to <code>sku</code>, so
          stores without SKUs can configure hundreds or thousands of variants
          cleanly without inventing placeholder SKU codes.
        </p>

        <figure className="inline-shot">
          <Image
            src="/images/shot-import.png"
            alt="MetalRate Sync bulk CSV import and export page in Shopify admin"
            width={1912}
            height={910}
            sizes="(max-width: 820px) 100vw, 720px"
          />
          <figcaption>
            Bulk CSV export and upload flow matching on Shopify variant ID first
            with SKU fallback.
          </figcaption>
        </figure>

        <h2>4. Dry-Run Preview &amp; Per-Variant Audit History</h2>
        <p>
          Every manual sync generates a preview snapshot displaying current
          price, proposed price, and percentage change for every tracked variant.
          When you click Apply, MetalRate Sync commits the exact prices you
          approved rather than silently recalculating behind your back. Every
          manual and scheduled run (twice daily on Starter, up to 5&times; daily
          on Pro) is recorded in History with updated, skipped, and failed
          statuses plus the exact rate snapshot used.
        </p>

        <figure className="inline-shot">
          <Image
            src="/images/shot-history.png"
            alt="MetalRate Sync audit history screen showing per-run updated, skipped and failed variant counts"
            width={1918}
            height={910}
            sizes="(max-width: 820px) 100vw, 720px"
          />
          <figcaption>
            Audit history log recording every manual and scheduled sync run and
            exact rate snapshot.
          </figcaption>
        </figure>

        <h2>5. Automatic Scheduling, Storefront Ticker &amp; Plan Limits</h2>
        <p>
          Manual Preview &amp; Sync is unlimited on every plan, so you can
          test formulas and review diffs whenever markets move. When you are
          ready to run updates unattended, turn on automatic background sync in{" "}
          <strong>Settings</strong>: <strong>Starter ($30/mo)</strong> tracks up
          to 800 variants and runs scheduled syncs twice a day, while{" "}
          <strong>Pro ($50/mo)</strong> unlocks unlimited variants and runs
          automatic syncs up to 5&times; per day with priority support. Both
          plans start with a 14-day free trial billed directly through Shopify
          and include the{" "}
          <Link href="/features/storefront-ticker">
            Metal Rate Ticker theme extension
          </Link>{" "}
          for Online Store 2.0 sections and vintage App embeds.
        </p>

        <p>
          Every scheduled run uses the exact same formula math, minimum change
          threshold, and per-gram stop-loss rules as a manual run, and stops
          automatically if a store&rsquo;s subscription lapses or uninstalls.
          MetalRate Sync requests only two Shopify scopes &mdash;{" "}
          <code>write_products</code> and <code>write_app_proxy</code> &mdash;
          and never reads customer names, order histories, or payment records.
        </p>

        <h2>6. Capabilities Matrix &amp; Related Resources</h2>
        <div
          className="docs-table-wrap table-scroll"
          role="region"
          tabIndex={0}
          aria-label="MetalRate Sync feature capability summary"
        >
          <table className="docs-table">
            <thead>
              <tr>
                <th>Capability</th>
                <th>How It Works in MetalRate Sync</th>
                <th>Reference</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Bullion &amp; Stop-Loss</strong></td>
                <td>Per-gram spot floor skips downward repricing when spot dips</td>
                <td><Link href="/features/bullion-repricing">Bullion Repricing</Link> &amp; <Link href="/features/gold-price-drop-protection">Drop Protection</Link></td>
              </tr>
              <tr>
                <td><strong>Silver 925 &amp; 999 Sync</strong></td>
                <td>Dedicated silver jewelry, silverware, and bullion bar formulas</td>
                <td><Link href="/features/silver-price-sync">Silver Price Sync</Link></td>
              </tr>
              <tr>
                <td><strong>Storefront Ticker</strong></td>
                <td>~11.7KB / ozt banner for OS 2.0 &amp; vintage App Embeds</td>
                <td><Link href="/features/storefront-ticker">Storefront Ticker</Link></td>
              </tr>
              <tr>
                <td><strong>Bulk CSV Onboarding</strong></td>
                <td>Matches <code>variant_id</code> first (no SKUs required), Bulk Ops &gt;2,000 variants</td>
                <td><Link href="/features/bulk-price-import">Bulk CSV Price Import</Link></td>
              </tr>
              <tr>
                <td><strong>Weight Units</strong></td>
                <td>Grams, Troy oz, Pennyweight (dwt), Tola, Vori</td>
                <td><Link href="/docs#weight-units">Weight Units Docs</Link></td>
              </tr>
              <tr>
                <td><strong>Permissions</strong></td>
                <td>Only <code>write_products</code> &amp; <code>write_app_proxy</code> (zero customer PII)</td>
                <td><Link href="/privacy">Privacy Policy</Link></td>
              </tr>
              <tr>
                <td><strong>App Comparisons</strong></td>
                <td>Side-by-side 2026 benchmarks &amp; migration guides</td>
                <td><Link href="/vs">Comparisons Hub</Link></td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          Ready to implement automated pricing? Read our{" "}
          <Link href="/guides/sell-gold-silver-bullion-shopify">
            Shopify bullion selling guide
          </Link>{" "}
          or review the{" "}
          <Link href="/vs/best-shopify-gold-rate-apps">
            best Shopify apps for live gold rates
          </Link>
          .
        </p>

        <BlogCta />

        <p style={{ marginTop: "32px" }}>
          <Link href="/">&larr; Back to home</Link>
        </p>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <span className="footer-brand">
            <Image src="/images/logo.png" alt="" width={22} height={22} />
            MetalRate Sync
          </span>
          <div className="footer-links">
            <Link href="/features">Features</Link>
            <Link href="/vs">Comparisons</Link>
            <Link href="/guides">Guides</Link>
            <Link href="/calculator">Calculator</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/docs">Docs</Link>
            <Link href="/#pricing">Pricing</Link>
            <a href={`mailto:${CONTACT_EMAIL}`}>Contact</a>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
          <span className="footer-tag">
            Built for people who sell metal by weight. ©{" "}
            {new Date().getFullYear()} Water Developments · listed on the
            Shopify App Store as <strong>Ounce: MetalRate Sync</strong>.
          </span>
        </div>
      </footer>
    </>
  );
}
