import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BlogCta, BlogFooter, BlogNav } from "../blog-shell";
import { POSTS } from "../posts";

const post = POSTS[2];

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

export default function JewelryMakingChargesPage() {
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
          In finished fine jewelry, raw bullion spot rates cover only the
          underlying metal content. Turning refined grain or wire into a
          wearable 14K Cuban link, a 22K bridal necklace, or a pave engagement
          mounting requires bench labor, CAD design, stone setting, and
          unrecoverable metal loss during casting, spruing, and polishing.
        </p>

        <p>
          If your Shopify store prices jewelry solely on{" "}
          <code>weight &times; purity &times; spot</code> plus a thin markup,
          intricate pieces quietly lose money every time bench costs or spot
          rates move. Accurate e-commerce jewelry pricing separates two distinct
          production layers: <strong>making charges</strong> (craftsmanship and
          labor) and <strong>wastage allowances</strong> (physical metal loss).
        </p>

        <h2>1. Making Charges Explained: Flat, Per-Gram, or Percentage</h2>
        <p>
          Making charges compensate your workshop or supplier for transforming
          raw alloy into finished inventory. Depending on product type and
          regional convention, jewelers structure making charges in three ways:
        </p>

        <div
          className="docs-table-wrap table-scroll"
          role="region"
          tabIndex={0}
          aria-label="Comparison of flat, per-gram, and percentage jewelry making charges"
        >
          <table className="docs-table">
            <thead>
              <tr>
                <th>Making Charge Model</th>
                <th>How It Scales With Spot Gold</th>
                <th>Best Product Categories</th>
                <th>Watch-Out</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Flat per Piece ($/item)</strong>
                </td>
                <td>Constant dollar fee regardless of spot swings</td>
                <td>Cast solitaire rings, lockets, uniform pendants</td>
                <td>Under-recovers labor if heavy sizes share one formula</td>
              </tr>
              <tr>
                <td>
                  <strong>Per Gram ($/g)</strong>
                </td>
                <td>Scales linearly with finished item weight</td>
                <td>22K bangles, plain chains, heavy bracelets</td>
                <td>Needs distinct formulas for intricate vs. machine items</td>
              </tr>
              <tr>
                <td>
                  <strong>Percentage of Metal Value (%)</strong>
                </td>
                <td>Rises and falls automatically with commodity spot</td>
                <td>Handcrafted filigree, bridal sets, high-touch lines</td>
                <td>Can compress bench pay on low-value silver items</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          Choosing between per-gram and percentage making charges changes how
          your catalog reacts during volatile weeks. Suppose you sell a 20-gram
          18K chain with an $8.00/g making fee ($160 fixed labor). If gold rises
          15%, your customer pays more for the gold, while your $160 labor
          recovery stays predictable. By contrast, a 12% percentage-of-metal
          making charge increases proportionally alongside metal replacement
          cost, helping fund higher insurance and capital carrying costs on
          expensive inventory.
        </p>

        <h2>2. Wastage Allowance: Accounting for Casting &amp; Bench Loss</h2>
        <p>
          No manufacturing workflow achieves 100% metal yield. Melting,
          investment casting, cutting sprues, filing porosity, soldering joints,
          and high-luster buffing convert a measurable fraction of precious metal
          into microscopic dust and polishing sweepings. Even when workshops
          send bench sweeps to a refiner, recovery takes weeks and incurs
          assaying and refining fees.
        </p>
        <p>
          Across North American, European, and South Asian jewelry trades, this
          loss is built into unit cost as <strong>wastage</strong> (frequently
          called <em>tunch</em> or <em>kachha</em> in South Asian trade). Typical
          wastage benchmarks by fabrication method include:
        </p>
        <ul>
          <li>
            <strong>Machine-stamped &amp; automated chain links (1.5% &ndash; 2.5%):</strong>{" "}
            High repeatability and tight scrap capture keep losses low.
          </li>
          <li>
            <strong>Standard lost-wax castings &amp; wedding bands (3.0% &ndash; 4.5%):</strong>{" "}
            Sprue removal, sizing, and multi-stage polishing require modest
            buffer.
          </li>
          <li>
            <strong>Hand-assembled filigree, hollowware &amp; micro-pave (5.0% &ndash; 7.5%):</strong>{" "}
            Extensive filing, hand-soldering, and bead raising generate
            noticeably higher non-recoverable dust.
          </li>
        </ul>
        <p>
          Wastage is calculated directly against raw fine metal value:
        </p>
        <div className="formula-strip" style={{ margin: "16px 0 24px" }}>
          <code>
            Wastage Cost = (<span className="f-hl">Weight &times; Purity &times; SpotPerGram</span>)
            {" \u00d7 ("}
            <span className="f-hl">Wastage% / 100</span>)
          </code>
        </div>

        <h2>3. Worked 14K Gold Chain Example (With Exact Purity Math)</h2>
        <p>
          Consider a <strong>14K gold Cuban link chain</strong> weighing{" "}
          <strong>24.50 grams</strong> at an illustrative 24K gold spot rate of{" "}
          <strong>$85.00 per gram</strong> ($2,643.80 per troy ounce). Note the
          exact karat arithmetic: mathematically, <code>14 / 24 = 0.5833</code>{" "}
          (58.33% fine gold), while commercial North American and European
          hallmarking—and MetalRate Sync&apos;s built-in 14K preset—uses the
          standard <strong>585 hallmark (0.585)</strong> so finished pieces
          comfortably clear assay tolerances.
        </p>

        <div
          className="docs-table-wrap table-scroll"
          role="region"
          tabIndex={0}
          aria-label="Worked jewelry pricing calculation breakdown for a 14K Cuban link chain"
        >
          <table className="docs-table">
            <thead>
              <tr>
                <th>Calculation Step</th>
                <th>Formula / Parameters</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>14K Purity Factor</td>
                <td>Exact 14/24 = 0.5833; standard 585 hallmark preset = 0.585</td>
                <td>0.585 fraction</td>
              </tr>
              <tr>
                <td>Raw Fine Metal Value</td>
                <td>24.50 g &times; 0.585 &times; $85.00/g</td>
                <td>$1,218.26</td>
              </tr>
              <tr>
                <td>Wastage Allowance (4%)</td>
                <td>$1,218.26 &times; 0.04</td>
                <td>$48.73</td>
              </tr>
              <tr>
                <td>Making Charges (12% of metal)</td>
                <td>$1,218.26 &times; 0.12</td>
                <td>$146.19</td>
              </tr>
              <tr>
                <td>Production Subtotal</td>
                <td>$1,218.26 + $48.73 + $146.19</td>
                <td>$1,413.18</td>
              </tr>
              <tr>
                <td>Retail Markup (35% of subtotal)</td>
                <td>$1,413.18 &times; 0.35</td>
                <td>$494.61</td>
              </tr>
              <tr>
                <td>Pre-Tax Price (Before Rounding)</td>
                <td>$1,413.18 + $494.61</td>
                <td>$1,907.79</td>
              </tr>
              <tr>
                <td>With Step 1 + .99 Psychological Ending</td>
                <td>Nearest dollar step ending in .99</td>
                <td>
                  <strong>$1,907.99</strong>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          Try swapping the 12% making charge in the table above for a flat{" "}
          <code>$10/gram</code> fee ($245.00) using our{" "}
          <Link href="/calculator">live jewelry price calculator</Link> to see
          how labor pricing shifts margins on heavier chains versus lightweight
          pendants.
        </p>

        <h2>4. Tax, Rounding, and Margin Protection in Practice</h2>
        <p>
          Two subtle steps trip up store owners after computing production
          costs:
        </p>
        <ul>
          <li>
            <strong>Tax-inclusive pricing regions:</strong> If you sell in
            markets like India (3% GST on gold jewelry) or VAT-inclusive Europe
            and want your storefront price to already include tax, apply{" "}
            <code>Tax %</code> after markup so tax is collected on the full
            retail value rather than just raw metal.
          </li>
          <li>
            <strong>Rounding after tax:</strong> Always run step rounding (such
            as nearest <code>1</code>, <code>5</code>, <code>10</code>, or{" "}
            <code>.99</code>) at the very end of the formula. Rounding
            intermediate metal values creates compounding drift across multi-item
            carts.
          </li>
        </ul>

        <figure style={{ margin: "28px 0" }}>
          <div className="shot-img" style={{ maxWidth: "100%" }}>
            <Image
              src="/images/shot-formulas.png"
              alt="MetalRate Sync formula editor showing wastage percentage, making charge types, markup, tax, and rounding"
              width={1913}
              height={911}
              sizes="(max-width: 820px) 100vw, 712px"
              priority
            />
          </div>
          <figcaption style={{ marginTop: "10px", fontSize: "13px", color: "var(--muted)" }}>
            Configure making charges (flat, $/gram, or % of metal), wastage %,
            markup, tax, rounding, and stop-loss inside one formula.
          </figcaption>
        </figure>

        <h2>5. Automating Making Charges Across Your Shopify Catalog</h2>
        <p>
          Maintaining separate making charges and wastage rates across 1,000+
          variants in Excel quickly becomes unmanageable. In MetalRate Sync, you
          build one formula per fabrication tier—for example,{" "}
          <code>18K Handcrafted Bridal (6% wastage, 15% making)</code> and{" "}
          <code>14K Machine Chains (2% wastage, $8/g making)</code>—then assign
          them to variants in bulk without needing SKUs.
        </p>
        <ul>
          <li>
            Select metal (Gold, Silver, Platinum, Palladium) and purity preset
            (24K down to 10K, Sterling 925, or Bullion .9999).
          </li>
          <li>
            Set wastage percentage and making charge (flat, per gram, or
            percentage of metal).
          </li>
          <li>
            Add retail markup, optional tax percentage, rounding step, and an
            optional per-gram stop-loss rate floor.
          </li>
          <li>
            Inspect every variant&apos;s exact dollar delta in{" "}
            <strong>Preview &amp; Sync</strong> before approving live changes,
            or read the full setup flow in{" "}
            <Link href="/docs">MetalRate Sync documentation</Link>.
          </li>
        </ul>

        <h2>6. Comparing Two Stores: Fixed Labor vs. Percentage Labor During a Rally</h2>
        <p>
          To see why choosing between flat, per-gram, and percentage making
          charges matters financially, compare two stores selling identical
          15-gram 18K bracelets when fine gold climbs from{" "}
          <strong>$80/g</strong> to <strong>$96/g</strong> (+20%), assuming 4%
          wastage and 30% retail markup:
        </p>
        <ul>
          <li>
            <strong>Store A (Per-gram making charge of $12/g = $180):</strong>{" "}
            At $80/g gold, raw metal is $900, wastage is $36, making is $180,
            and retail price is <code>($900 + $36 + $180) &times; 1.30 = $1,450.80</code>.
            When gold rises 20% to $96/g, raw metal rises to $1,080 and wastage
            rises to $43.20, while making stays $180—giving{" "}
            <code>$1,694.16</code> (+16.8% retail change). Your price stays more
            competitive on heavy pieces because labor did not inflate artificially.
          </li>
          <li>
            <strong>Store B (Percentage making charge of 20% of metal):</strong>{" "}
            At $80/g gold, making starts at $180 and retail is{" "}
            <code>$1,450.80</code>. When gold rises 20% to $96/g, percentage
            making jumps from $180 to $216 automatically, pushing retail to{" "}
            <code>$1,740.96</code> (+20.0% retail change). That extra $36 labor
            buffer helps absorb higher credit-card processing fees (2.9% of a
            larger ticket) and working-capital interest on replacement stock.
          </li>
        </ul>
        <p>
          In practice, many Shopify merchants blend both models inside one
          catalog: using per-gram making charges on heavy 22K chains and bangles
          where shoppers compare making per gram closely, and percentage making
          charges on lighter boutique pieces where payment fees and inventory
          carrying costs dominate. Because MetalRate Sync lets you maintain
          unlimited reusable formulas across both Starter and Pro plans, you can
          split plain bands, chains, and intricate bridal lines into separate
          recipes and preview every delta before publishing.
        </p>

        <h2>7. Auditing Supplier Invoices Against Your Shopify Wastage Rules</h2>
        <p>
          A common leak in online jewelry stores is setting a 2% wastage rule
          on Shopify when your casting house actually bills 5% loss plus sprue
          fees on small-batch orders. Review your last 20 workshop invoices and
          check three numbers: invoiced metal loss percentage, average rhodium
          or stone-setting add-ons per piece, and credit-card processing fees.
          Bake true average casting loss into your Wastage % field, put fixed
          bench tasks (plating, sizing, clasp assembly) into Making Charges, and
          reserve Markup % for marketing, packaging, and net profit.
        </p>
        <p>
          When you update any supplier tier—for example, raising casting wastage
          from 3.5% to 4.5% on complex rings—always run{" "}
          <strong>Preview &amp; Sync</strong> inside MetalRate Sync before
          applying. Inspecting the variant diff lets you confirm exact retail
          price jumps across sizes before customers see them live.
        </p>

        <h2>Frequently Asked Questions</h2>
        <h3>Can I round finished prices to the nearest dollar or .99?</h3>
        <p>
          Yes. MetalRate Sync supports step rounding (exact cent, 1, 5, 10, 25,
          50, or 100) plus an optional <code>.99</code> ending toggle applied
          after markup and tax are computed.
        </p>
        <h3>Does making charge sync work for sterling silver jewelry?</h3>
        <p>
          Yes. Sterling silver (<code>0.925</code>) pieces typically carry
          higher labor ratios relative to metal weight, making flat or per-gram
          making charges especially helpful. You can maintain separate formulas
          for 925 silver, 14K gold, and 18K gold side by side.
        </p>

        <h2>Related Guides &amp; Resources</h2>
        <p>
          Explore how karat purity fractions work across{" "}
          <Link href="/blog/karat-gold-pricing-shopify">
            10K, 14K, 18K, 22K, and 24K gold
          </Link>
          , compare weight units in{" "}
          <Link href="/blog/price-jewelry-by-weight-shopify">
            pricing jewelry by weight on Shopify
          </Link>
          , inspect the complete{" "}
          <Link href="/guides/jewelry-pricing-formula">
            commercial jewelry pricing manual
          </Link>
          , or review{" "}
          <Link href="/vs/best-shopify-gold-rate-apps">
            Shopify gold rate pricing apps
          </Link>
          .
        </p>

        <BlogCta />

        <p style={{ marginTop: "32px" }}>
          <Link href="/blog">&larr; Back to all guides</Link>
        </p>
      </main>
      <BlogFooter />
    </>
  );
}
