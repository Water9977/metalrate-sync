import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BlogNav, BlogCta } from "../blog/blog-shell";
import { getLiveRates } from "../lib/rates";
import { CalculatorWidget, type RateItem } from "./calculator-widget";

const CONTACT_EMAIL = "metalratesync@gmail.com";

export const metadata: Metadata = {
  title: {
    absolute: "Jewelry & Bullion Price Calculator: Formulas | MetalRate",
  },
  description:
    "Calculate live gold, silver, and platinum jewelry prices by weight. Compute karat purity, making charges, wastage, and retail margins in real time.",
  alternates: { canonical: "/calculator" },
  openGraph: {
    type: "website",
    title: "Jewelry & Bullion Price Calculator: Formulas | MetalRate",
    description:
      "Calculate live gold, silver, and platinum jewelry prices by weight. Compute karat purity, making charges, wastage, and retail margins in real time.",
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
    title: "Jewelry & Bullion Price Calculator: Formulas | MetalRate",
    description:
      "Calculate live gold, silver, and platinum jewelry prices by weight. Compute karat purity, making charges, wastage, and retail margins in real time.",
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
    "Free standalone online pricing calculator for precious metals e-commerce: live USD spot rates for gold, silver, platinum, and palladium, alloy purities, making charges, wastage allowances, and retail markup.",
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
        <h1>Jewelry &amp; Bullion Live Price Calculator</h1>
        <p className="legal-date">
          Free Standalone Web Tool &bull; Live USD Spot Rates
        </p>

        <p>
          Calculate retail jewelry and bullion prices from live USD precious
          metal spot rates directly in your browser. Adjust the metal, alloy
          purity, weight unit (grams, troy ounces, tola, or pennyweight),
          making charges, casting wastage percentage, and retail markup to
          inspect a full cost breakdown before setting catalog prices.
        </p>

        <CalculatorWidget initialRates={rates} />

        <h2>Understanding the Calculation Steps</h2>
        <p>
          Precious metal retail pricing stacks raw metal content, production
          losses, labor, and margin in sequence. Each input in the tool above
          corresponds to one stage of the pricing calculation:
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
                <td><strong>Spot Price per Troy Oz</strong></td>
                <td>Market benchmark rate for pure bullion in USD</td>
                <td>Updated daily / live feed</td>
              </tr>
              <tr>
                <td><strong>Gram Conversion</strong></td>
                <td>Spot price divided by 31.1035 grams per troy ounce</td>
                <td>Deterministic factor</td>
              </tr>
              <tr>
                <td><strong>Purity Fraction</strong></td>
                <td>Fine metal ratio (e.g. 24K 0.999, 22K 0.916, 18K 0.750, 14K 0.585, 10K 0.417)</td>
                <td>0.417 to 0.999</td>
              </tr>
              <tr>
                <td><strong>Wastage Allowance</strong></td>
                <td>Percentage added to cover polishing, filing, and casting loss</td>
                <td>2.0% &ndash; 6.0%</td>
              </tr>
              <tr>
                <td><strong>Making Charges</strong></td>
                <td>Labor, CAD modeling, stone setting, and bench finishing</td>
                <td>$5 &ndash; $25/g or 8% &ndash; 25%</td>
              </tr>
              <tr>
                <td><strong>Retail Markup</strong></td>
                <td>Gross retail or wholesale margin applied to production subtotal</td>
                <td>15% &ndash; 60%</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Worked Example: 10g 18K Gold Ring</h2>
        <p>
          Suppose spot gold trades at <strong>$3,560.00 per troy ounce</strong>.
          Dividing by <code>31.1035</code> gives <strong>$114.46 per gram</strong>{" "}
          of pure 24K metal. For a 10-gram 18K ring (purity factor{" "}
          <code>0.750</code>):
        </p>
        <ul>
          <li>
            <strong>Pure gold weight:</strong> <code>10 g × 0.750 = 7.50 g</code>{" "}
            of fine gold, giving a raw metal cost of{" "}
            <code>7.50 × $114.46 = $858.45</code>.
          </li>
          <li>
            <strong>Wastage (3%):</strong>{" "}
            <code>$858.45 × 0.03 = $25.75</code>.
          </li>
          <li>
            <strong>Making charges (12% of metal):</strong>{" "}
            <code>$858.45 × 0.12 = $103.01</code>, bringing the production
            subtotal to <code>$987.21</code>.
          </li>
          <li>
            <strong>Retail markup (20%):</strong>{" "}
            <code>$987.21 × 1.20 = $1,184.65</code> pre-tax retail price.
          </li>
        </ul>
        <p>
          For deeper reference formulas and multi-metal examples, read our{" "}
          <Link href="/guides/jewelry-pricing-formula">
            commercial jewelry pricing formula guide
          </Link>
          .
        </p>

        <h2>Standalone Web Calculator vs. MetalRate Sync Shopify App</h2>
        <p>
          This page is a free standalone browser calculator for quick USD
          estimates. Inside the{" "}
          <Link href="/docs#formulas">MetalRate Sync Shopify app</Link>, formulas
          support your store&apos;s own currency (including USD, INR, GBP, EUR,
          CAD, and AUD) and add production catalog controls not shown in the web
          widget:
        </p>
        <ul>
          <li>
            <strong>Additional units &amp; tax:</strong> Enter variant weights
            in <strong>Vori</strong> alongside grams, troy ounces, pennyweight,
            and tola, and layer <strong>Tax %</strong> (such as GST or VAT) on
            top of markup.
          </li>
          <li>
            <strong>Rounding &amp; thresholds:</strong> Snap final prices to
            nearest <code>1 / 5 / 10 / 25 / 50 / 100</code>, enable{" "}
            <code>.99</code> endings, or set a minimum dollar change threshold.
          </li>
          <li>
            <strong>Margin safeguards:</strong> Add a{" "}
            <Link href="/features/bullion-repricing">
              per-gram stop-loss floor
            </Link>{" "}
            to skip downward repricing if spot drops below your cost, inspect
            every change in Preview &amp; Sync, and automate updates across your
            Shopify catalog.
          </li>
        </ul>

        <h2>Frequently Asked Questions</h2>
        <h3>How does this calculator convert troy ounces to grams?</h3>
        <p>
          It divides the live spot price per troy ounce by{" "}
          <code>31.1035</code> grams per troy ounce, then multiplies by your
          entered weight and selected purity fraction.
        </p>
        <h3>Can I use this calculator for silver, platinum, and palladium?</h3>
        <p>
          Yes. Switch the metal button to Silver (Fine 999 or Sterling 925),
          Platinum (Pt950), or Palladium (Pd950) above to compute prices using
          current spot rates for each metal.
        </p>
        <h3>How do I apply these formulas across my Shopify store?</h3>
        <p>
          Install MetalRate Sync from the Shopify App Store, create your
          formulas once, and assign weights via product pages or{" "}
          <Link href="/docs#bulk-import">CSV bulk import</Link>. You can also
          compare options in our{" "}
          <Link href="/vs/best-shopify-gold-rate-apps">
            Shopify gold rate app guide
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
