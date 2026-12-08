import type { Metadata } from "next";
import Link from "next/link";
import { BlogFooter, BlogNav } from "../blog/blog-shell";

export const metadata: Metadata = {
  title: {
    absolute: "Precious Metals Guides for Shopify Stores | MetalRate",
  },
  description:
    "Operational guides for selling gold, silver, and bullion on Shopify. Master payment gateways, transit insurance, AML compliance, and jewelry pricing math.",
  alternates: { canonical: "/guides" },
  openGraph: {
    type: "website",
    title: "Precious Metals Guides for Shopify Stores | MetalRate",
    description:
      "Operational guides for selling gold, silver, and bullion on Shopify. Master payment gateways, transit insurance, AML compliance, and jewelry math.",
    url: "https://metalratesync.com/guides",
    images: [
      {
        url: "/images/hero-feature.png",
        width: 1600,
        height: 900,
        alt: "Precious Metals Shopify Guides",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Precious Metals Guides for Shopify Stores | MetalRate",
    description:
      "Operational guides for selling gold, silver, and bullion on Shopify. Master payment gateways, transit insurance, AML compliance, and jewelry math.",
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
      name: "Guides",
      item: "https://metalratesync.com/guides",
    },
  ],
};

const GUIDES = [
  {
    slug: "shopify-gold-jewellery-pricing-india",
    title: "Shopify Gold Jewellery Pricing in India: 22K 916, Wastage & 3% GST",
    description:
      "Operational manual for Indian jewellery brands selling in INR: BIS 916 hallmark factors, per-10g and tola/vori conversions, making charges, 3% GST, and live spot vs. IBJA/MCX manual desk rates.",
    cta: "Read India Jewellery Pricing Guide",
  },
  {
    slug: "sell-gold-silver-bullion-shopify",
    title: "How to Sell Gold & Silver Bullion on Shopify (2026 Guide)",
    description:
      "A complete operational playbook for bullion dealers: navigating high-risk merchant gateways, bank wire cash discounts, spot repricing with stop-loss floors, insured logistics, and FinCEN / IRS 8300 compliance.",
    cta: "Read Bullion Selling Guide",
  },
  {
    slug: "jewelry-pricing-formula",
    title: "The Commercial Jewelry Pricing Formula (Complete Guide)",
    description:
      "The complete reference manual with an embedded interactive pricing calculator: fine metal content, troy vs. avoirdupois math, karat purities, casting wastage, making charges, retail markup, tax, and psychological rounding.",
    cta: "Read Jewelry Pricing Guide",
  },
];

export default function GuidesIndexPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <BlogNav />
      <main className="legal">
        <h1>Precious Metals E-Commerce Guides</h1>
        <p className="legal-date">
          Operational playbooks and reference manuals by Water Developments
        </p>

        <p>
          Selling fine jewelry, numismatic coins, and physical bullion on
          Shopify requires specialized operational architecture that generic
          e-commerce playbooks never cover. Commodity spot rates shift across
          global sessions, meaning static product prices either expose thin
          bullion margins to arbitrage during market rallies or leave catalog
          items overpriced when spot pulls back.
        </p>

        <p>
          Beyond pricing math, high-ticket precious metals transactions carry
          distinct payment, shipping, and regulatory rules. Standard payment
          processors such as Stripe and Shopify Payments restrict
          investment-grade bullion bars and sovereign coins, pushing coin and
          bullion stores toward high-risk merchant underwriting, dual
          wire/credit cash-discount pricing, third-party armored or registered
          parcel insurance, and federal Anti-Money Laundering (AML) controls
          under FinCEN 31 CFR Part 1027 and IRS Form 8300.
        </p>

        <p>
          These long-form reference guides pair real operational guardrails with
          exact mathematical formulas. Whether you run an independent bench
          studio pricing 14K and 18K pieces by gram weight, a South Asian bridal
          brand working in tola or vori, or a bullion desk moving minted bars
          and rounds, start with the guide matching your business model.
        </p>

        <h2>What You Will Learn in These Guides</h2>
        <ul>
          <li>
            <strong>Bullion Payment &amp; Margin Architecture:</strong> How to
            pair high-risk credit card gateways with Bank Wire and ACH cash
            discounts so 2.9% card interchange fees never erase a 2% bullion
            spread, plus how to configure per-gram stop-loss floors.
          </li>
          <li>
            <strong>Insured Logistics &amp; Federal Compliance:</strong> Why
            standard UPS and FedEx declared-value limits cap precious metals at
            $1,000, when to ship via USPS Registered Mail ($50,000 coverage) vs.
            Parcel Pro or Shipsurance, and how FinCEN 31 CFR Part 1027 and IRS
            Form 8300 apply to dealers.
          </li>
          <li>
            <strong>Full Commercial Jewelry Equations:</strong> How troy ounce
            spot quotes convert to grams, tola, vori, and pennyweight, how
            karat purities, casting wastage, making charges, retail markup, tax
            inclusion, and psychological rounding interact, and how to test
            changes interactively before syncing Shopify variants.
          </li>
        </ul>

        <div style={{ display: "grid", gap: "24px", marginTop: "32px" }}>
          {GUIDES.map((g) => (
            <article
              key={g.slug}
              style={{
                background: "var(--coal, #121212)",
                border: "1px solid var(--line, rgba(255, 255, 255, 0.12))",
                borderRadius: "var(--radius, 14px)",
                padding: "24px",
                transition: "border-color 0.2s ease",
              }}
            >
              <h2 style={{ margin: "0 0 10px", fontSize: "1.2rem", fontWeight: 600 }}>
                <Link
                  href={`/guides/${g.slug}`}
                  style={{ color: "var(--text, #ede9df)", borderBottom: "none" }}
                >
                  {g.title}
                </Link>
              </h2>
              <p style={{ color: "var(--silver, #c9cdd3)", fontSize: "0.95rem", marginBottom: "14px", lineHeight: 1.6 }}>
                {g.description}
              </p>
              <Link
                href={`/guides/${g.slug}`}
                style={{
                  color: "var(--gold, #e8b54a)",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  borderBottom: "1px solid var(--gold-deep, #8a6519)",
                }}
              >
                {g.cta} &rarr;
              </Link>
            </article>
          ))}
        </div>

        <h2>Further Reading &amp; Tools</h2>
        <p>
          Pair these reference manuals with our{" "}
          <Link href="/calculator">standalone live rate calculator</Link>,
          explore topic deep-dives on the{" "}
          <Link href="/blog">MetalRate Sync blog</Link>, inspect{" "}
          <Link href="/features/bullion-repricing">
            bullion repricing &amp; stop-loss protection
          </Link>
          , or compare Shopify apps in our{" "}
          <Link href="/vs/shopify-precious-metals-apps">
            2026 Shopify precious metals app benchmark
          </Link>
          . Technical setup instructions live in the{" "}
          <Link href="/docs">MetalRate Sync docs</Link>.
        </p>

        <p style={{ marginTop: "40px" }}>
          <Link href="/">&larr; Back to home</Link>
        </p>
      </main>
      <BlogFooter />
    </>
  );
}
