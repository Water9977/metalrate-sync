import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BlogCta, BlogFooter, BlogNav } from "../blog-shell";
import { POSTS } from "../posts";

const post = POSTS[0];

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
          If you sell gold, silver, platinum, or palladium by weight on Shopify,
          every product price on your storefront represents a snapshot of a
          moving commodities market. Shopify has no native mechanism that links
          a variant price to a spot feed, which means store owners must keep
          catalog prices aligned with bullion markets themselves.
        </p>

        <p>
          Leaving prices static for even a few days creates two opposite risks.
          When spot gold rallies, buyers pick off your slowest-updated SKUs at
          or below metal replacement cost. When gold pulls back, static retail
          prices look inflated beside competitors whose catalogs adjust
          automatically. Fortunately, there are only three operational ways to
          update gold prices on Shopify, and each behaves differently as your
          catalog grows.
        </p>

        <h2>Comparing the Three Ways to Update Gold Prices on Shopify</h2>
        <p>
          Before installing an app or building spreadsheets, match the workflow
          to your variant count, margin tolerance, and update cadence:
        </p>

        <div
          className="docs-table-wrap table-scroll"
          role="region"
          tabIndex={0}
          aria-label="Comparison of manual edits, CSV re-imports, and automated gold rate sync"
        >
          <table className="docs-table">
            <thead>
              <tr>
                <th>Method</th>
                <th>Practical Catalog Limit</th>
                <th>Error &amp; Rate-Swing Risk</th>
                <th>Best Fit</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>1. Manual Shopify Admin Edits</strong>
                </td>
                <td>Under 25 variants</td>
                <td>High: easy to mistype decimals or skip variants</td>
                <td>Made-to-order studios with high fixed markups</td>
              </tr>
              <tr>
                <td>
                  <strong>2. Spreadsheet + Shopify CSV Import</strong>
                </td>
                <td>25 &ndash; 300 variants</td>
                <td>Medium-High: tedious export/import loop, column formatting hazards</td>
                <td>Weekly updates on low-turnover fashion jewelry</td>
              </tr>
              <tr>
                <td>
                  <strong>3. Automated Rate-Sync App</strong>
                </td>
                <td>50 to 10,000+ variants</td>
                <td>Low when preview diffs and stop-loss floors are enabled</td>
                <td>Active fine jewelry, coin, and bullion stores</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>Method 1: Editing Variant Prices by Hand</h3>
        <p>
          Manual editing in Shopify Admin works when your catalog holds fewer
          than two dozen items and your retail price sits far above melt value.
          Once you stock multiple lengths, ring sizes, and karat options,
          recalculating every variant on a calculator breaks down fast. One
          transposed digit on a 10-gram 18K chain can wipe out a week of profit
          within minutes of a Google Shopping click.
        </p>

        <h3>Method 2: Spreadsheet Formulas and Shopify CSV Re-Imports</h3>
        <p>
          Exporting your Shopify catalog to Excel or Google Sheets lets you
          compute new prices in bulk using spreadsheet formulas, then upload the
          updated CSV back into Shopify Admin. While faster than clicking
          product by product, the cycle creates friction: export catalog, pull
          fresh spot rates, recalculate, inspect for broken handle or option
          columns, and re-import. When staff get busy, updates slip by days.
          Worse, a misplaced column in a full Shopify product CSV can overwrite
          inventory counts, tags, or product descriptions alongside prices.
        </p>

        <h3>Method 3: Automated Spot Rate Sync Inside Shopify Admin</h3>
        <p>
          A dedicated pricing sync app fetches live market rates for Gold
          (XAU), Silver (XAG), Platinum (XPT), and Palladium (XPD), evaluates
          each product&apos;s stored weight and formula recipe, and updates
          variant prices via Shopify&apos;s GraphQL Admin API. You eliminate
          repeated exports while keeping formulas consistent across every item.
        </p>

        <h2>The Underlying Pricing Formula Never Changes</h2>
        <p>
          Whether you compute prices by hand, in Excel, or through an app, the
          commercial jewelry and bullion equation follows the same sequence:
        </p>
        <div className="formula-strip" style={{ margin: "16px 0 24px" }}>
          <code>
            Price = [ (<span className="f-hl">Weight &times; Purity &times; SpotPerGram</span>)
            {" + "}
            <span className="f-hl">Wastage</span> + <span className="f-hl">Making</span> ]
            {" \u00d7 (1 + "}
            <span className="f-hl">Markup%</span>
            {") \u00d7 (1 + "}
            <span className="f-hl">Tax%</span>)
          </code>
        </div>
        <p>
          Notice why order of operations matters. Wastage and percentage making
          charges scale off the fine metal value, while retail markup applies to
          total manufacturing cost (metal + wastage + making). Tax applies last,
          followed by psychological rounding (such as nearest $5, $10, or{" "}
          <code>.99</code> endings). You can test every variable live in our{" "}
          <Link href="/calculator">standalone jewelry price calculator</Link> or
          read the full step-by-step math in{" "}
          <Link href="/blog/price-jewelry-by-weight-shopify">
            how to price jewelry by weight on Shopify
          </Link>
          .
        </p>

        <h2>Step-by-Step: Setting Up Automatic Gold Price Sync</h2>
        <p>
          Here is the practical rollout workflow we recommend for a production
          Shopify store using{" "}
          <Link href="/docs">Ounce: MetalRate Sync</Link>, designed so you
          verify every number before a single live price moves.
        </p>

        <h3>Step 1: Verify Your Rate Source and Store Currency</h3>
        <p>
          Start in Settings by choosing your base currency (USD, INR, EUR, GBP,
          CAD, AUD, or any currency your Shopify store sells in) and confirming
          your rate source. MetalRate Sync includes live rates for Gold, Silver,
          Platinum, and Palladium out of the box—no separate commodity API
          subscription required. If your workshop quotes off a local bullion
          association or house board rate instead of international spot, switch
          to Manual entry mode and enter your own per-gram board price.
        </p>

        <figure style={{ margin: "28px 0" }}>
          <div className="shot-img" style={{ maxWidth: "100%" }}>
            <Image
              src="/images/shot-dashboard.png"
              alt="MetalRate Sync dashboard showing live gold, silver, platinum, and palladium rate cards and sync status"
              width={1918}
              height={903}
              sizes="(max-width: 820px) 100vw, 712px"
              priority
            />
          </div>
          <figcaption style={{ marginTop: "10px", fontSize: "13px", color: "var(--muted)" }}>
            The MetalRate Sync dashboard displays active metal rates per troy
            ounce and gram alongside your latest sync run summary.
          </figcaption>
        </figure>

        <h3>Step 2: Build Reusable Pricing Formulas</h3>
        <p>
          Instead of configuring math individually on 500 variants, create one
          reusable formula per product line—for example,{" "}
          <code>18K Bridal Rings</code>, <code>14K Cuban Chains</code>, or{" "}
          <code>1 oz Gold Bullion</code>. Each formula sets:
        </p>
        <ul>
          <li>
            <strong>Metal &amp; Purity Preset:</strong> Pick Gold, Silver,
            Platinum, or Palladium and choose from built-in purity presets: 24K
            (<code>0.999</code>), 22K (<code>0.916</code>), 18K (
            <code>0.750</code>), 14K (<code>0.585</code>), 10K (
            <code>0.417</code>), Sterling 925 (<code>0.925</code>), or Bullion
            (<code>1.000</code>).
          </li>
          <li>
            <strong>Making Charge &amp; Wastage:</strong> Choose flat fee,
            per-gram fee, or percentage of metal value for making, plus a
            percentage wastage allowance (learn how to size both in our{" "}
            <Link href="/blog/jewelry-making-charges-wastage-shopify">
              making charges and wastage guide
            </Link>
            ).
          </li>
          <li>
            <strong>Markup, Tax &amp; Rounding:</strong> Add percentage or flat
            markup, optional tax percentage, and clean rounding rules (step
            rounding to 1, 5, 10, 25, 50, or 100, plus optional <code>.99</code>{" "}
            ending).
          </li>
          <li>
            <strong>Minimum Change &amp; Stop-Loss Floor:</strong> Set a minimum
            price-change threshold so tiny $0.05 market jitters don&apos;t churn
            your catalog, and define a per-gram stop-loss rate floor so if spot
            drops below your threshold, affected variants stay at their current
            Shopify price rather than repricing downward.
          </li>
        </ul>

        <h3>Step 3: Assign Weights and Formulas via SKU-Optional Bulk CSV</h3>
        <p>
          Many custom jewelers and estate dealers do not maintain SKUs on every
          variant. Apps that match strictly by SKU break on those catalogs. In
          MetalRate Sync, go to <strong>Products &rarr; Bulk import</strong> and
          download the catalog CSV template. Every row includes Shopify&apos;s
          permanent <code>variant_id</code> alongside product title, variant
          title, current price, weight, and formula. Fill in weights using{" "}
          <code>weight_grams</code>, <code>weight_tola</code>,{" "}
          <code>weight_vori</code>, <code>weight_troy_oz</code>, or{" "}
          <code>weight_dwt</code>, enter the exact formula name, and upload the
          file back. For catalogs above 2,000 variants, the app automatically
          escalates discovery to Shopify&apos;s Bulk Operations API so large
          exports complete cleanly without timing out.
        </p>

        <figure style={{ margin: "28px 0" }}>
          <div className="shot-img" style={{ maxWidth: "100%" }}>
            <Image
              src="/images/shot-import.png"
              alt="Bulk import screen in MetalRate Sync showing CSV template export and upload workflow"
              width={1912}
              height={910}
              sizes="(max-width: 820px) 100vw, 712px"
            />
          </div>
          <figcaption style={{ marginTop: "10px", fontSize: "13px", color: "var(--muted)" }}>
            Bulk import matches by permanent Shopify variant_id first (with SKU
            fallback) and reports unmatched rows explicitly.
          </figcaption>
        </figure>

        <h3>Step 4: Run a Dry-Run Preview Before Anything Touches Live Prices</h3>
        <p>
          Before turning on background scheduling, run a manual{" "}
          <strong>Preview &amp; Sync</strong>. The app computes every tracked
          variant against the active rate snapshot and shows a table with
          current price, proposed price, percentage delta, and status (update,
          no change, stop-loss hold, or missing data). When you click Apply,
          MetalRate Sync writes the exact prices shown in your approved
          snapshot using batched <code>productVariantsBulkUpdate</code> calls
          (up to 250 variants per request with automatic retry backoff). If
          rates refreshed while you were reviewing, the app prompts you to
          re-preview rather than silently writing unexpected numbers.
        </p>

        <h3>Step 5: Enable Scheduled Sync and Verify History Logs</h3>
        <p>
          Once the dry-run matches your numbers, switch on automatic sync in
          Settings. Starter ($30/mo, up to 800 SKUs) runs automatically twice
          per day; Pro ($50/mo, unlimited SKUs) runs up to five times per day.
          Every manual and scheduled run writes a permanent record in{" "}
          <strong>History</strong>, recording the exact rate snapshot used and
          each variant&apos;s outcome (updated, skipped by stop-loss, or
          failed). If temporary rate-provider errors occur, cached rates remain
          available and every run outcome is logged clearly in History.
        </p>

        <figure style={{ margin: "28px 0" }}>
          <div className="shot-img" style={{ maxWidth: "100%" }}>
            <Image
              src="/images/shot-history.png"
              alt="MetalRate Sync history page logging sync timestamps, rate snapshots, and variant update counts"
              width={1918}
              height={910}
              sizes="(max-width: 820px) 100vw, 712px"
            />
          </div>
          <figcaption style={{ marginTop: "10px", fontSize: "13px", color: "var(--muted)" }}>
            Sync History records every manual and scheduled run with exact rate
            snapshots and per-variant status counts.
          </figcaption>
        </figure>

        <h2>7-Point Safety Checklist Before Choosing Any Shopify Gold App</h2>
        <p>
          Not every pricing app on the Shopify App Store follows these
          safeguards. Before granting any app write access to your catalog,
          check these seven questions—and review our{" "}
          <Link href="/vs/shopify-precious-metals-apps">
            2026 Shopify precious metals app comparison
          </Link>{" "}
          to see how specific apps stack up:
        </p>
        <ul>
          <li>
            <strong>Dry-run preview:</strong> Can you inspect every variant&apos;s
            old and new price before a single live price changes?
          </li>
          <li>
            <strong>Per-variant audit log:</strong> Does History store the exact
            spot rate snapshot alongside every updated and skipped variant?
          </li>
          <li>
            <strong>Stop-loss protection:</strong> Can you set a per-gram rate
            floor so sharp drops don&apos;t pull catalog prices below your cost?
          </li>
          <li>
            <strong>SKU-optional bulk import:</strong> Does CSV upload match by
            Shopify <code>variant_id</code> so un-SKU&apos;d items don&apos;t
            get ignored?
          </li>
          <li>
            <strong>Included rate feed:</strong> Are live rates for Gold,
            Silver, Platinum, and Palladium included, or must you buy a separate
            feed?
          </li>
          <li>
            <strong>Storefront transparency:</strong> Can you display a{" "}
            <Link href="/features/storefront-ticker">
              live metal rate ticker
            </Link>{" "}
            on OS 2.0 and vintage themes without editing Liquid templates?
          </li>
          <li>
            <strong>Minimal permissions:</strong> Does the app limit scopes to
            writing product prices and theme proxy data without reading customer
            orders or PII?
          </li>
        </ul>

        <h2>Next Steps for Your Store</h2>
        <p>
          If you are setting up bullion products alongside jewelry, read our{" "}
          <Link href="/guides/sell-gold-silver-bullion-shopify">
            bullion selling operations guide
          </Link>{" "}
          for high-risk payment gateways and insured shipping rules, or dive into{" "}
          <Link href="/features/bullion-repricing">
            automated bullion repricing and stop-loss mechanics
          </Link>
          . When you want to test formulas right now without touching your store,
          open the <Link href="/calculator">live price calculator</Link> or
          browse the complete <Link href="/docs">MetalRate Sync docs</Link>.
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
