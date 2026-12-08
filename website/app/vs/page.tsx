import type { Metadata } from "next";
import Link from "next/link";
import { BlogFooter, BlogNav } from "../blog/blog-shell";

export const metadata: Metadata = {
  title: {
    absolute: "Precious Metals Shopify Apps: Reviews & Guides | MetalRate",
  },
  description:
    "Compare precious metal pricing apps for Shopify in 2026. Review live rate feeds, preview diffs, stop-loss floors, bulk CSV workflows, and plan pricing.",
  alternates: { canonical: "/vs" },
  openGraph: {
    type: "website",
    title: "Precious Metals Shopify Apps: Reviews & Guides | MetalRate",
    description:
      "Compare precious metal pricing apps for Shopify in 2026. Review live rate feeds, preview diffs, stop-loss floors, bulk CSV workflows, and plan pricing.",
    url: "https://metalratesync.com/vs",
    images: [
      {
        url: "/images/hero-feature.png",
        width: 1600,
        height: 900,
        alt: "Shopify Precious Metals Apps Comparisons",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Precious Metals Shopify Apps: Reviews & Guides | MetalRate",
    description:
      "Compare precious metal pricing apps for Shopify in 2026. Review live rate feeds, preview diffs, stop-loss floors, bulk CSV workflows, and plan pricing.",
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
      name: "Comparisons",
      item: "https://metalratesync.com/vs",
    },
  ],
};

const COMPARISONS = [
  {
    slug: "best-shopify-gold-rate-apps",
    title: "Best Shopify Apps for Live Gold & Precious Metal Rates (2026)",
    description:
      "A buyer's decision guide by store type: bullion dealers vs. by-weight jewelers vs. custom API builds vs. manual spreadsheets, plus when each Shopify App Store option fits.",
  },
  {
    slug: "shopify-precious-metals-apps",
    title: "Shopify Precious Metals Apps: 2026 Comparison & Benchmark",
    description:
      "A fact-checked November 2026 feature and pricing matrix covering GPE, MetalIQ, KaratSync, JewelSync, nFusion, Gold Feed Inc., Metal Updater, GoldPricer, Red Fox, SpotMetal, and MetalRate Sync.",
  },
  {
    slug: "gold-feed-alternative",
    title: "Gold Feed Inc Alternative for Shopify: Live Sync at Scale",
    description:
      "An objective side-by-side breakdown comparing Gold Feed Inc. ($50/mo) and MetalRate Sync ($30-$50/mo), plus exact migration steps using variant_id CSV templates.",
  },
  {
    slug: "gpe-alternative",
    title: "GPE: Live Gold Price Editor Alternative for Shopify",
    description:
      "Side-by-side comparison of GPE ($15.99-$39.99/mo) and MetalRate Sync ($30-$50/mo): dry-run preview diffs, POS sync vs. self-serve theme setup, diamond slabs, and CSV import.",
  },
  {
    slug: "jewelsync-alternative",
    title: "JewelSync Alternative for Shopify: JewelSync vs. MetalRate Sync",
    description:
      "Compare JewelSync by KLYX ($9.99-$49.99/mo) vs. MetalRate Sync ($30-$50/mo) across diamond carats, storefront tickers, trials, Palladium, and audit trails.",
  },
];

export default function ComparisonsIndexPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <BlogNav />
      <main className="legal">
        <h1>Shopify Precious Metals Pricing App Comparisons</h1>
        <p className="legal-date">
          Verified November 2026 market research, pricing matrices, and
          migration playbooks by Water Developments
        </p>

        <p>
          Choosing a precious metals pricing app on Shopify shapes your gross
          margin, catalog accuracy, and daily workflow. Unlike general discount
          or bulk-price editors, gold and bullion stores require spot rate
          synchronization for Gold (XAU), Silver (XAG), Platinum (XPT), and
          Palladium (XPD), reliable weight conversions, and safeguards against
          stale or erroneous updates.
        </p>

        <p>
          The Shopify App Store category expanded sharply in 2026, with newer
          entrants launching free tiers, price-breakup widgets, and preview
          workflows alongside long-running tools such as Gold Feed Inc., GPE,
          and nFusion. Meanwhile, some listings still omit dry-run previews,
          force strict SKU formatting, or gate automated scheduling behind
          higher tiers.
        </p>

        <h2>How We Evaluate Precious Metals Apps</h2>
        <p>
          Each comparison on this site separates verified Shopify App Store
          listing facts (pricing, review counts, supported metals, and trial
          terms checked in November 2026) from architectural mechanics. We
          test how apps handle real catalog edge cases—such as un-SKU&apos;d
          custom rings, mixed unit workflows, multi-thousand-variant exports,
          and temporary spot-feed hiccups—rather than repeating generic
          marketing bullet points:
        </p>
        <ul>
          <li>
            <strong>Catalog Discovery &amp; Batch Mutation Safety:</strong>{" "}
            Whether the tool handles stores above 2,000 variants using Shopify
            Bulk Operations API discovery and batched{" "}
            <code>productVariantsBulkUpdate</code> mutations (`250` variants per
            call) rather than fragile one-by-one REST loops.
          </li>
          <li>
            <strong>Preview Before Commit:</strong> Whether merchants inspect a
            variant-level diff (old price, new price, % change) and commit the
            exact snapshot approved rather than pushing blind updates.
          </li>
          <li>
            <strong>Per-Variant Audit Logging:</strong> Whether every sync run
            logs updated, skipped, and failed variants alongside the exact rate
            snapshot used to compute prices.
          </li>
          <li>
            <strong>SKU-Optional Onboarding &amp; Formula Depth:</strong>{" "}
            Whether stores with custom or un-SKU&apos;d pieces can match by
            permanent Shopify <code>variant_id</code> and configure purity
            presets, making charges, wastage, markup, tax, rounding, and
            stop-loss rate floors.
          </li>
        </ul>

        <h2>Comparison Guides &amp; Benchmarks</h2>
        {COMPARISONS.map((c) => (
          <section key={c.slug} style={{ marginBottom: "28px" }}>
            <h3 style={{ fontSize: "1.25rem", marginBottom: "8px" }}>
              <Link href={`/vs/${c.slug}`}>{c.title}</Link>
            </h3>
            <p style={{ marginTop: "4px", color: "var(--muted)" }}>
              {c.description}
            </p>
          </section>
        ))}

        <h2>Switching Without Disruption</h2>
        <p>
          Transitioning from Gold Feed Inc., GPE, or spreadsheet workflows never
          requires restructuring SKUs or editing theme Liquid. MetalRate Sync
          maps variants via permanent Shopify <code>variant_id</code> values
          and lets you verify every price delta in a dry-run snapshot before
          switching off your old app.
        </p>

        <h2>Explore Supporting Tools &amp; Documentation</h2>
        <p>
          Evaluating formulas before installing? Test your margins in the{" "}
          <Link href="/calculator">live jewelry price calculator</Link>, review
          how{" "}
          <Link href="/features/storefront-ticker">
            the storefront rate ticker
          </Link>{" "}
          and{" "}
          <Link href="/features/bullion-repricing">
            stop-loss bullion repricing
          </Link>{" "}
          work, or inspect the complete{" "}
          <Link href="/docs">MetalRate Sync documentation</Link> and{" "}
          <Link href="/guides/sell-gold-silver-bullion-shopify">
            bullion dealer setup guide
          </Link>
          .
        </p>

        <p style={{ marginTop: "32px" }}>
          <Link href="/">&larr; Back to home</Link>
        </p>
      </main>
      <BlogFooter />
    </>
  );
}
