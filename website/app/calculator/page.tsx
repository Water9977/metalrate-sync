import type { Metadata } from "next";
import Link from "next/link";
import { BlogCta, BlogFooter, BlogNav } from "../blog/blog-shell";
import { getLiveRates } from "../lib/rates";
import { CalculatorWidget, type RateItem } from "./calculator-widget";

export const metadata: Metadata = {
  title: {
    absolute: "Jewelry & Bullion Price Calculator: 22K, GST | MetalRate",
  },
  description:
    "Calculate gold, silver, and platinum jewelry prices in USD, INR, GBP, or EUR. Model 22K 916 purity, 10g/tola/vori weight, making charges, wastage & GST.",
  alternates: { canonical: "/calculator" },
  openGraph: {
    type: "website",
    title: "Jewelry & Bullion Price Calculator: 22K, GST | MetalRate",
    description:
      "Calculate gold, silver, and platinum jewelry prices in USD, INR, GBP, or EUR. Model 22K 916 purity, 10g/tola/vori weight, making charges, wastage & GST.",
    url: "https://metalratesync.com/calculator",
    images: [
      {
        url: "/images/hero-feature.png",
        width: 1600,
        height: 900,
        alt: "Jewelry & Bullion Price Calculator for Shopify",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jewelry & Bullion Price Calculator: 22K, GST | MetalRate",
    description:
      "Calculate gold, silver, and platinum jewelry prices in USD, INR, GBP, or EUR. Model 22K 916 purity, 10g/tola/vori weight, making charges, wastage & GST.",
    images: ["/images/hero-feature.png"],
  },
};

const DEFAULT_RATES: RateItem[] = [
  { metal: "GOLD", pricePerOzt: 4017.99 },
  { metal: "SILVER", pricePerOzt: 55.91 },
  { metal: "PLATINUM", pricePerOzt: 1597.66 },
  { metal: "PALLADIUM", pricePerOzt: 1249.71 },
];

const webAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Jewelry and Bullion Live Price Calculator",
  url: "https://metalratesync.com/calculator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "Free standalone online pricing calculator for precious metals e-commerce: live spot rates for gold, silver, platinum, and palladium, multi-currency FX conversion, 22K 916 and 925 silver presets, making charges, wastage, and tax / GST.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  creator: {
    "@type": "Organization",
    name: "Water Developments",
    url: "https://metalratesync.com",
  },
  publisher: {
    "@type": "Organization",
    name: "Water Developments",
    url: "https://metalratesync.com",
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
      name: "Pricing Calculator",
      item: "https://metalratesync.com/calculator",
    },
  ],
};

