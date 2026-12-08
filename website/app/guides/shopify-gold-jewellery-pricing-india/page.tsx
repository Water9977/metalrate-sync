import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BlogCta, BlogFooter, BlogNav } from "../../blog/blog-shell";

export const metadata: Metadata = {
  title: {
    absolute: "Shopify Gold Jewellery Pricing India: 916 & GST | MetalRate",
  },
  description:
    "Automate 22K 916 gold and 925 silver pricing on Shopify in INR. Configure making charges, wastage, 3% GST, tola units, and IBJA/MCX desk rates cleanly.",
  alternates: { canonical: "/guides/shopify-gold-jewellery-pricing-india" },
  openGraph: {
    type: "article",
    title: "Shopify Gold Jewellery Pricing India: 916 & GST | MetalRate",
    description:
      "Automate 22K 916 gold and 925 silver pricing on Shopify in INR. Configure making charges, wastage, 3% GST, tola units, and IBJA/MCX desk rates cleanly.",
    url: "https://metalratesync.com/guides/shopify-gold-jewellery-pricing-india",
    images: [
      {
        url: "/images/hero-feature.png",
        width: 1600,
        height: 900,
        alt: "Shopify Gold Jewellery Pricing Guide for India 916 and GST",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopify Gold Jewellery Pricing India: 916 & GST | MetalRate",
    description:
      "Automate 22K 916 gold and 925 silver pricing on Shopify in INR. Configure making charges, wastage, 3% GST, tola units, and IBJA/MCX desk rates cleanly.",
    images: ["/images/hero-feature.png"],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Shopify Gold Jewellery Pricing in India: 22K 916 Hallmark, 3% GST & INR Rate Sync",
  description:
    "Operational manual for Indian jewellery brands on Shopify covering 22K 916 purity, 10g and tola conversions, wastage, making charges, 3% GST, and INR vs. IBJA/MCX desk rates.",
  image: "https://metalratesync.com/images/hero-feature.png",
  datePublished: "2026-12-08",
  dateModified: "2026-12-08",
  mainEntityOfPage:
    "https://metalratesync.com/guides/shopify-gold-jewellery-pricing-india",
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
      name: "India Gold Jewellery Pricing",
      item: "https://metalratesync.com/guides/shopify-gold-jewellery-pricing-india",
    },
  ],
};

export default function IndiaJewelleryPricingGuidePage() {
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
      <BlogNav />
      <main className="legal">
        <h1>
          Shopify Gold Jewellery Pricing in India: 22K 916, Wastage, Making
          Charges &amp; 3% GST
        </h1>
        <p className="legal-date">
          Published December 8, 2026 &bull; Operational Guide by Water
          Developments
        </p>

        <p>
          Indian gold and silver jewellery retail works differently from US or
          European 14K e-commerce catalogs. Shoppers in Chennai, Bengaluru,
          Mumbai, Hyderabad, Ahmedabad, Rajkot, Kochi, and Delhi expect prices
          tied directly to daily 22K 916 hallmark, 24K, 18K, and 925 silver
          rates quoted in rupees per gram or per 10 grams—with transparent
          making charges, wastage percentages, and 3% GST stacked in the exact
          commercial order.
        </p>

        <p>
          Static Shopify variant prices fail quickly in this market. When spot
          gold or the USD/INR exchange rate moves sharply overnight, stores
          either leave thousands of rings and bangles underpriced against local
          Sarafa rates or stall conversions waiting for staff to upload manual
          spreadsheets. This guide covers every formula layer needed to run a
          dependable INR precious-metals catalog on Shopify.
        </p>

        <figure className="inline-shot">
          <Image
            src="/images/shot-formulas.png"
            alt="MetalRate Sync pricing formula builder showing purity presets, wastage percentage, making charges, markup, tax percentage, rounding, and stop-loss fields"
            width={1913}
            height={911}
            sizes="(max-width: 820px) 100vw, 720px"
            priority
          />
          <figcaption>
            Formula builder showing purity presets (including 22K 0.916 and
            Sterling 925), wastage %, making charges, markup, tax %, and
            per-gram stop-loss floor.
          </figcaption>
        </figure>

        <h2>1. BIS Hallmark Purity Standards vs. Formula Factors</h2>
        <p>
          In India, BIS 916 hallmark rules anchor retail trust around exact
          millesimal fineness stamps rather than rough rounded decimals. Using
          loose numbers like <code>0.90</code> for 22K or <code>0.70</code> for
          18K throws off every rupee quote across heavier bridal necklaces and
          chains. Match each hallmark category to its standard factor:
        </p>

        <div
          className="docs-table-wrap table-scroll"
          role="region"
          tabIndex={0}
          aria-label="Indian hallmark jewellery purities and Shopify pricing factors"
        >
          <table className="docs-table">
            <thead>
              <tr>
                <th>Hallmark / Stamp</th>
                <th>Millesimal Fineness</th>
                <th>Purity Factor</th>
                <th>Common Indian Jewellery Catalog Use</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>24K Fine / Coin</strong></td>
                <td>999 / 999.9</td>
                <td><code>0.999</code> / <code>1.000</code></td>
                <td>Gold coins, temple bars, auspicious gift bars, high-purity vedhani rings</td>
              </tr>
              <tr>
                <td><strong>22K 916 Hallmark</strong></td>
                <td>916</td>
                <td><code>0.916</code></td>
                <td>South Asian bridal necklaces, harams, bangles, chains, mangalsutras</td>
              </tr>
              <tr>
                <td><strong>18K 750 Hallmark</strong></td>
                <td>750</td>
                <td><code>0.750</code></td>
                <td>Diamond-studded rings, modern everyday D2C wear, solitaire settings</td>
              </tr>
              <tr>
                <td><strong>14K 585 Hallmark</strong></td>
                <td>585</td>
                <td><code>0.585</code></td>
                <td>Lightweight D2C minimalist collections and export-oriented catalogs</td>
              </tr>
              <tr>
                <td><strong>925 Sterling Silver</strong></td>
                <td>925</td>
                <td><code>0.925</code></td>
                <td>Silver anklets (payal), chains, pooja silverware, contemporary rings</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          MetalRate Sync ships all seven built-in presets natively inside the
          formula editor: Bullion <code>.9999</code> (1.0), 24K (0.999), 22K
          (0.916), 18K (0.750), 14K (0.585), 10K (0.417), and Sterling 925
          (0.925). See our full{" "}
          <Link href="/blog/karat-gold-pricing-shopify">
            karat gold pricing reference
          </Link>{" "}
          if you manage multiple purities under one Shopify product template.
        </p>

        <h2>2. Handling 10-Gram Quotes, Grams, Tola &amp; Vori Weights</h2>
        <p>
          Indian city associations report daily gold rates per{" "}
          <strong>10 grams</strong>, while workshop benches weigh pieces in{" "}
          <strong>grams</strong>, traditional North Indian traders sometimes use{" "}
          <strong>tola</strong> (<code>11.6638 g</code>), and East
          Indian/Bangladeshi workshops quote <strong>vori</strong> (
          <code>11.6638 g</code>). Every pricing engine needs one canonical
          gram rate so mix-ups never reach checkout.
        </p>
        <p>
          If your wholesale ledger or city association quotes 24K gold per 10
          grams (for example, <code>₹80,500 / 10g</code>), divide by 10 to get
          your per-gram base (<code>₹8,050 / g</code>). Inside MetalRate Sync,
          variant weights can be entered directly in grams, troy ounces,
          pennyweight, tola, or vori (including CSV columns{" "}
          <code>weight_grams</code>, <code>weight_tola</code>, and{" "}
          <code>weight_vori</code>), and the app normalizes them cleanly to
          grams before running formulas. Check our{" "}
          <Link href="/docs#weight-units">weight unit documentation</Link> for
          exact conversion factors.
        </p>

        <h2>3. The Exact Indian Order of Operations (Wastage, Making &amp; 3% GST)</h2>
        <p>
          Indian jewellers calculate finished retail price in five sequential
          stages. Reordering making charges and GST—or folding 3% GST into your
          markup before accounting for making charges—breaks reconciliation with
          POS billing and GST returns:
        </p>
        <ol>
          <li>
            <strong>Metal Value:</strong>{" "}
            <code>Net Metal Weight (g) &times; Purity Factor &times; Base Rate per Gram</code>
          </li>
          <li>
            <strong>Wastage Allowance (Tunch / Melting Loss %):</strong> Percentage
            of the raw metal value added to recover polishing dust and casting
            loss.
          </li>
          <li>
            <strong>Making Charges:</strong> Configured per formula as{" "}
            <code>₹ per gram</code> of weight (common on 22K chains and bangles),{" "}
            <code>% of metal value</code>, or a <code>flat ₹ fee</code> per
            SKU.
          </li>
          <li>
            <strong>Retail Margin / Overhead Markup:</strong> Percentage or flat
            margin applied over <code>(Metal Value + Wastage + Making)</code>.
          </li>
          <li>
            <strong>GST (3% Tax %):</strong> In India, finished gold and silver
            jewellery sold as a single retail supply attracts{" "}
            <strong>3% GST</strong> (1.5% CGST + 1.5% SGST, or 3% IGST) on the
            taxable value of the metal plus making charges. Note that 5% GST
            applies separately to standalone job-work / karigar billing rather
            than composite retail jewellery sales.
          </li>
        </ol>

        <h3>Worked INR Example: 22K (916) Hallmark Necklace (24.5 g)</h3>
        <p>
          Assume a 24K base rate of <strong>₹8,000.00 per gram</strong> (
          <code>₹80,000 / 10g</code>), meaning raw 22K 916 metal costs{" "}
          <code>₹8,000 &times; 0.916 = ₹7,328.00 / gram</code>:
        </p>
        <ul>
          <li>
            <strong>Metal Value (24.5 g):</strong>{" "}
            <code>24.5 g &times; ₹7,328.00 = ₹1,79,536.00</code>
          </li>
          <li>
            <strong>Wastage (3.5%):</strong>{" "}
            <code>₹1,79,536.00 &times; 0.035 = ₹6,283.76</code>
          </li>
          <li>
            <strong>Making Charges (₹650 / gram):</strong>{" "}
            <code>24.5 g &times; ₹650 = ₹15,925.00</code>
          </li>
          <li>
            <strong>Taxable Subtotal (with 0% separate extra markup):</strong>{" "}
            <code>₹1,79,536.00 + ₹6,283.76 + ₹15,925.00 = ₹2,01,744.76</code>
          </li>
          <li>
            <strong>3% India GST:</strong>{" "}
            <code>₹2,01,744.76 &times; 0.03 = ₹6,052.34</code>
          </li>
          <li>
            <strong>Calculated Retail Price:</strong>{" "}
            <code>₹2,07,797.10</code> (optionally rounded to the nearest{" "}
            <code>₹10</code> or <code>₹50</code> step inside your formula, giving{" "}
            <strong>₹2,07,800.00</strong>).
          </li>
        </ul>

        <p>
          Want to model your own INR necklace, ring, or pooja silverware numbers
          right now? Switch the currency selector to <strong>INR (₹)</strong> in
          our interactive{" "}
          <Link href="/calculator">gold &amp; silver price calculator</Link> and
          type <code>3</code> into Tax / GST (%).
        </p>

        <h2>4. Live Global INR Spot vs. IBJA, MCX &amp; City Bullion Desk Rates</h2>
        <p>
          Many Indian jewellery merchants notice a gap between global commodity
          spot converted to rupees (<code>USD/ozt &times; USD/INR</code>) and the
          daily board rates published by <strong>IBJA</strong> (India Bullion
          and Jewellers Association), <strong>MCX</strong> futures, or regional
          city associations in Chennai, Mumbai, Bengaluru, Hyderabad, Ahmedabad,
          and Kolkata. That spread comes from customs import duties, local
          clearing premiums, and domestic bank USD/INR spreads.
        </p>
        <p>
          Knowing this difference upfront saves billing headaches. MetalRate
          Sync supports two straightforward pricing source workflows in
          Settings without locking you into one rigid feed:
        </p>

        <div
          className="docs-table-wrap table-scroll"
          role="region"
          tabIndex={0}
          aria-label="Comparison of INR rate sources for Indian Shopify stores"
        >
          <table className="docs-table">
            <thead>
              <tr>
                <th>Rate Mode in MetalRate Sync</th>
                <th>How Rates Are Supplied</th>
                <th>Best Fit Store Profile</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Live Market Rates (INR base)</strong></td>
                <td>App fetches spot rates automatically converted into your store&rsquo;s <code>INR</code> base currency via MetalPriceAPI (2&times;/day Starter, up to 5&times;/day Pro auto-sync).</td>
                <td>D2C jewellery brands &amp; bullion sellers wanting automated global spot + FX tracking with zero manual entry.</td>
              </tr>
              <tr>
                <td><strong>Manual Entry Mode (Per-Gram INR)</strong></td>
                <td>Merchant types today&rsquo;s morning per-gram IBJA, MCX, or local association rate directly in INR once, previews all variant diffs, and applies in one click.</td>
                <td>Traditional city jewellers pegging catalog prices strictly to published IBJA or Zaveri / Chennai / Rajkot morning desk boards.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          Important honesty note: MetalRate Sync does not scrape IBJA or MCX
          pages automatically. If you sell strictly off IBJA morning/evening
          sheets or local Sarafa desk rates, Manual entry mode takes under 30
          seconds to update your whole Shopify catalog at once, complete with
          line-by-line{" "}
          <Link href="/features/gold-price-drop-protection">
            dry-run previews and stop-loss protection
          </Link>
          .
        </p>

        <h2>5. Onboarding Un-SKU&apos;d Jewellery Catalogs &amp; Storefront Ticker</h2>
        <p>
          Two practical realities trip up Indian jewellery teams migrating from
          showroom POS exports or Excel price sheets onto Shopify:
        </p>
        <ul>
          <li>
            <strong>Missing SKUs across ring sizes and weight bands:</strong>{" "}
            Traditional inventory sheets often identify items by design name and
            tag weight rather than unique SKUs. MetalRate Sync exports every
            Shopify variant with its permanent <code>variant_id</code> and
            matches uploaded CSV rows on <code>variant_id</code> first (with SKU
            fallback), so stores without SKUs can map hundreds or thousands of
            pieces in one spreadsheet pass. For catalogs above 2,000 variants,
            the importer automatically uses Shopify&rsquo;s Bulk Operations API.
          </li>
          <li>
            <strong>Theme compatibility on older stores:</strong> Many long-running
            jewellery stores run pre-OS 2.0 themes or customized Liquid layouts.
            MetalRate Sync ships both an Online Store 2.0 section block and a
            vintage App Embed block in its <strong>Metal Rate Ticker</strong>{" "}
            extension (~11.7 KB assets), displaying live <code>/ ozt</code> rates
            in your store currency via Shopify App Proxy with no code edits.
          </li>
          <li>
            <strong>Silver catalogs alongside gold:</strong> If silver rings,
            idols, or utensils account for half your revenue, pair 916 gold
            formulas with dedicated rules in our{" "}
            <Link href="/features/silver-price-sync">
              Shopify silver price sync guide
            </Link>
            .
          </li>
        </ul>

        <h2>6. Choosing Between MetalRate Sync and India-Based Alternatives</h2>
        <p>
          Shopify merchants in India commonly compare{" "}
          <Link href="/vs/gpe-alternative">GPE: Live Gold Price Editor</Link>{" "}
          (Chennai-based, offering POS sync and diamond slabs), JewelSync, and
          MetalRate Sync. If you need diamond clarity/color price slabs or native
          Shopify POS formula syncing, GPE or GoldPricer fit that requirement.
          If your priority is <strong>mandatory Preview Before Commit</strong>{" "}
          diffs (never pushing blind price overwrites), clean{" "}
          <code>variant_id</code> CSV imports without SKU rework, per-variant
          History audit logs, and transparent $30/$50 pricing with a 14-day
          free trial, MetalRate Sync is engineered for that exact workflow. Check
          the{" "}
          <Link href="/vs/shopify-precious-metals-apps">
            full 2026 Shopify precious metals app benchmark
          </Link>{" "}
          to compare every app side by side.
        </p>

        <h2>Common Questions for Indian Jewellery Stores</h2>
        <h3>Can I charge 3% GST automatically through MetalRate Sync?</h3>
        <p>
          Yes. Enter <code>3</code> in the <code>Tax %</code> field of any
          formula inside the app. MetalRate Sync applies tax after metal value,
          wastage, making charges, and markup, so your Shopify variant price
          aligns cleanly with your GST-inclusive display rule or tax setup.
        </p>
        <h3>Can I use MetalRate Sync if I follow IBJA or local Sarafa rates instead of USD spot?</h3>
        <p>
          Yes. Switch Rate source to <strong>Manual entry</strong> in Settings
          and type your 24K per-gram INR rate for Gold or Silver. Manual rates
          stay tagged to your selected base currency so currency settings never
          relabel them silently, and every sync still requires preview approval.
        </p>
        <h3>Does the storefront ticker display Indian rupees?</h3>
        <p>
          When your store&rsquo;s base currency in Settings is <code>INR</code>,
          the Metal Rate Ticker formats live <code>/ ozt</code> spot rates in INR
          via Shopify App Proxy, with customizable colors and marquee or static
          card modes inside the Theme Editor.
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
