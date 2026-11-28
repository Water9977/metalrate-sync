import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BlogCta, BlogFooter, BlogNav } from "../blog-shell";
import { POSTS } from "../posts";

const post = POSTS[1];

export const metadata: Metadata = {
  title: {
    absolute: post.seoTitle,
  },
  description: post.description,
  alternates: { canonical: `/blog/${post.slug}` },
  openGraph: {
    type: "article",
    title: post.seoTitle,
    description: post.description,
    url: `https://metalratesync.com/blog/${post.slug}`,
    images: [
      {
        url: "/images/hero-feature.png",
        width: 1600,
        height: 900,
        alt: post.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: post.seoTitle,
    description: post.description,
    images: ["/images/hero-feature.png"],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: post.title,
  description: post.description,
  image: "https://metalratesync.com/images/hero-feature.png",
  datePublished: post.date,
  dateModified: post.dateModified,
  mainEntityOfPage: `https://metalratesync.com/blog/${post.slug}`,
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
      name: "Blog",
      item: "https://metalratesync.com/blog",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: post.title,
      item: `https://metalratesync.com/blog/${post.slug}`,
    },
  ],
};

export default function Post() {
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
        <h1>{post.title}</h1>
        <p className="legal-date">
          Published {post.date} &middot; Updated {post.dateModified} &middot; By
          Water Developments
        </p>

        <p>
          Pricing jewelry by weight means tying every variant&apos;s retail
          price directly to its fine metal mass plus fabrication costs. Whether
          you sell an 18K gold ring, a 925 sterling silver curb chain, or a
          Pt950 platinum wedding band, the core calculation follows the same
          sequence: convert spot quotes into your workshop weight unit, adjust
          for alloy purity, add labor and wastage, apply markup and tax, and
          round cleanly.
        </p>

        <p>
          Most pricing mistakes on Shopify do not happen because merchants
          misunderstand retail markup. They happen at the unit-conversion and
          variant-weight steps—mixing troy ounces with kitchen ounces, applying
          24K rates to 18K alloys, or letting different chain lengths share one
          average weight. Here is the exact method to get every variant right.
        </p>

        <h2>Step 1: Convert Troy Ounce Spot Quotes to Your Weight Unit</h2>
        <p>
          International metal desks (LBMA and COMEX) quote Gold, Silver,
          Platinum, and Palladium per <strong>troy ounce (oz t)</strong>. One
          troy ounce equals <strong>31.1034768 grams</strong> (commonly
          rounded to <code>31.1035 g</code>), never the <code>28.3495 g</code>{" "}
          avoirdupois ounce used on postal and kitchen scales. Using 28.35 g
          overstates your per-gram metal cost by roughly 9.7%—or, when
          converting backwards from grams to ounces, underprices heavy pieces
          by nearly 8.8%.
        </p>
        <p>
          For example, if spot gold trades at an illustrative{" "}
          <strong>$3,110.35 per troy ounce</strong>, fine 24K gold costs
          exactly <strong>$100.00 per gram</strong> (
          <code>$3,110.35 / 31.1035</code>). From that gram rate, convert
          cleanly into whichever workshop unit your bench team uses:
        </p>

        <div
          className="docs-table-wrap table-scroll"
          role="region"
          tabIndex={0}
          aria-label="Precious metal weight unit conversion factors to grams"
        >
          <table className="docs-table">
            <thead>
              <tr>
                <th>Weight Unit</th>
                <th>Exact Gram Equivalent</th>
                <th>CSV Column Header (MetalRate Sync)</th>
                <th>Common Regional / Trade Use</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Gram (g)</strong>
                </td>
                <td>1.0000 g</td>
                <td>
                  <code>weight_grams</code> / <code>weight_g</code>
                </td>
                <td>Global fine jewelry &amp; European hallmarks</td>
              </tr>
              <tr>
                <td>
                  <strong>Troy Ounce (oz t)</strong>
                </td>
                <td>31.1035 g</td>
                <td>
                  <code>weight_troy_oz</code> / <code>weight_oz_t</code>
                </td>
                <td>Bullion bars, sovereign coins, US/UK spot quotes</td>
              </tr>
              <tr>
                <td>
                  <strong>Pennyweight (dwt)</strong>
                </td>
                <td>1.5552 g (1/20 oz t)</td>
                <td>
                  <code>weight_dwt</code> / <code>weight_pennyweight</code>
                </td>
                <td>North American bench jewelers &amp; casting houses</td>
              </tr>
              <tr>
                <td>
                  <strong>Tola</strong>
                </td>
                <td>11.6638 g</td>
                <td>
                  <code>weight_tola</code>
                </td>
                <td>South Asian &amp; Middle Eastern 22K/24K bullion &amp; bridal</td>
              </tr>
              <tr>
                <td>
                  <strong>Vori (Bhori)</strong>
                </td>
                <td>11.6638 g</td>
                <td>
                  <code>weight_vori</code>
                </td>
                <td>Bangladesh &amp; Bengali gold trade catalogs</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          In MetalRate Sync, you can enter weights on the product page or in CSV
          templates in grams, troy ounces, dwt, tola, or vori—the app converts
          them canonically to grams on save. Note that our{" "}
          <Link href="/calculator">standalone web calculator</Link> currently
          includes Grams, Troy Ounces, Tola, and Pennyweight; Vori conversion is
          built directly into the Shopify app.
        </p>

        <h2>Step 2: Adjust for Alloy Purity Across Gold, Silver &amp; Platinum</h2>
        <p>
          Spot prices apply to pure <code>999</code> / <code>999.9</code> metal.
          Jewelry alloys mix pure gold or silver with copper, silver, zinc, or
          palladium for hardness and color. Multiply the 24K gram rate by the
          exact purity factor before adding any labor charges:
        </p>

        <div
          className="docs-table-wrap table-scroll"
          role="region"
          tabIndex={0}
          aria-label="Alloy purity fractions table"
        >
          <table className="docs-table">
            <thead>
              <tr>
                <th>Metal &amp; Alloy</th>
                <th>Purity Fraction</th>
                <th>At $100/g Spot (Illustrative)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Bullion .9999</td>
                <td>1.000</td>
                <td>$100.00 / g</td>
              </tr>
              <tr>
                <td>24K gold (fine)</td>
                <td>0.999</td>
                <td>$99.90 / g</td>
              </tr>
              <tr>
                <td>22K gold (916)</td>
                <td>0.916</td>
                <td>$91.60 / g</td>
              </tr>
              <tr>
                <td>18K gold (750)</td>
                <td>0.750</td>
                <td>$75.00 / g</td>
              </tr>
              <tr>
                <td>14K gold (585)</td>
                <td>0.585</td>
                <td>$58.50 / g</td>
              </tr>
              <tr>
                <td>10K gold (417)</td>
                <td>0.417</td>
                <td>$41.70 / g</td>
              </tr>
              <tr>
                <td>Sterling silver (925)</td>
                <td>0.925</td>
                <td>92.5% of silver spot / g</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          Applying the 24K rate to an 18K piece inflates metal cost by 33.3%.
          Conversely, applying an 18K rate to a 22K bridal bangle underprices
          the gold content by 18.1%. For deeper karat-by-karat guidance and FTC
          labeling rules, read our{" "}
          <Link href="/blog/karat-gold-pricing-shopify">
            karat gold pricing breakdown for 10K through 24K
          </Link>
          .
        </p>

        <h2>Step 3: Layer Making Charges, Wastage, Markup, Tax, and Rounding</h2>
        <p>
          Once you know the raw metal value, add four operational layers in
          consistent order:
        </p>
        <ul>
          <li>
            <strong>Wastage (% of metal value):</strong> Recovers metal lost
            during spruing, filing, and polishing—typically 1.5% to 2.5% on
            machine chains and 3% to 7% on intricate hand castings.
          </li>
          <li>
            <strong>Making charge (flat, $/gram, or % of metal):</strong>{" "}
            Covers bench labor, CAD, and setting. Flat or $/g fees stabilize
            margins when spot rallies; percentage making charges scale labor
            with metal value. See worked scenarios in{" "}
            <Link href="/blog/jewelry-making-charges-wastage-shopify">
              how to calculate making charges and wastage
            </Link>
            .
          </li>
          <li>
            <strong>Retail markup (% of subtotal or flat $):</strong> Covers
            marketing, payment fees, packaging, insurance, and net profit on top
            of total production cost.
          </li>
          <li>
            <strong>Tax &amp; rounding:</strong> Add tax percentage if your
            store prices tax-inclusively (such as GST/VAT regions), then round to
            a clean price step (<code>1</code>, <code>5</code>, <code>10</code>,{" "}
            <code>25</code>, <code>50</code>, or <code>100</code>) with optional{" "}
            <code>.99</code> endings.
          </li>
        </ul>

        <figure style={{ margin: "28px 0" }}>
          <div className="shot-img" style={{ maxWidth: "100%" }}>
            <Image
              src="/images/shot-formulas.png"
              alt="MetalRate Sync pricing formula builder showing purity, making charge, wastage, markup, tax, and rounding fields"
              width={1913}
              height={911}
              sizes="(max-width: 820px) 100vw, 712px"
              priority
            />
          </div>
          <figcaption style={{ marginTop: "10px", fontSize: "13px", color: "var(--muted)" }}>
            Each MetalRate Sync formula stores purity, wastage, making charges,
            markup, tax, rounding, and stop-loss in one reusable template.
          </figcaption>
        </figure>

        <h2>Worked Examples Across Three Jewelry Types</h2>
        <p>
          Using illustrative rates of <strong>$100.00/g</strong> for 24K gold
          and <strong>$1.20/g</strong> for fine silver, compare how weight,
          purity, and charge structure behave across three real Shopify items:
        </p>

        <div
          className="docs-table-wrap table-scroll"
          role="region"
          tabIndex={0}
          aria-label="Worked weight-based pricing examples across gold, silver, and tola jewelry"
        >
          <table className="docs-table">
            <thead>
              <tr>
                <th>Calculation Step</th>
                <th>5 g 18K Gold Pendant</th>
                <th>2 Tola (23.33 g) 22K Bangle</th>
                <th>45 g Sterling 925 Chain</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Gram Weight &times; Purity</td>
                <td>5.0 g &times; 0.750 = 3.75 g fine</td>
                <td>23.3276 g &times; 0.916 = 21.37 g fine</td>
                <td>45.0 g &times; 0.925 = 41.625 g fine</td>
              </tr>
              <tr>
                <td>Raw Metal Value</td>
                <td>3.75 g &times; $100 = $375.00</td>
                <td>21.368 g &times; $100 = $2,136.81</td>
                <td>41.625 g &times; $1.20 = $49.95</td>
              </tr>
              <tr>
                <td>Wastage Allowance</td>
                <td>3% of metal = $11.25</td>
                <td>4% of metal = $85.47</td>
                <td>3% of metal = $1.50</td>
              </tr>
              <tr>
                <td>Making Charge</td>
                <td>12% of metal = $45.00</td>
                <td>$12.00 / g = $279.93</td>
                <td>$65.00 flat labor</td>
              </tr>
              <tr>
                <td>Production Subtotal</td>
                <td>$431.25</td>
                <td>$2,502.21</td>
                <td>$116.45</td>
              </tr>
              <tr>
                <td>Retail Markup</td>
                <td>10% = $43.13</td>
                <td>15% = $375.33</td>
                <td>50% = $58.23</td>
              </tr>
              <tr>
                <td>Pre-Tax Retail Price</td>
                <td>
                  <strong>$474.38</strong>
                </td>
                <td>
                  <strong>$2,877.54</strong>
                </td>
                <td>
                  <strong>$174.68</strong>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          Notice the Sterling 925 chain: metal accounts for less than 30% of
          total retail price while flat craftsmanship drives the rest. If you
          instead priced silver using a pure percentage-of-metal making charge,
          a sudden drop in silver spot would underfund your bench labor. Pairing
          flat or per-gram making charges with silver protects workshop pay
          regardless of commodity swings.
        </p>

        <h2>Handling Multi-Weight Shopify Variants Without Breaking SKUs</h2>
        <p>
          A single Shopify product page often carries six to twelve variants:
          16-inch, 18-inch, 20-inch, and 24-inch rope chains, or rings in sizes
          5 through 11. Each variant carries a distinct finished metal weight.
          Never average those weights across the parent product—a 24-inch chain
          can weigh 50% more than a 16-inch chain, meaning an averaged price
          either loses money on long lengths or overcharges buyers on short
          ones.
        </p>
        <p>
          Assign weights at the <strong>variant level</strong>, not just the
          product level. In MetalRate Sync, exporting via{" "}
          <strong>Products &rarr; Bulk import</strong> gives every variant its
          own row identified by Shopify&apos;s permanent <code>variant_id</code>
          , so even un-SKU&apos;d custom ring sizes can carry exact gram or
          pennyweight values and share a single formula like{" "}
          <code>14K Rope Chains</code>.
        </p>

        <figure style={{ margin: "28px 0" }}>
          <div className="shot-img" style={{ maxWidth: "100%" }}>
            <Image
              src="/images/shot-import.png"
              alt="Bulk CSV import template allowing variant-level weight assignment without requiring SKUs"
              width={1912}
              height={910}
              sizes="(max-width: 820px) 100vw, 712px"
            />
          </div>
          <figcaption style={{ marginTop: "10px", fontSize: "13px", color: "var(--muted)" }}>
            Bulk CSV import maps each variant row directly by variant_id, letting
            different chain lengths carry exact weights under one shared formula.
          </figcaption>
        </figure>

        <h2>Stopping Price Noise With Thresholds and Rounding</h2>
        <p>
          When spot gold shifts by $0.25/oz, updating a $1,200 necklace from
          $1,204.11 to $1,204.14 adds noise to storefront analytics and order
          records without helping margins. Configure two guardrails inside each
          formula:
        </p>
        <ul>
          <li>
            <strong>Minimum price change ($):</strong> Skip pushing updates
            when the difference between old and new price is smaller than your
            noise floor (e.g., $1.00 or $5.00).
          </li>
          <li>
            <strong>Step rounding &amp; .99 endings:</strong> Snap prices to
            clean increments like nearest $5 or $10 (with optional{" "}
            <code>.99</code> pricing) so your catalog reads like a curated
            storefront rather than a raw spreadsheet dump.
          </li>
        </ul>

        <h2>Common Weight-Pricing Mistakes to Audit Today</h2>
        <p>
          Before running your first automated sync across a live catalog, scan
          your spreadsheet or product pages for four frequent errors that break
          weight-based jewelry pricing:
        </p>
        <ol>
          <li>
            <strong>Counting stone weight inside metal weight:</strong> A ring
            listed as &ldquo;5.4 g total weight&rdquo; on a shipping scale may
            contain 4.6 g of 14K gold and 0.8 g (4 carats) of gemstones. Enter
            only the <strong>net precious metal weight</strong> in your pricing
            formula, and recover stone cost separately in your flat making
            charge or markup.
          </li>
          <li>
            <strong>Mixing regional tola or vori definitions:</strong>{" "}
            Standardized bullion trade tola and vori both equal{" "}
            <code>11.6638038 grams</code> (exactly 3/8 of a troy ounce). Some
            local retail markets round loosely to 11.66 g or 11.7 g; verify
            which standard your supplier invoices against so purchase and
            retail math align.
          </li>
          <li>
            <strong>Forgetting hollow vs. solid chain multipliers:</strong> A
            hollow 20-inch rope chain weighs far less than a solid 20-inch rope
            chain of identical millimeter width. Always weigh finished batch
            samples on a calibrated 0.01 g jeweler&apos;s scale before locking
            variant weights in CSV.
          </li>
          <li>
            <strong>Omitting compare-at-price cleanup:</strong> If your store
            previously ran manual markdowns using Shopify&apos;s{" "}
            <em>Compare-at price</em> field, updating only the selling price
            while spot rallies can accidentally display a selling price higher
            than the compare-at price. Clear stale compare-at values on dynamic
            weight-priced collections.
          </li>
        </ol>

        <h2>Putting Weight-Based Pricing on Autopilot</h2>
        <p>
          Once weights and formulas live in your store, keeping hundreds of
          variants accurate requires zero spreadsheet exports. Follow our{" "}
          <Link href="/blog/update-gold-prices-on-shopify-automatically">
            automated gold price sync guide
          </Link>{" "}
          to review preview diffs and scheduled syncs, explore the{" "}
          <Link href="/guides/jewelry-pricing-formula">
            complete commercial jewelry pricing manual
          </Link>{" "}
          with an embedded calculator, or inspect full app specifications in the{" "}
          <Link href="/docs">MetalRate Sync documentation</Link>.
        </p>

        <BlogCta />

        <p style={{ marginTop: "32px" }}>
          <Link href="/blog">&larr; All posts</Link>
        </p>
      </main>
      <BlogFooter />
    </>
  );
}
