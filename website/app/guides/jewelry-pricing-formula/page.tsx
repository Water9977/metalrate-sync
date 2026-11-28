import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BlogCta, BlogFooter, BlogNav } from "../../blog/blog-shell";
import { CalculatorWidget, type RateItem } from "../../calculator/calculator-widget";
import { getLiveRates } from "../../lib/rates";

export const metadata: Metadata = {
  title: {
    absolute: "Jewelry Pricing Formula: Grams, Karats & Wastage | MetalRate",
  },
  description:
    "Commercial jewelry pricing manual with interactive calculator: troy oz math, karat purities, wastage, making charges, markup, tax & clean rounding.",
  alternates: { canonical: "/guides/jewelry-pricing-formula" },
  openGraph: {
    type: "article",
    title: "Jewelry Pricing Formula: Grams, Karats & Wastage | MetalRate",
    description:
      "Commercial jewelry pricing manual with interactive calculator: troy oz math, karat purities, wastage, making charges, markup, tax & clean rounding.",
    url: "https://metalratesync.com/guides/jewelry-pricing-formula",
    images: [
      {
        url: "/images/hero-feature.png",
        width: 1600,
        height: 900,
        alt: "Jewelry Pricing Formula Guide",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jewelry Pricing Formula: Grams, Karats & Wastage | MetalRate",
    description:
      "Commercial jewelry pricing manual with interactive calculator: troy oz math, karat purities, wastage, making charges, markup, tax & clean rounding.",
    images: ["/images/hero-feature.png"],
  },
};

const DEFAULT_RATES: RateItem[] = [
  { metal: "GOLD", pricePerOzt: 4017.99 },
  { metal: "SILVER", pricePerOzt: 55.91 },
  { metal: "PLATINUM", pricePerOzt: 1597.66 },
  { metal: "PALLADIUM", pricePerOzt: 1249.71 },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "The Commercial Jewelry Pricing Formula: Karats, Grams, Wastage, Markup & Tax",
  description:
    "Complete commercial reference manual and interactive pricing calculator for jewelry manufacturers and Shopify stores: fine metal content, wastage, making charges, markup, and tax.",
  image: "https://metalratesync.com/images/hero-feature.png",
  datePublished: "2026-11-15",
  dateModified: "2026-11-27",
  mainEntityOfPage: "https://metalratesync.com/guides/jewelry-pricing-formula",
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
      name: "Jewelry Pricing Formula",
      item: "https://metalratesync.com/guides/jewelry-pricing-formula",
    },
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Why is gold priced by troy ounce instead of standard avoirdupois ounce?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The international bullion trade strictly uses troy ounces (31.1035 grams) rather than avoirdupois ounces (28.3495 grams). Pricing jewelry with standard ounces introduces an immediate 8.8% to 9.7% pricing error on pure metal costs.",
      },
    },
    {
      "@type": "Question",
      name: "How much wastage should a jeweler charge on custom casting?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Typical casting and bench wastage ranges between 2.0% and 6.0%. Complex micro-pave stone settings or filigree work generate higher filing loss (5% to 8%), whereas machine-stamped plain bands average 1.5% to 2.5%.",
      },
    },
    {
      "@type": "Question",
      name: "Can I automate this exact formula in my Shopify store?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. MetalRate Sync allows merchants to define weight, karat purity, making charges, wastage, markup, tax, and rounding across product variants, automatically updating retail prices when rates refresh.",
      },
    },
  ],
};