export default async function CalculatorPage() {
  const live = await getLiveRates();
  const rates: RateItem[] = live?.ticks
    ? live.ticks.map((t) => ({
        metal: t.metal,
        pricePerOzt: parseFloat(t.price.replace(/,/g, "")) || 0,
      }))
    : DEFAULT_RATES;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <BlogNav />
      <main className="legal">
        <h1>Jewelry &amp; Jewellery Live Price Calculator</h1>
        <p className="legal-date">
          Free Standalone Web Tool &bull; Multi-Currency &amp; Per-10g Spot Rates
        </p>

        <p>
          Calculate retail gold, silver, platinum, and palladium prices from live
          spot benchmarks or your own custom IBJA / MCX desk rate directly in
          your browser. Switch between USD, INR, GBP, EUR, CAD, AUD, and AED,
          pick karat or sterling purity (including 22K 916 BIS hallmark and
          Sterling 925), enter weight in grams, troy ounces, tola, vori, or
          pennyweight, and model making charges, casting wastage, markup, and
          Tax / GST in real time.
        </p>

        <CalculatorWidget initialRates={rates} />

        <h2>Understanding the Calculation Steps</h2>
        <p>
          Precious metal retail pricing stacks fine metal content, casting losses,
          craftsmanship labor, margin, and statutory sales tax or GST in sequence.
          Each input above matches the order of operations in the MetalRate Sync
          pricing engine:
        </p>

        <div
          className="docs-table-wrap table-scroll"
          role="region"
          tabIndex={0}
          aria-label="Jewelry pricing formula breakdown"
        >
          <table className="docs-table">
            <thead>
              <tr>
                <th>Factor</th>
                <th>Mathematical Role</th>
                <th>Typical Range</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Spot or Desk Rate</strong></td>
                <td>Live global USD/ozt converted by FX, or your manual per-gram IBJA / MCX rate</td>
                <td>Updated live / custom override</td>
              </tr>
              <tr>
                <td><strong>Gram Conversion</strong></td>
                <td>Troy oz / 31.1035 g; Tola or Vori &times; 11.6638 g; Pennyweight &times; 1.5552 g</td>
                <td>Deterministic factor</td>
              </tr>
              <tr>
                <td><strong>Purity Fraction</strong></td>
                <td>Fine metal ratio (Bullion 1.0, 24K 0.999, 22K 0.916, 18K 0.750, 14K 0.585, 925 0.925)</td>
                <td>0.417 to 1.000</td>
              </tr>
              <tr>
                <td><strong>Wastage Allowance</strong></td>
                <td>Percentage of metal value added to recover polishing, filing, and casting shrinkage</td>
                <td>2.0% &ndash; 6.0%</td>
              </tr>
              <tr>
                <td><strong>Making Charges</strong></td>
                <td>Labor modeled as % of metal value, per-gram rate, or flat fee per piece</td>
                <td>3% &ndash; 25% or per-gram</td>
              </tr>
              <tr>
                <td><strong>Markup &amp; Tax / GST</strong></td>
                <td>Retail margin applied to production subtotal, followed by sales tax (e.g. 3% India GST)</td>
                <td>3% GST / 15% &ndash; 60% markup</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Worked Example: 10g 18K Ring &amp; 22K 916 INR Chain</h2>
        <p>
          Suppose live spot gold trades at <strong>$3,560.00 per troy ounce</strong>{" "}
          (<code>$114.46 / gram</code> fine 24K). For a 10-gram 18K ring (purity
          factor <code>0.750</code>):
        </p>
        <ul>
          <li>
            <strong>Pure gold weight:</strong> <code>10 g × 0.750 = 7.50 g</code>{" "}
            of fine gold, giving a raw metal cost of{" "}
            <code>7.50 × $114.46 = $858.45</code>.
          </li>
          <li>
            <strong>Wastage (3%) &amp; making (12% of metal):</strong>{" "}
            <code>$25.75</code> wastage plus <code>$103.01</code> making reaches a{" "}
            <code>$987.21</code> production subtotal.
          </li>
          <li>
            <strong>Retail markup (20%):</strong>{" "}
            <code>$987.21 × 1.20 = $1,184.65</code> before local sales tax.
          </li>
        </ul>
        <p>
          Selling in India with BIS 916 hallmark jewelry and 3% GST? Switch the
          currency dropdown above to <strong>INR (₹)</strong>, select{" "}
          <strong>22K Gold (916 BIS)</strong>, paste your morning per-gram 24K
          rate if needed, and enter <code>3</code> into Tax / GST (%). Read our
          complete{" "}
          <Link href="/guides/shopify-gold-jewellery-pricing-india">
            Shopify gold jewellery pricing guide for India
          </Link>{" "}
          and{" "}
          <Link href="/guides/jewelry-pricing-formula">
            commercial jewelry pricing formula manual
          </Link>{" "}
          for detailed worked scenarios.
        </p>

        <h2>Standalone Web Calculator vs. MetalRate Sync Shopify App</h2>
        <p>
          This page models single SKUs directly in your browser. Inside the{" "}
          <Link href="/docs#formulas">MetalRate Sync Shopify app</Link>, formulas
          run deterministically in your store&apos;s base currency and add
          production catalog controls built for automated store updates:
        </p>
        <ul>
          <li>
            <strong>Rounding &amp; thresholds:</strong> Snap final prices to
            nearest <code>1 / 5 / 10 / 25 / 50 / 100</code>, add optional{" "}
            <code>.99</code> endings, or set a minimum change threshold so tiny
            rate noise never nudges catalog prices unnecessarily.
          </li>
          <li>
            <strong>Stop-loss margin floors:</strong> Set a{" "}
            <Link href="/features/gold-price-drop-protection">
              per-gram stop-loss rate floor
            </Link>{" "}
            on any formula to pause downward repricing during sharp market dips.
          </li>
          <li>
            <strong>Preview &amp; batch sync:</strong> Inspect every variant&apos;s
            current vs. proposed price in Preview &amp; Sync before clicking
            Apply, onboard un-SKU&apos;d catalogs via{" "}
            <Link href="/docs#bulk-import">variant_id CSV bulk import</Link>,
            and track every rate snapshot in History.
          </li>
        </ul>

        <h2>Frequently Asked Questions</h2>
        <h3>How does this calculator convert troy ounces to grams and per-10g?</h3>
        <p>
          It divides the spot price per troy ounce by <code>31.1034768</code>{" "}
          grams per troy ounce to get the exact fine 24K per-gram rate, then
          multiplies by <code>10</code> for the per-10-gram display. If you
          enter a custom per-gram rate, all unit weights calculate directly from
          your entered desk rate.
        </p>
        <h3>Can I model silver, platinum, and Indian 916 hallmark gold with GST?</h3>
        <p>
          Yes. Switch metal to Silver (Fine 999 or Sterling 925), Platinum
          (Pt950), or Palladium (Pd950), set currency to USD, INR, GBP, EUR, CAD,
          AUD, or AED, choose Vori or Tola if needed, and enter your statutory
          Tax / GST percentage in the Tax field.
        </p>
        <h3>How do I sync these formulas to my Shopify store automatically?</h3>
        <p>
          Install MetalRate Sync from the Shopify App Store (14-day free trial),
          configure your formulas once, and assign weights via product pages or
          CSV import. Compare alternatives anytime in our{" "}
          <Link href="/vs/best-shopify-gold-rate-apps">
            2026 Shopify gold rate app guide
          </Link>{" "}
          or explore{" "}
          <Link href="/features/silver-price-sync">
            Shopify silver price sync
          </Link>
          .
        </p>

        <BlogCta />

        <p style={{ marginTop: "32px" }}>
          <Link href="/">&larr; Back to home</Link>
        </p>
      </main>
      <BlogFooter />
    </>
  );
}
