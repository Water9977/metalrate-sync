import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BlogCta, BlogFooter, BlogNav } from "../blog-shell";
import { POSTS } from "../posts";

const post = POSTS[3];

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

export default function KaratGoldPricingPage() {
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
          One of the fastest ways new jewelry stores misprice their Shopify
          catalog is taking live gold spot rates ($/oz) and multiplying by
          finished piece weight without adjusting for karat purity. Pure 24K
          gold is malleable enough to dent under daily ring wear, so almost all
          commercial fine jewelry is alloyed with silver, copper, zinc,
          nickel, or palladium to achieve durability and color.
        </p>

        <p>
          Each karat stamp represents a distinct percentage of fine gold by
          weight, and alloys also change metal density—meaning a size-7 ring
          cast in 18K gold weighs noticeably more than the identical CAD model
          cast in 10K gold. Here is how to price 10K, 14K, 18K, 22K, and 24K
          gold variants accurately on Shopify.
        </p>

        <h2>1. The Karat Purity Master Reference Table</h2>
        <p>
          Karat (spelled with a <em>k</em> for gold fineness, distinct from{" "}
          <em>carat</em> for gemstone weight) measures parts of pure gold out
          of 24. In practice, commercial hallmarks use standardized millesimal
          fineness values (such as 585 for 14K and 916 for 22K) rather than raw
          repeating decimals:
        </p>

        <div
          className="docs-table-wrap table-scroll"
          role="region"
          tabIndex={0}
          aria-label="Karat gold purity conversion table"
        >
          <table className="docs-table">
            <thead>
              <tr>
                <th>Karat Rating</th>
                <th>Millesimal Fineness</th>
                <th>Exact Fraction (k/24)</th>
                <th>Standard Pricing Factor</th>
                <th>Primary E-Commerce Use Cases</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>24K (Bullion / Fine)</strong>
                </td>
                <td>999 / 999.9</td>
                <td>1.0000</td>
                <td>0.999 &ndash; 1.000</td>
                <td>Investment bullion bars, sovereign coins, high-purity bangles</td>
              </tr>
              <tr>
                <td>
                  <strong>22K</strong>
                </td>
                <td>916</td>
                <td>0.9167</td>
                <td>0.916</td>
                <td>South Asian bridal sets, Middle Eastern filigree, 22K chains</td>
              </tr>
              <tr>
                <td>
                  <strong>18K</strong>
                </td>
                <td>750</td>
                <td>0.7500</td>
                <td>0.750</td>
                <td>Luxury bridal, fine gemstone mountings, European designer lines</td>
              </tr>
              <tr>
                <td>
                  <strong>14K</strong>
                </td>
                <td>585</td>
                <td>0.5833</td>
                <td>0.585</td>
                <td>North American fine jewelry standard for durability and color</td>
              </tr>
              <tr>
                <td>
                  <strong>10K</strong>
                </td>
                <td>417</td>
                <td>0.4167</td>
                <td>0.417</td>
                <td>Minimum legal karat in the US; durable chains &amp; class rings</td>
              </tr>
              <tr>
                <td>
                  <strong>9K (UK / AU)</strong>
                </td>
                <td>375</td>
                <td>0.3750</td>
                <td>0.375</td>
                <td>Common entry-level alloy in the UK, Australia, and New Zealand</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          MetalRate Sync ships built-in purity presets for{" "}
          <strong>24K (0.999)</strong>, <strong>22K (0.916)</strong>,{" "}
          <strong>18K (0.750)</strong>, <strong>14K (0.585)</strong>,{" "}
          <strong>10K (0.417)</strong>, <strong>Sterling 925 (0.925)</strong>,
          and <strong>Bullion .9999 (1.000)</strong>. If you operate in a 9K
          market like the UK or Australia, note that 9K is not one of the seven
          presets in the current UI—you can model 9K math in our{" "}
          <Link href="/calculator">web pricing guide</Link> or adjust weight
          proportionally if mapping into an existing preset.
        </p>

        <h2>2. Converting Troy Ounce Spot Price to Pure Gram Cost</h2>
        <p>
          Global exchanges (LBMA and COMEX) publish spot rates per troy ounce
          (<code>31.1035 g</code>), never the <code>28.35 g</code> avoirdupois
          ounce used for groceries. Dividing spot by 28.35 inflates your gram
          rate by roughly 9.7%. Always divide by <strong>31.1035</strong>:
        </p>
        <div className="formula-strip" style={{ margin: "16px 0 24px" }}>
          <code>
            Fine 24K Price per Gram ={" "}
            <span className="f-hl">Spot Price per Troy Ounce / 31.1035</span>
          </code>
        </div>
        <p>
          At an illustrative spot gold price of{" "}
          <strong>$2,700.00 per troy ounce</strong>:
        </p>
        <p>
          <code>$2,700.00 / 31.1035 = $86.8068 per gram of 24K gold</code>
        </p>

        <h2>3. Calculating Karat Value per Gram Side by Side</h2>
        <p>
          Multiply that 24K gram rate by each purity preset to see how steeply
          raw material cost changes across karats (illustrative $86.81/g base):
        </p>
        <ul>
          <li>
            <strong>22K Gram Value:</strong> $86.8068 &times; 0.916 ={" "}
            <strong>$79.52 / gram</strong>
          </li>
          <li>
            <strong>18K Gram Value:</strong> $86.8068 &times; 0.750 ={" "}
            <strong>$65.11 / gram</strong>
          </li>
          <li>
            <strong>14K Gram Value:</strong> $86.8068 &times; 0.585 ={" "}
            <strong>$50.78 / gram</strong>
          </li>
          <li>
            <strong>10K Gram Value:</strong> $86.8068 &times; 0.417 ={" "}
            <strong>$36.20 / gram</strong>
          </li>
        </ul>
        <p>
          14K gold carries roughly 41.5% lower raw gold cost than 24K—and 22%
          lower gold cost per gram than 18K—even before factoring in density
          differences. Test how karat swaps affect final retail pricing in real
          time with the <Link href="/calculator">live price calculator</Link>.
        </p>

        <h2>4. Why Multi-Karat Shopify Variants Cannot Use Flat Surcharges</h2>
        <p>
          Many Shopify jewelry themes display one product page with a Karat
          selector (<code>10K</code>, <code>14K</code>, <code>18K</code>) and a
          Size selector. Store owners often guess a static surcharge—adding,
          say, $180 when a shopper switches from 14K to 18K. That static gap
          breaks in two ways:
        </p>
        <ol>
          <li>
            <strong>Alloy density shifts finished weight:</strong> 18K gold is
            denser than 14K gold (around 15.5 g/cm&sup3; vs. 13.0 g/cm&sup3; for
            yellow alloys). The exact same ring design weighs ~15% to 20% more
            in 18K than in 14K, compounding the jump from 58.5% to 75.0% purity.
          </li>
          <li>
            <strong>Spot rallies widen the dollar spread:</strong> When spot
            gold climbs 25%, the raw cost difference between a 14K variant and
            an 18K variant widens by 25% too—leaving a static $180 surcharge
            underpriced on 18K.
          </li>
        </ol>
        <p>
          The clean fix is assigning each karat variant its actual finished
          weight and its own karat formula inside Shopify. For example, a ring
          listing might carry 4.1 g under an <code>18K Fine Jewelry</code>{" "}
          formula, 3.5 g under a <code>14K Commercial</code> formula, and 3.1 g
          under a <code>10K Entry</code> formula.
        </p>

        <h2>5. Yellow, White, and Rose Gold: What Changes and What Doesn&apos;t</h2>
        <p>
          Metal color does not alter the fine gold percentage: 18K yellow gold,
          18K white gold, and 18K rose gold all contain 75.0% pure gold.
          However, two workshop realities still affect your formula&apos;s
          making charge and markup:
        </p>
        <ul>
          <li>
            <strong>White gold alloys &amp; rhodium plating:</strong> Nickel- or
            palladium-bleached 18K white gold typically undergoes rhodium
            electroplating after final polish. Add that plating cost into your
            flat or per-gram making charge (e.g., creating an{" "}
            <code>18K White Gold</code> formula with an extra $15 making fee).
          </li>
          <li>
            <strong>Rose gold finishing:</strong> High-copper 14K and 18K rose
            alloys can be slightly harder to polish cleanly around prongs; model
            any extra bench time in{" "}
            <Link href="/blog/jewelry-making-charges-wastage-shopify">
              making charges and wastage
            </Link>
            .
          </li>
        </ul>

        <figure style={{ margin: "28px 0" }}>
          <div className="shot-img" style={{ maxWidth: "100%" }}>
            <Image
              src="/images/shot-formulas.png"
              alt="Formula editor in MetalRate Sync showing 18K purity preset, making charges, wastage, and stop-loss settings"
              width={1913}
              height={911}
              sizes="(max-width: 820px) 100vw, 712px"
              priority
            />
          </div>
          <figcaption style={{ marginTop: "10px", fontSize: "13px", color: "var(--muted)" }}>
            Create one formula per karat preset (24K, 22K, 18K, 14K, 10K) and
            assign each variant its exact finished weight.
          </figcaption>
        </figure>

        <h2>6. Protecting Karat Catalogs With Stop-Loss and Preview Diffs</h2>
        <p>
          In MetalRate Sync, each karat formula can also carry a{" "}
          <strong>stop-loss rate floor per gram</strong>. If live 24K spot drops
          below your configured floor, variants linked to that formula are held
          at their existing Shopify prices and flagged in Preview &amp; Sync
          rather than dropping below replacement cost. Whenever you adjust a
          formula or bulk-upload variant weights via CSV, you see the exact
          dollar and percentage change for every karat option before anything
          goes live—and every sync run is saved in History.
        </p>

        <h2>7. Assigning Karat Variants in Bulk via CSV Without SKUs</h2>
        <p>
          Suppose a single Shopify product—a braided herringbone chain—has
          twelve variants spanning three karats (<code>10K</code>,{" "}
          <code>14K</code>, <code>18K</code>) and four lengths (
          <code>16&quot;</code>, <code>18&quot;</code>, <code>20&quot;</code>,{" "}
          <code>22&quot;</code>). Instead of clicking into twelve variant screens
          one by one, export your catalog from{" "}
          <strong>Products &rarr; Bulk import</strong> inside MetalRate Sync.
        </p>
        <p>
          Your exported spreadsheet lists every variant on its own row with
          Shopify&apos;s permanent <code>variant_id</code>. In Excel or Google
          Sheets, fill each row&apos;s <code>weight_grams</code> column (for
          instance, 8.2 g for 10K 16&quot; up to 16.4 g for 18K 22&quot;) and
          enter the matching formula name (<code>10K Herringbone</code>,{" "}
          <code>14K Herringbone</code>, or <code>18K Herringbone</code>) in
          the <code>formula</code> column. Upload the file back, inspect all
          twelve variants side by side in <strong>Preview &amp; Sync</strong>,
          and verify that your 18K prices sit cleanly above 14K and 10K before
          clicking Apply.
        </p>

        <h3>Why Alloy Cost Matters on Heavy 10K and 14K Chains</h3>
        <p>
          In 22K and 24K pieces, non-gold alloy metals make up less than 9% of
          weight and cost pennies per gram. In heavy 10K pieces (58.3% copper,
          silver, and zinc) or 14K palladium-white gold (where palladium alloy
          adds real metal cost), the alloy base itself is non-trivial—especially
          when casting 40-gram chains. Account for palladium or sterling alloy
          cost inside your per-gram making charge so high-weight 10K and white
          gold variants keep consistent net margins alongside yellow gold.
        </p>
        <p>
          As a final safeguard, run a monthly audit on your highest-weight
          variants: weigh three finished pieces per style on a calibrated 0.01 g
          scale and compare real casting weights against the{" "}
          <code>weight_grams</code> column in your MetalRate Sync CSV export.
          Keeping weights within 0.1 g ensures multi-karat variants stay priced
          accurately across every market swing, protecting both gross margins on
          heavy chains and buyer trust on lightweight daily rings.
        </p>

        <figure style={{ margin: "28px 0" }}>
          <div className="shot-img" style={{ maxWidth: "100%" }}>
            <Image
              src="/images/shot-dashboard.png"
              alt="MetalRate Sync dashboard displaying active gold rate per troy ounce and gram alongside sync summary"
              width={1918}
              height={903}
              sizes="(max-width: 820px) 100vw, 712px"
            />
          </div>
          <figcaption style={{ marginTop: "10px", fontSize: "13px", color: "var(--muted)" }}>
            Live spot rates flow into every karat formula concurrently on manual
            or scheduled syncs.
          </figcaption>
        </figure>

        <h2>Frequently Asked Questions</h2>
        <h3>What is the minimum legal gold karat you can sell in the United States?</h3>
        <p>
          Under FTC Jewelry Guides, 10K (41.7% fine gold, <code>0.417</code>) is
          the minimum purity that can be stamped or marketed as gold in the
          United States. Alloys below 10K (such as 9K used in the UK) cannot be
          sold as gold under US rules.
        </p>
        <h3>Does white gold or rose gold change the pricing formula?</h3>
        <p>
          The fine gold percentage stays identical (for example, <code>0.750</code>{" "}
          for all 18K colors). Only workshop labor—such as rhodium plating on
          white gold—changes, which you can reflect cleanly by setting a separate
          making charge on your white gold formula.
        </p>

        <h2>Related Guides &amp; Tools</h2>
        <p>
          Put these karat formulas into action: read{" "}
          <Link href="/blog/update-gold-prices-on-shopify-automatically">
            how to update gold prices on Shopify automatically
          </Link>
          , review the full{" "}
          <Link href="/guides/jewelry-pricing-formula">
            commercial jewelry pricing manual
          </Link>
          , check weight conversions in{" "}
          <Link href="/blog/price-jewelry-by-weight-shopify">
            pricing jewelry by weight
          </Link>
          , or compare tools in{" "}
          <Link href="/vs/best-shopify-gold-rate-apps">
            best Shopify gold rate apps
          </Link>
          . Full setup instructions are in the <Link href="/docs">docs</Link>.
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