export default async function JewelryPricingFormulaGuidePage() {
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
        <h1>The Commercial Jewelry Pricing Formula (Complete Guide)</h1>
        <p className="legal-date">
          Published November 15, 2026 &middot; Updated November 27, 2026 &middot;
          Reference Manual &amp; Interactive Calculator by Water Developments
        </p>

        <p>
          Standard retail products rely on static keystone markups (cost &times;
          2). Fine jewelry behaves differently: raw metal accounts for a large
          share of unit cost, global spot quotes shift every day, and
          production adds sequential layers for alloy purity, casting loss,
          bench craftsmanship, retail margin, tax, and storefront rounding.
        </p>

        <p>
          This reference manual documents the exact commercial equation—plus an
          interactive pricing workbench right below so you can test weights,
          karats, making charges, wastage, and markups against live rates before
          deploying formulas to Shopify.
        </p>

        <h2>The Complete 6-Stage Commercial Equation</h2>
        <p>
          Every gold, silver, platinum, or palladium jewelry SKU follows six
          ordered calculation stages from raw commodity quote to final
          storefront price:
        </p>

        <div className="formula-strip" style={{ margin: "20px 0 24px" }}>
          <code>
            Final Price = Round( [ (<span className="f-hl">Weight &times; Purity &times; SpotPerGram</span>)
            {" + "}
            <span className="f-hl">Wastage</span> + <span className="f-hl">Making</span> ]
            {" \u00d7 (1 + "}
            <span className="f-hl">Markup%</span>
            {") \u00d7 (1 + "}
            <span className="f-hl">Tax%</span>) )
          </code>
        </div>

        <p>
          Notice two strict ordering dependencies: wastage scales off raw fine
          metal value (never off labor), and retail markup plus tax compound on
          top of total manufacturing cost rather than raw bullion alone.
        </p>

        <h2>Interactive Commercial Jewelry Pricing Workbench</h2>
        <p>
          Adjust metal, purity preset, weight unit (Grams, Troy Ounces, Tola, or
          Pennyweight), making charge mode, wastage %, and markup % below to
          inspect the live step-by-step breakdown. (For standalone bookmarking,
          this widget also lives on{" "}
          <Link href="/calculator">/calculator</Link>; note that Vori weight
          units, Tax %, rounding steps, and stop-loss floors live inside the
          MetalRate Sync Shopify app itself.)
        </p>

        <CalculatorWidget initialRates={rates} />

        <h2>Stage 1: Spot Price to Gram Conversion &amp; Weight Units</h2>
        <p>
          International precious metal desks (LBMA and COMEX) quote spot per{" "}
          <strong>troy ounce (oz t)</strong>, equal to{" "}
          <strong>31.1034768 grams</strong> (<code>31.1035 g</code>)—never
          the <code>28.3495 g</code> avoirdupois ounce used for food and postal
          scales. Dividing spot by 28.35 g inflates your gram cost by ~9.7%,
          while multiplying backwards introduces an ~8.8% shortfall.
        </p>

        <div className="formula-strip" style={{ margin: "16px 0 24px" }}>
          <code>
            Spot Price per Gram ={" "}
            <span className="f-hl">Spot Price per Troy Ounce / 31.1035</span>
          </code>
        </div>

        <p>
          Once you have the pure per-gram rate, convert any workshop scale unit
          into grams using standard international constants:
        </p>
        <ul>
          <li>
            <strong>1 Troy Ounce (oz t):</strong> 31.1035 grams
          </li>
          <li>
            <strong>1 Tola / 1 Vori (Bhori):</strong> 11.6638 grams
          </li>
          <li>
            <strong>1 Pennyweight (dwt):</strong> 1.5552 grams (1/20 troy ounce)
          </li>
        </ul>

        <h2>Stage 2: Fine Metal Content &amp; Karat Purity Factors</h2>
        <p>
          Pure 24K gold is rarely durable enough for prongs and daily-wear
          shanks, so workshops alloy gold with copper, silver, zinc, or
          palladium. Always multiply weight by the alloy&apos;s exact purity
          coefficient—never use 24K spot directly on alloyed pieces. For deeper
          multi-karat variant strategies (10K through 24K) and white/rose alloy
          notes, read our{" "}
          <Link href="/blog/karat-gold-pricing-shopify">
            karat gold pricing guide
          </Link>
          .
        </p>

        <div
          className="docs-table-wrap table-scroll"
          role="region"
          tabIndex={0}
          aria-label="Karat purity breakdown and fine gold fractions"
        >
          <table className="docs-table">
            <thead>
              <tr>
                <th>Alloy / Stamp</th>
                <th>Millesimal Fineness</th>
                <th>Purity Factor</th>
                <th>Standard Commercial Use</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Bullion .9999 / 24K</strong>
                </td>
                <td>999.9 / 999</td>
                <td>1.000 / 0.999</td>
                <td>Investment bars, sovereign coins, high-purity bangles</td>
              </tr>
              <tr>
                <td>
                  <strong>22K Gold</strong>
                </td>
                <td>916</td>
                <td>0.916</td>
                <td>Traditional South Asian &amp; Middle Eastern bridal jewelry</td>
              </tr>
              <tr>
                <td>
                  <strong>18K Gold</strong>
                </td>
                <td>750</td>
                <td>0.750</td>
                <td>Luxury fine jewelry, European designer &amp; bridal lines</td>
              </tr>
              <tr>
                <td>
                  <strong>14K Gold</strong>
                </td>
                <td>585 (exact 14/24 = 0.5833)</td>
                <td>0.585</td>
                <td>Dominant North American fine jewelry durability standard</td>
              </tr>
              <tr>
                <td>
                  <strong>10K Gold</strong>
                </td>
                <td>417</td>
                <td>0.417</td>
                <td>US minimum legal gold karat; durable rings &amp; chains</td>
              </tr>
              <tr>
                <td>
                  <strong>Sterling Silver (925)</strong>
                </td>
                <td>925</td>
                <td>0.925</td>
                <td>Fine silver chains, charms, bracelets, and hollowware</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Stage 3: Casting Wastage Allowance (Tunch &amp; Fire Loss)</h2>
        <p>
          Melting, lost-wax casting, sprue cutting, filing, and polishing
          generate non-recoverable dust and sweeps. Workshops recover that loss
          as a percentage of fine metal value:
        </p>
        <div className="formula-strip" style={{ margin: "16px 0 24px" }}>
          <code>
            Wastage Cost ={" "}
            <span className="f-hl">Raw Metal Cost &times; (Wastage% / 100)</span>
          </code>
        </div>
        <ul>
          <li>
            <strong>Machine-stamped bands &amp; chains:</strong> 1.5% &ndash; 2.5%
          </li>
          <li>
            <strong>Standard castings &amp; prong rings:</strong> 3.0% &ndash; 5.0%
          </li>
          <li>
            <strong>Articulated filigree &amp; micro-pave:</strong> 5.5% &ndash; 8.0%
          </li>
        </ul>

        <h2>Stage 4: Making Charges (Flat, Per-Gram, or % of Metal)</h2>
        <p>
          Making charges cover bench labor, CAD wax printing, assembly, stone
          setting, and rhodium plating. Pick the model matching your SKU type:
        </p>
        <ul>
          <li>
            <strong>Flat Fixed Fee ($/piece):</strong> Best for solitaire rings
            and pendants where labor stays fixed across sizes or karats.
          </li>
          <li>
            <strong>Per-Gram Charge ($/gram):</strong> Best for chains, bangles,
            and curb links where polishing and assembly scale with mass.
          </li>
          <li>
            <strong>Percentage of Metal Value (%):</strong> Best when you want
            labor recovery to index upward automatically during commodity rallies.
          </li>
        </ul>
        <p>
          Compare side-by-side making-charge scenarios in our{" "}
          <Link href="/blog/jewelry-making-charges-wastage-shopify">
            making charges and wastage tutorial
          </Link>
          .
        </p>

        <h2>Stage 5: Retail Markup, Tax Inclusion, and Clean Rounding</h2>
        <p>
          Summing <code>Raw Metal + Wastage + Making</code> gives your{" "}
          <strong>Base Production Cost (COGS)</strong>. Apply your commercial
          markup (percentage of subtotal or flat dollar margin) to fund
          marketing, payment processing, insurance, and profit.
        </p>
        <p>
          If you sell in tax-inclusive jurisdictions (such as GST in India or
          VAT in Europe), multiply the post-markup retail price by{" "}
          <code>(1 + Tax% / 100)</code>. Finally, apply step rounding (nearest
          $1, $5, $10, $25, $50, or $100) and optional <code>.99</code>{" "}
          endings at the very end so prices display cleanly on product cards.
        </p>

        <h2>Three Worked Commercial Calculations</h2>
        <p>
          Using an illustrative gold spot price of{" "}
          <strong>$2,650.00 per troy ounce</strong> ($85.20/g of 24K gold), see
          how the identical equation scales across three distinct products:
        </p>

        <h3>Example 1: 14K Gold Solitaire Ring (4.2 grams, Flat Making)</h3>
        <ul>
          <li>
            <strong>Fine Gold Content:</strong> 4.2 g &times; 0.585 = 2.457 g
          </li>
          <li>
            <strong>Raw Metal Cost:</strong> 2.457 g &times; $85.20 = $209.34
          </li>
          <li>
            <strong>Wastage (4%):</strong> $209.34 &times; 0.04 = $8.37
          </li>
          <li>
            <strong>Making Charge (Flat):</strong> $65.00
          </li>
          <li>
            <strong>Production Subtotal:</strong> $209.34 + $8.37 + $65.00 =
            $282.71
          </li>
          <li>
            <strong>Retail Markup (50%):</strong> $282.71 &times; 1.50 ={" "}
            <strong>$424.07</strong> (rounds to $424.99 with step 1 + .99)
          </li>
        </ul>

        <h3>Example 2: 18K Heavy Bracelet (18.5 grams, Percentage Making + Tax)</h3>
        <ul>
          <li>
            <strong>Fine Gold Content:</strong> 18.5 g &times; 0.750 = 13.875 g
          </li>
          <li>
            <strong>Raw Metal Cost:</strong> 13.875 g &times; $85.20 = $1,182.15
          </li>
          <li>
            <strong>Wastage (5%):</strong> $1,182.15 &times; 0.05 = $59.11
          </li>
          <li>
            <strong>Making Charge (15% of metal):</strong> $1,182.15 &times;
            0.15 = $177.32
          </li>
          <li>
            <strong>Production Subtotal:</strong> $1,418.58
          </li>
          <li>
            <strong>Retail Markup (35%):</strong> $1,418.58 &times; 1.35 =
            $1,915.08
          </li>
          <li>
            <strong>Tax-Inclusive Example (3% GST):</strong> $1,915.08 &times;
            1.03 = <strong>$1,972.53</strong>
          </li>
        </ul>

        <h3>Example 3: 22K Traditional Chain (32.0 grams, Per-Gram Making)</h3>
        <ul>
          <li>
            <strong>Fine Gold Content:</strong> 32.0 g &times; 0.916 = 29.312 g
          </li>
          <li>
            <strong>Raw Metal Cost:</strong> 29.312 g &times; $85.20 = $2,497.38
          </li>
          <li>
            <strong>Wastage (2.5%):</strong> $2,497.38 &times; 0.025 = $62.43
          </li>
          <li>
            <strong>Making Charge ($10/g):</strong> 32.0 g &times; $10.00 =
            $320.00
          </li>
          <li>
            <strong>Production Subtotal:</strong> $2,879.81
          </li>
          <li>
            <strong>Competitive Retail Markup (18%):</strong> $2,879.81 &times;
            1.18 = <strong>$3,398.18</strong>
          </li>
        </ul>

        <figure style={{ margin: "28px 0" }}>
          <div className="shot-img" style={{ maxWidth: "100%" }}>
            <Image
              src="/images/shot-formulas.png"
              alt="MetalRate Sync formula editor implementing purity, wastage, making charges, markup, tax, rounding, and stop-loss"
              width={1913}
              height={911}
              sizes="(max-width: 820px) 100vw, 712px"
              priority
            />
          </div>
          <figcaption style={{ marginTop: "10px", fontSize: "13px", color: "var(--muted)" }}>
            Every stage of the commercial equation maps directly into a
            reusable formula inside MetalRate Sync.
          </figcaption>
        </figure>

        <h2>Stage 6: Margin Guardrails (Stop-Loss &amp; Minimum Change Thresholds)</h2>
        <p>
          Even a mathematically sound formula needs runtime protection before
          writing prices to Shopify. Two guardrails keep live catalogs stable
          during volatile commodity weeks:
        </p>
        <ul>
          <li>
            <strong>Stop-loss per-gram rate floor:</strong> Define the lowest
            spot price per gram at which a formula is allowed to reprice
            variants. If spot dips below that floor, affected items stay at
            their current Shopify prices and appear as stop-loss holds in
            Preview &amp; History so you never sell below acquisition cost.
          </li>
          <li>
            <strong>Minimum change threshold ($):</strong> Ignore micro-fluctuations
            (such as a $0.15 price shift on a $950 bracelet) by skipping variant
            writes whenever the absolute delta falls below your threshold.
          </li>
        </ul>

        <h2>Frequently Asked Questions</h2>
        <h3>Why is gold priced by troy ounce instead of standard avoirdupois ounce?</h3>
        <p>
          The international bullion trade strictly uses troy ounces (31.1035
          grams) rather than avoirdupois ounces (28.3495 grams). Pricing jewelry
          with standard ounces introduces an immediate 8.8% to 9.7% pricing
          error on pure metal costs.
        </p>
        <h3>How much wastage should a jeweler charge on custom casting?</h3>
        <p>
          Typical casting and bench wastage ranges between 2.0% and 6.0%.
          Complex micro-pave stone settings or filigree work generate higher
          filing loss (5% to 8%), whereas machine-stamped plain bands average
          1.5% to 2.5%.
        </p>
        <h3>Can I automate this exact formula in my Shopify store?</h3>
        <p>
          Yes. MetalRate Sync allows merchants to define weight, karat purity,
          making charges, wastage, markup, tax, and rounding across product
          variants, automatically updating retail prices when rates refresh.
        </p>

        <h2>Automate This Formula Across Your Shopify Catalog</h2>
        <p>
          Once your math is verified above, avoid re-running spreadsheets every
          week. Follow our guide to{" "}
          <Link href="/blog/update-gold-prices-on-shopify-automatically">
            updating gold prices on Shopify automatically
          </Link>
          , inspect weight-unit workflows in{" "}
          <Link href="/blog/price-jewelry-by-weight-shopify">
            pricing jewelry by weight
          </Link>
          , compare Shopify apps in our{" "}
          <Link href="/vs/shopify-precious-metals-apps">
            2026 app benchmark
          </Link>
          , or read the full <Link href="/docs">MetalRate Sync documentation</Link>
          .
        </p>

        <BlogCta />

        <p style={{ marginTop: "32px" }}>
          <Link href="/guides">&larr; Back to all guides</Link>
        </p>
      </main>
      <BlogFooter />
    </>
  );
}
