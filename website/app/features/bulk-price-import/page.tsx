import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BlogCta, BlogFooter, BlogNav } from "../../blog/blog-shell";

export const metadata: Metadata = {
  title: {
    absolute: "Bulk Update Jewelry Prices on Shopify (No SKUs) | MetalRate",
  },
  description:
    "Upload gold, silver, and platinum weights cleanly via CSV using Shopify variant IDs. Supports tola, vori, troy oz, and Bulk Ops for 2,000+ SKU stores.",
  alternates: { canonical: "/features/bulk-price-import" },
  openGraph: {
    type: "website",
    title: "Bulk Update Jewelry Prices on Shopify (No SKUs) | MetalRate",
    description:
      "Upload gold, silver, and platinum weights cleanly via CSV using Shopify variant IDs. Supports tola, vori, troy oz, and Bulk Ops for 2,000+ SKU stores.",
    url: "https://metalratesync.com/features/bulk-price-import",
    images: [
      {
        url: "/images/hero-feature.png",
        width: 1600,
        height: 900,
        alt: "Bulk Update Jewelry Prices on Shopify via SKU-Optional CSV",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bulk Update Jewelry Prices on Shopify (No SKUs) | MetalRate",
    description:
      "Upload gold, silver, and platinum weights cleanly via CSV using Shopify variant IDs. Supports tola, vori, troy oz, and Bulk Ops for 2,000+ SKU stores.",
    images: ["/images/hero-feature.png"],
  },
};

const techArticleJsonLd = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline:
    "Bulk Update Jewelry & Bullion Prices on Shopify Without SKUs",
  description:
    "How MetalRate Sync exports permanent Shopify variant_id CSV spreadsheets, accepts grams, tola, vori, troy oz, and dwt weights, and scales past 2,000 variants with Shopify Bulk Operations.",
  image: "https://metalratesync.com/images/hero-feature.png",
  datePublished: "2026-12-08",
  dateModified: "2026-12-08",
  mainEntityOfPage: "https://metalratesync.com/features/bulk-price-import",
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
      name: "Features",
      item: "https://metalratesync.com/features",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Bulk CSV Price Import",
      item: "https://metalratesync.com/features/bulk-price-import",
    },
  ],
};

export default function BulkPriceImportFeaturePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(techArticleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <BlogNav />
      <main className="legal">
        <h1>
          Bulk Update Jewelry &amp; Bullion Prices on Shopify (No SKUs Required)
        </h1>
        <p className="legal-date">
          By Water Developments &bull; Catalog Onboarding &amp; Scale Feature
          &bull; Published Dec 8, 2026
        </p>

        <p>
          Configuring spot-linked pricing across 500 or 5,000 Shopify jewelry
          variants one click at a time slows store launches to a crawl. Yet
          traditional bulk pricing apps break on two common catalog realities:
          custom jewelers and estate coin dealers often leave SKU fields blank
          across ring sizes, and large stores routinely trigger Shopify Admin API
          timeouts when legacy importers loop slowly over variants.
        </p>

        <p>
          MetalRate Sync removes both bottlenecks cleanly. Export your entire
          live catalog as a structured spreadsheet stamped with Shopify&rsquo;s
          permanent <code>variant_id</code>, fill in metal weights (grams, troy
          ounces, pennyweight, tola, or vori) alongside your named pricing
          formulas, and re-upload once—with an explicit post-import reconciliation
          report showing every matched, updated, skipped, or unresolved row.
        </p>

        <figure className="inline-shot">
          <Image
            src="/images/shot-import.png"
            alt="MetalRate Sync bulk CSV export and import interface inside Shopify Admin showing step-by-step spreadsheet upload"
            width={1912}
            height={910}
            sizes="(max-width: 820px) 100vw, 720px"
            priority
          />
          <figcaption>
            Step-by-step bulk CSV export and upload interface matching Shopify
            variants primarily on permanent variant_id with SKU fallback.
          </figcaption>
        </figure>

        <h2>1. Why Mandatory-SKU Spreadsheets Fail Real Jewelry Catalogs</h2>
        <p>
          Standard inventory importers expect every product option to hold a
          unique, tidy SKU string. Real-world precious metals stores rarely fit
          that mold:
        </p>
        <ul>
          <li>
            <strong>Blank or missing SKUs on custom ring sizes:</strong> A store
            selling custom 18K engagement mountings or Indian bridal bangles in
            sizes 2.4, 2.6, and 2.8 often skips SKUs on half the catalog. When
            an importer keys variants strictly on the SKU string, every blank row
            collides onto the same empty key (<code>&quot;&quot;</code>),
            causing rows to silently overwrite each other or vanish on upload.
          </li>
          <li>
            <strong>Shared supplier model codes across karats:</strong> Buying
            groups frequently tag a 14K yellow chain, 14K white chain, and 18K
            yellow chain under the same showroom item number, leaving SKU
            lookups ambiguous.
          </li>
          <li>
            <strong>Silent failure vs. verified audit reconciliation:</strong>{" "}
            Older apps often discard misspelled formula names or unrecognized
            identifiers without warning, leaving un-updated items sitting at
            yesterday&rsquo;s stale spot price until a buyer spots the mistake.
          </li>
        </ul>

        <p>
          MetalRate Sync fixes this by keying catalog exports on Shopify&rsquo;s
          immutable <code>variant_id</code> GraphQL GID. Matching prioritizes{" "}
          <code>variant_id</code> first and treats <code>sku</code> purely as a
          fallback when you hand-assemble a custom spreadsheet row.
        </p>

        <h2>2. Supported CSV Columns &amp; Weight Unit Conversions</h2>
        <p>
          Your exported CSV file contains every variant&rsquo;s identifier,
          product title, variant title, current Shopify price, and any weight or
          formula already configured. You can enter weights directly in whichever
          unit your workshop or supplier invoice uses:
        </p>

        <div
          className="docs-table-wrap table-scroll"
          role="region"
          tabIndex={0}
          aria-label="Accepted MetalRate Sync CSV column headers and unit conversions"
        >
          <table className="docs-table">
            <thead>
              <tr>
                <th>CSV Column Header</th>
                <th>Accepted Alias Headers</th>
                <th>Unit &amp; Canonical Conversion</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>variant_id</code></td>
                <td><code>variantid</code></td>
                <td>Primary Shopify variant GID (works with zero SKUs present)</td>
              </tr>
              <tr>
                <td><code>sku</code></td>
                <td><code>sku</code></td>
                <td>Optional fallback match if <code>variant_id</code> cell is blank</td>
              </tr>
              <tr>
                <td><code>weight_grams</code></td>
                <td><code>weight_g</code>, <code>weight</code></td>
                <td>Grams (<code>1.0000 g</code> canonical storage unit)</td>
              </tr>
              <tr>
                <td><code>weight_tola</code></td>
                <td>&mdash;</td>
                <td>Tola (<code>11.6638038 g</code> per tola)</td>
              </tr>
              <tr>
                <td><code>weight_vori</code></td>
                <td>&mdash;</td>
                <td>Vori (<code>11.6638038 g</code> per vori)</td>
              </tr>
              <tr>
                <td><code>weight_troy_oz</code></td>
                <td><code>weight_oz_t</code>, <code>weight_ozt</code></td>
                <td>Troy ounces (<code>31.1034768 g</code> per ozt)</td>
              </tr>
              <tr>
                <td><code>weight_dwt</code></td>
                <td><code>weight_pennyweight</code></td>
                <td>Pennyweight (<code>1.55517384 g</code> per dwt)</td>
              </tr>
              <tr>
                <td><code>formula</code></td>
                <td><code>formula_name</code></td>
                <td>Exact case-insensitive match to an active formula in your app</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          Note two defensive CSV parser details designed for real spreadsheet
          work: leaving an existing weight or formula cell blank keeps whatever
          configuration already saved for that variant intact rather than wiping
          it out, and if your file accidentally includes duplicate rows for the
          same variant, the importer deduplicates in row order cleanly so update
          totals never double-count. Read full step-by-step instructions in the{" "}
          <Link href="/docs#bulk-import">MetalRate Sync bulk import docs</Link>.
        </p>

        <h2>3. Scaling Past 2,000 Variants via Shopify Bulk Operations API</h2>
        <p>
          Reading a 3,500-variant catalog synchronously via standard paginated
          endpoints slows down admin workflows and risks hitting gateway
          timeouts. MetalRate Sync uses a two-stage Shopify Admin discovery
          pipeline built specifically for growing catalogs:
        </p>
        <ol>
          <li>
            <strong>Fast Paginated Path (Up to 2,000 Variants):</strong> Small
            and mid-sized stores fetch variants in crisp 250-node GraphQL pages
            for near-instant CSV generation and upload validation.
          </li>
          <li>
            <strong>Automatic Bulk Operations Escalation (&gt;2,000 Variants):</strong>{" "}
            Once a store crosses 2,000 variants, MetalRate Sync triggers{" "}
            <code>bulkOperationRunQuery</code> asynchronously inside Shopify&rsquo;s
            own infrastructure and streams the resulting JSONL catalog file
            without buffering unbounded strings in memory. Even if a huge
            catalog takes longer than one browser request window, Shopify keeps
            completing the export job server-side so your retry picks up the
            finished result cleanly instead of restarting from zero.
          </li>
          <li>
            <strong>Batched Mutation Writes (250 Variants / Call):</strong> When
            you approve and apply updated prices, Shopify variant prices push
            via batched <code>productVariantsBulkUpdate</code> mutations with
            exponential backoff retries—eliminating the 429 rate-limit gaps
            common in older REST apps.
          </li>
        </ol>

        <h2>4. Explicit Validation Summary Instead of Silent Drops</h2>
        <p>
          Every uploaded spreadsheet returns a granular validation summary so
          merchandising teams fix typos before running{" "}
          <Link href="/features/gold-price-drop-protection">
            Preview &amp; Sync
          </Link>
          :
        </p>
        <ul>
          <li>
            <strong>Matched &amp; Updated Counts:</strong> Exact tally of store
            variants whose weight or formula assignments saved cleanly.
          </li>
          <li>
            <strong>Not Found Identifiers:</strong> Lists every unknown{" "}
            <code>variant_id</code> or <code>sku</code> row that failed to match
            your live catalog (for instance, deleted products left over in an old
            ERP dump).
          </li>
          <li>
            <strong>Invalid Formula Names:</strong> Flags rows referencing a
            misspelled formula (such as <code>18K Goldd</code> instead of{" "}
            <code>18K Gold</code>) instead of skipping them silently.
          </li>
          <li>
            <strong>Plan Limit Guardrail (Starter 800 SKUs):</strong> On Starter
            ($30/mo), if an upload attempts to enable tracking on more than 800
            variants, matched excess variants are kept safely untracked and
            listed clearly under plan-capped rows rather than corrupting state or
            billing unexpectedly. Pro ($50/mo) supports unlimited variants.
          </li>
        </ul>

        <h2>Putting Bulk Import Together with Formulas &amp; Previews</h2>
        <p>
          Before running a full-catalog CSV import, verify your formula math on
          one sample piece in our{" "}
          <Link href="/calculator">online jewelry &amp; bullion calculator</Link>
          . Whether you are configuring{" "}
          <Link href="/guides/shopify-gold-jewellery-pricing-india">
            Indian 22K 916 hallmark jewelry in INR
          </Link>
          , onboarding{" "}
          <Link href="/features/silver-price-sync">
            sterling 925 silver items
          </Link>
          , or migrating thousands of bullion bars away from{" "}
          <Link href="/vs/gold-feed-alternative">Gold Feed Inc.</Link> or{" "}
          <Link href="/vs/gpe-alternative">GPE</Link>, CSV onboarding lets you
          audit every price change in Preview before a single shopper sees it.
        </p>

        <h2>Common Questions About Shopify Bulk CSV Pricing</h2>
        <h3>Will exporting my Shopify catalog and uploading CSV overwrite product descriptions or images?</h3>
        <p>
          No. MetalRate Sync&rsquo;s CSV importer only reads and saves weight
          and pricing-formula mappings in the app database. It never touches
          your Shopify product titles, descriptions, tags, collections, or media
          files—only approved price syncs update variant prices.
        </p>
        <h3>Can I mix grams and tola inside the same CSV file?</h3>
        <p>
          Each CSV upload inspects its column header (for example,{" "}
          <code>weight_grams</code> vs. <code>weight_tola</code>) to apply one
          unit per file. If half your showroom sheet is weighed in tola and half
          in grams, upload two quick separate CSV passes—existing assignments
          on untouched variants remain intact.
        </p>
        <h3>How quickly does CSV import onboard 2,500+ variants?</h3>
        <p>
          MetalRate Sync verified its Shopify Bulk Operations JSONL streaming path
          across 2,500+ variant catalogs cleanly. Upload parsing completes within
          seconds once Shopify finishes the bulk query snapshot, ready for your
          first full dry-run preview.
        </p>

        <BlogCta />

        <p style={{ marginTop: "32px" }}>
          <Link href="/features">&larr; Back to all features</Link>
        </p>
      </main>
      <BlogFooter />
    </>
  );
}
