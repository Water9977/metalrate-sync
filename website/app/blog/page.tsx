import type { Metadata } from "next";
import Link from "next/link";
import { BlogFooter, BlogNav } from "./blog-shell";
import { POSTS } from "./posts";

export const metadata: Metadata = {
  title: {
    absolute: "Shopify Precious Metals Blog: Pricing & Guides | MetalRate",
  },
  description:
    "Practical playbooks for Shopify stores selling jewelry and bullion by weight. Learn spot rate sync, karat purity math, wastage, and bulk CSV workflows.",
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    title: "Shopify Precious Metals Blog: Pricing & Guides | MetalRate",
    description:
      "Practical playbooks for Shopify stores selling jewelry and bullion by weight. Learn spot rate sync, karat purity math, wastage, and bulk CSV workflows.",
    url: "https://metalratesync.com/blog",
    images: [
      {
        url: "/images/hero-feature.png",
        width: 1600,
        height: 900,
        alt: "MetalRate Sync Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopify Precious Metals Blog: Pricing & Guides | MetalRate",
    description:
      "Practical playbooks for Shopify stores selling jewelry and bullion by weight. Learn spot rate sync, karat purity math, wastage, and bulk CSV workflows.",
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
      name: "Blog",
      item: "https://metalratesync.com/blog",
    },
  ],
};

export default function BlogIndex() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <BlogNav />
      <main className="legal">
        <h1>Precious Metals E-Commerce &amp; Pricing Blog</h1>
        <p className="legal-date">
          Technical playbooks, pricing formulas, and automation guides by Water
          Developments
        </p>

        <p>
          Running a Shopify catalog for gold, silver, platinum, or palladium
          differs sharply from ordinary retail. Commodity spot rates move across
          global trading sessions, yet Shopify stores hold static variant prices
          until a merchant or app updates them. Leaving prices unadjusted during
          a rally lets buyers check out below replacement cost; leaving prices
          elevated after a pullback drives shoppers to bullion desks and
          competitors with fresher quotes.
        </p>

        <p>
          These articles document the exact math and Shopify operational
          workflows used by independent bench jewelers, South Asian bridal
          manufacturers, and coin dealerships. Every article sticks to concrete
          numbers: troy ounce conversions (`31.1035 g`), karat purity presets
          from 24K (`0.999`) down to 10K (`0.417`), making charges, casting
          wastage, tax layers, and SKU-less catalog mapping.
        </p>

        <h2>Published Playbooks &amp; Tutorials</h2>
        {[...POSTS].reverse().map((p) => (
          <section key={p.slug} style={{ marginBottom: "28px" }}>
            <h3 style={{ fontSize: "1.25rem", marginBottom: "8px" }}>
              <Link href={`/blog/${p.slug}`}>{p.title}</Link>
            </h3>
            <p style={{ marginTop: "4px", color: "var(--muted)" }}>
              {p.description}
            </p>
            <p style={{ fontSize: "13px", color: "var(--muted)", marginTop: "6px" }}>
              Published {p.date} &middot; Updated {p.dateModified}
            </p>
          </section>
        ))}

        <h2>Core Mechanics Covered Across the Series</h2>
        <ul>
          <li>
            <strong>Purity &amp; Unit Calibration:</strong> Converting spot
            quotes per troy ounce into grams, tola (`11.6638 g`), vori
            (`11.6638 g`), and pennyweight (`1.5552 g`), then multiplying by
            verified alloy presets (24K `0.999`, 22K `0.916`, 18K `0.750`, 14K
            `0.585`, 10K `0.417`, Sterling 925 `0.925`, Bullion `.9999`).
          </li>
          <li>
            <strong>Labor &amp; Casting Recovery:</strong> Structuring flat
            piece fees, per-gram charges, and percentage-of-metal making
            charges alongside bench wastage tolerances without distorting gross
            margin.
          </li>
          <li>
            <strong>Stop-Loss Floors &amp; Preview Diffs:</strong> Protecting
            inventory acquisition costs with per-gram rate floors inside a
            formula and reviewing every variant delta in a dry-run snapshot
            before Shopify prices change.
          </li>
          <li>
            <strong>Large-Catalog Batching:</strong> Using Shopify Bulk
            Operations API discovery above 2,000 variants and batched{" "}
            <code>productVariantsBulkUpdate</code> mutations (`250` variants per
            call) so thousands of items update cleanly without silent drops.
          </li>
        </ul>

        <h2>Related Tools &amp; Reference Sections</h2>
        <p>
          Ready to model a live piece or evaluate Shopify apps? Jump straight to
          our{" "}
          <Link href="/calculator">interactive jewelry price calculator</Link>,
          browse the{" "}
          <Link href="/guides/jewelry-pricing-formula">
            complete commercial jewelry pricing manual
          </Link>
          , read the{" "}
          <Link href="/guides/sell-gold-silver-bullion-shopify">
            Shopify bullion dealer operations guide
          </Link>
          , or compare options in our{" "}
          <Link href="/vs/best-shopify-gold-rate-apps">
            2026 Shopify gold rate app comparison
          </Link>
          . For step-by-step app setup, inspect the{" "}
          <Link href="/docs">MetalRate Sync documentation</Link> and{" "}
          <Link href="/features/bullion-repricing">
            automated bullion repricing overview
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
