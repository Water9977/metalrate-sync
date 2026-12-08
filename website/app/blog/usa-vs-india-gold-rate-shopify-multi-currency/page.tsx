import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BlogCta, BlogFooter, BlogNav } from "../blog-shell";
import { getPostBySlug } from "../posts";

const post = getPostBySlug("usa-vs-india-gold-rate-shopify-multi-currency");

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

export default function UsaVsIndiaGoldRateBlogPage() {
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
          US vs. India Gold Rates on Shopify: How USD/INR FX, Import Duty &amp;
          3% GST Shape Cross-Border Pricing
        </h1>
        <p className="legal-date">
          Published {post.date} &middot; Cross-Border E-Commerce Guide by Water
          Developments
        </p>

        <p>
          Merchants selling South Asian bridal jewellery or fine gold to buyers
          across India, the United States, the UK, and the UAE frequently run
          into a confusing pricing mismatch. A US customer looks up today&rsquo;s
          COMEX gold price in USD per troy ounce, converts it directly using an
          online FX rate, and asks why the landed 22K rate quoted in Mumbai,
          Chennai, or Hyderabad sits higher—or why prices change even when New
          York spot holds flat overnight.
        </p>

        <p>
          Two structural variables separate US spot quotes from Indian domestic
          jewellery pricing: <strong>USD/INR currency shifts</strong> and{" "}
          <strong>statutory import duties plus 3% GST</strong>. Understanding
          how those components stack—and how Shopify base currencies interact
          with automated pricing formulas—prevents margin erosion when selling
          across borders.
        </p>

        <figure className="inline-shot">
          <Image
            src="/images/shot-settings.png"
            alt="MetalRate Sync Settings page in Shopify Admin showing store base currency selection and rate source choices"
            width={1912}
            height={891}
            sizes="(max-width: 820px) 100vw, 720px"
            priority
          />
          <figcaption>
            Settings screen showing base currency configuration alongside Live
            market rates and Manual per-gram board entry modes.
          </figcaption>
        </figure>

        <h2>1. Why COMEX Spot Gold Is Only Half the Indian Price Equation</h2>
        <p>
          Global spot gold quotes primarily in US dollars per troy ounce (
          <code>XAU/USD</code>, <code>31.1035 grams</code>). Yet domestic
          Indian buyers experience gold prices denominated in rupees per 10
          grams—creating double sensitivity to macro shifts:
        </p>
        <ul>
          <li>
            <strong>Underlying Commodity Spot (<code>XAU/USD</code>):</strong>{" "}
            Moves on US interest-rate expectations, central bank buying, and
            geopolitical risk.
          </li>
          <li>
            <strong>Dollar-to-Rupee Exchange Rate (<code>USD/INR</code>):</strong>{" "}
            Even if COMEX gold trades completely flat at <code>$3,500/oz</code>{" "}
            all week, a 1.5% weakening in the rupee against the US dollar pushes
            landed rupee gold cost up 1.5% immediately inside India.
          </li>
          <li>
            <strong>Customs Duty &amp; Local Bullion Basis:</strong> Physical
            imported bullion passing through Indian customs clears with statutory
            customs duties, clearing fees, and regional association spreads
            reflected in benchmark quotes from <strong>IBJA</strong> and{" "}
            <strong>MCX</strong> futures.
          </li>
          <li>
            <strong>3% India GST vs. US State Sales Tax:</strong> Retail prices
            displayed inside India often model 3% GST inside catalog tags (or at
            checkout), whereas US Shopify stores display pre-tax prices and
            collect state-level sales tax strictly inside Shopify Checkout
            (often exempt for qualifying bullion bars above state minimums).
          </li>
        </ul>

        <h2>2. Side-by-Side Comparison: US Store vs. India-Priced Storefront</h2>
        <p>
          Whether you operate an export workshop in Surat or Jaipur selling
          abroad, or a domestic showroom serving Indian shoppers in INR, the
          exact cost layers diverge as follows:
        </p>

        <div
          className="docs-table-wrap table-scroll"
          role="region"
          tabIndex={0}
          aria-label="Comparison of US vs India Shopify precious metal pricing structures"
        >
          <table className="docs-table">
            <thead>
              <tr>
                <th>Pricing Variable</th>
                <th>US Shopify Storefront (USD)</th>
                <th>India Shopify Storefront (INR)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Benchmark Reference</strong></td>
                <td>COMEX / LBMA spot per troy ounce (<code>$/ozt</code>)</td>
                <td>Spot &times; USD/INR FX, or IBJA / MCX 10g desk quote</td>
              </tr>
              <tr>
                <td><strong>Primary Karat Standards</strong></td>
                <td>14K (<code>0.585</code>), 10K (<code>0.417</code>), 18K (<code>0.750</code>), 925 silver</td>
                <td>22K 916 BIS (<code>0.916</code>), 24K (<code>0.999</code>), 18K, 925 silver</td>
              </tr>
              <tr>
                <td><strong>Primary Weight Expressions</strong></td>
                <td>Grams, pennyweight (<code>dwt</code>), troy ounces (<code>ozt</code>)</td>
                <td>Grams, 10g quotes, <code>tola</code> (11.6638g), <code>vori</code></td>
              </tr>
              <tr>
                <td><strong>Tax Stacking Order</strong></td>
                <td>Typically <code>0%</code> in catalog formula (handled at Shopify Checkout)</td>
                <td>Often <code>3%</code> entered in formula <code>Tax %</code> for GST alignment</td>
              </tr>
              <tr>
                <td><strong>Storefront Rate Ticker</strong></td>
                <td>Live <code>$/ozt</code> ticker via Metal Rate Ticker extension</td>
                <td>Live <code>INR/ozt</code> ticker matched to store currency</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>3. Step-by-Step Math Bridge: Spot Dollars to Indian Landed Cost</h2>
        <p>
          To verify why US spot does not divide cleanly into domestic retail tags
          without duty and tax layers, trace 1 gram of 22K (916) gold across the
          conversion bridge at an illustrative global spot of{" "}
          <strong>$3,500.00 / troy oz</strong> and{" "}
          <strong>USD/INR = 84.50</strong>:
        </p>
        <ol>
          <li>
            <strong>US 24K Fine Spot / Gram:</strong>{" "}
            <code>$3,500.00 / 31.1035 = $112.53 / gram</code>.
          </li>
          <li>
            <strong>Pure Spot in INR (Before Customs/Duty):</strong>{" "}
            <code>$112.53 &times; 84.50 = ₹9,508.79 / gram</code> (or{" "}
            <code>₹95,088 / 10g</code> pure basis).
          </li>
          <li>
            <strong>US 22K Raw Gold Value (916 Purity):</strong>{" "}
            <code>$112.53 &times; 0.916 = $103.08 / gram</code> before making
            charges and profit markup.
          </li>
          <li>
            <strong>India Local Desk Rate (Including Duty &amp; Basis):</strong>{" "}
            If domestic customs duties and local liquidity place IBJA/Sarafa 24K
            desk quotes ~6% over raw FX-converted parity, domestic 24K sits near{" "}
            <code>₹10,079 / gram</code>, making raw 22K 916 metal{" "}
            <code>₹10,079 &times; 0.916 = ₹9,232 / gram</code>—before wastage,
            making charges, and <strong>3% GST</strong>.
          </li>
        </ol>
        <p>
          Try swapping between USD spot and custom INR per-gram rates directly
          inside our{" "}
          <Link href="/calculator">interactive jewelry price calculator</Link> to
          compare margins before editing catalog formulas.
        </p>

        <h2>4. Configuring Cross-Border Stores Cleanly in MetalRate Sync</h2>
        <p>
          A common mistake cross-border brands make is trying to calculate prices
          manually in rupees and convert twice at checkout. Set up Shopify
          cleanly by matching your workflow to how your store settles orders:
        </p>
        <ul>
          <li>
            <strong>Single Base Currency Principle:</strong> MetalRate Sync asks
            for one selected <code>base_currency</code> in Settings (for
            example, <code>USD</code> for US/international stores,{" "}
            <code>INR</code> for domestic Indian stores, <code>GBP</code>,{" "}
            <code>EUR</code>, <code>CAD</code>, <code>AUD</code>, or{" "}
            <code>AED</code>). All formulas and ticker outputs compute
            consistently in that store currency.
          </li>
          <li>
            <strong>Shopify Markets Multi-Currency Presentation:</strong> If
            your primary brand sells out of India or the US and enables Shopify
            Markets for international buyers (showing CAD, GBP, or AED at
            checkout), keep your MetalRate Sync formulas cleanly anchored to your
            primary store settlement currency—Shopify Markets converts your
            updated base variant price to buyer local currency automatically.
          </li>
          <li>
            <strong>Manual Desk Entry for Domestic Customs Basis:</strong> If
            your domestic Indian storefront must match IBJA or local association
            rates rather than FX-converted global spot, switch Settings to{" "}
            <strong>Manual entry</strong> and type your morning 24K per-gram
            INR rate once before hitting Preview &amp; Sync. For detailed
            domestic 916 and 3% GST setups, follow our{" "}
            <Link href="/guides/shopify-gold-jewellery-pricing-india">
              India gold jewellery Shopify pricing guide
            </Link>
            .
          </li>
          <li>
            <strong>Dual Separate Stores for Heavy Regional Tax/Duty Variance:</strong>{" "}
            High-volume exporters charging customs-included retail prices in
            India alongside duty-free bullion spreads in the US typically
            operate one Shopify store priced in <code>INR</code> and a second
            export storefront priced in <code>USD</code>, keeping stop-loss
            floors and tax rules isolated cleanly on each store.
          </li>
        </ul>

        <h2>5. Worked Two-Store Export Case Study: 18K Pendant (12 Grams)</h2>
        <p>
          Suppose your Jaipur workshop manufactures a 12-gram 18K yellow gold
          pendant (<code>0.750</code> purity) sold simultaneously on a domestic Indian
          storefront (<code>INR</code>) and a North American store (<code>USD</code>) while spot gold
          sits at <strong>$3,500.00 / oz</strong> (<code>$112.53 / g</code>) and{" "}
          <strong>USD/INR trades at 84.50</strong>:
        </p>
        <ul>
          <li>
            <strong>US Shopify Storefront (<code>base_currency = USD</code>, Tax % = 0):</strong>{" "}
            Raw gold cost equals <code>12g &times; 0.750 &times; $112.53 = $1,012.77</code>.
            Adding 3% wastage (<code>$30.38</code>), $95 flat setting charge,
            and 35% retail markup arrives at <strong>$1,536.50 pre-tax</strong>{" "}
            with Shopify calculating buyer state tax at checkout.
          </li>
          <li>
            <strong>Indian Domestic Shopify Storefront (<code>base_currency = INR</code>, Tax % = 3):</strong>{" "}
            If your Indian local bullion basis trades ~6% over raw FX parity
            (<code>₹10,079 / g</code> 24K base via Manual entry or equivalent),
            12g of 18K metal equals <code>₹90,711</code>. Stacking 3% wastage (
            <code>₹2,721</code>), <code>₹550/g</code> making charges (
            <code>₹6,600</code>), 15% markup (<code>₹15,005</code>), and 3% GST
            in Tax % produces an all-inclusive Mumbai/Chennai checkout figure of{" "}
            <strong>₹1,18,488</strong> (snapped cleanly to nearest <code>₹50</code>
            ).
          </li>
        </ul>
        <p>
          This single comparison shows why forcing one Shopify store currency to
          carry regional import duties fails international buyers—and why clean
          per-store formulas prevent margin leakage on both markets. Also avoid
          leaving rounding enabled across tight bullion items while using{" "}
          <code>Nearest 50</code> or <code>.99</code> charm rules on retail
          jewelry lines.
        </p>

        <h2>6. Related Setup Guides &amp; Tools</h2>
        <p>
          Need to configure{" "}
          <Link href="/features/silver-price-sync">
            sterling 925 silver and silverware pricing
          </Link>{" "}
          across heavy multi-gram items, onboard an un-SKU&apos;d export sheet via{" "}
          <Link href="/features/bulk-price-import">
            SKU-optional bulk CSV import
          </Link>
          , or protect inventory during currency and metal swings using{" "}
          <Link href="/features/gold-price-drop-protection">
            per-gram stop-loss floors
          </Link>
          ? Review our full setup checklist in the{" "}
          <Link href="/docs">MetalRate Sync documentation</Link> or compare apps
          side by side in our{" "}
          <Link href="/vs/shopify-precious-metals-apps">
            2026 Shopify precious metals benchmark
          </Link>
          .
        </p>

        <h2>Common Cross-Border Pricing Questions</h2>
        <h3>Does MetalRate Sync pull USD/INR FX conversion automatically when Base Currency is INR?</h3>
        <p>
          Yes. In Live market rates mode, MetalRate Sync passes your configured
          store currency (<code>INR</code>, <code>USD</code>, <code>GBP</code>,
          etc.) directly to its spot feed so rate cards, formula math, and the
          storefront ticker match your chosen currency cleanly.
        </p>
        <h3>Can I adjust for Indian customs duty while keeping Live market mode active?</h3>
        <p>
          If domestic customs spread remains a predictable percentage above raw
          FX spot, merchants model that margin offset inside formula Markup %;
          if you follow daily published IBJA or local Sarafa board numbers
          strictly to the rupee, Manual entry mode gives exact per-gram control.
        </p>

        <BlogCta />

        <p style={{ marginTop: "32px" }}>
          <Link href="/blog">&larr; Back to all blog posts</Link>
        </p>
      </main>
      <BlogFooter />
    </>
  );
}
