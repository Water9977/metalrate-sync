import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BlogCta, BlogNav } from "../../blog/blog-shell";

const CONTACT_EMAIL = "metalratesync@gmail.com";

export const metadata: Metadata = {
  title: {
    absolute: "Live Metal Rates Ticker for Shopify Themes | MetalRate",
  },
  description:
    "Add a live gold, silver, platinum, and palladium spot price ticker (/ ozt) to your Shopify storefront. Works on OS 2.0 sections and vintage App embeds.",
  alternates: { canonical: "/features/storefront-ticker" },
  openGraph: {
    type: "website",
    title: "Live Metal Rates Ticker for Shopify Themes | MetalRate",
    description:
      "Add a live gold, silver, platinum, and palladium spot price ticker (/ ozt) to your Shopify storefront. Works on OS 2.0 sections and vintage App embeds.",
    url: "https://metalratesync.com/features/storefront-ticker",
    images: [
      {
        url: "/images/hero-feature.png",
        width: 1600,
        height: 900,
        alt: "Live Metal Rates Ticker for Shopify Themes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Live Metal Rates Ticker for Shopify Themes | MetalRate",
    description:
      "Add a live gold, silver, platinum, and palladium spot price ticker (/ ozt) to your Shopify storefront. Works on OS 2.0 sections and vintage App embeds.",
    images: ["/images/hero-feature.png"],
  },
};

const techArticleJsonLd = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: "Live Metal Rates Storefront Ticker for Shopify Themes",
  description:
    "Display live per-troy-ounce gold, silver, platinum, and palladium rates on your Shopify storefront using the lightweight Metal Rate Ticker theme app extension.",
  image: "https://metalratesync.com/images/hero-feature.png",
  datePublished: "2026-11-15",
  dateModified: "2026-11-27",
  mainEntityOfPage: "https://metalratesync.com/features/storefront-ticker",
  author: {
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
      name: "Features",
      item: "https://metalratesync.com/features",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Storefront Ticker",
      item: "https://metalratesync.com/features/storefront-ticker",
    },
  ],
};

export default function StorefrontTickerFeaturePage() {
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
        <h1>Live Precious Metal Spot Rates Ticker for Shopify Themes</h1>
        <p className="legal-date">
          By Water Developments &bull; Theme App Extension &bull; Updated Nov 27, 2026
        </p>

        <p>
          In precious metals e-commerce, transparent spot pricing builds buyer
          trust before checkout. Customers comparing bullion coins, minted bars,
          or weight-priced gold jewelry often look up current spot benchmarks
          in another tab before placing an order.
        </p>

        <p>
          MetalRate Sync includes the native <strong>Metal Rate Ticker</strong>{" "}
          Shopify Theme App Extension on both Starter ($30/mo) and Pro ($50/mo)
          plans. It displays live <strong>per troy ounce (<code>/ ozt</code>)</strong>{" "}
          spot rates for Gold, Silver, Platinum, and Palladium directly in your
          store&rsquo;s base currency without editing Liquid files or buying a
          separate widget plugin.
        </p>

        <h2>Why Show a Live Spot Ticker on Your Storefront?</h2>
        <p>
          Bullion investors and fine-jewelry shoppers evaluate price changes
          differently from apparel buyers:
        </p>
        <ul>
          <li>
            <strong>Transparent Market Context:</strong> Showing current spot
            prices alongside dynamic product listings helps buyers see why your
            prices track global bullion markets.
          </li>
          <li>
            <strong>Single Source of Truth:</strong> The ticker pulls from the
            same MetalRate Sync rate feed and base currency configured in your
            app settings, keeping storefront reference numbers aligned with your
            repricing engine.
          </li>
          <li>
            <strong>Zero Theme Code Edits:</strong> Installing or removing the
            extension leaves no leftover Liquid snippets in your theme files.
          </li>
        </ul>

        <h2>How the Metal Rate Ticker Works</h2>

        <h3>1. Per-Troy-Ounce Spot Rates via Shopify App Proxy</h3>
        <p>
          The storefront ticker fetches your store&rsquo;s rates securely
          through Shopify App Proxy (<code>/apps/ticker/rates</code>, powered by
          the <code>write_app_proxy</code> scope) with a 300-second HTTP cache
          header. Each active metal renders in your store&rsquo;s base currency
          per troy ounce (<code>/ ozt</code>), with an optional percentage
          change badge whenever prior MetalPriceAPI refresh history is cached.
          If your subscription lapses or rates are temporarily unavailable, the
          ticker hides cleanly (<code>display: none</code>) so shoppers never
          see a broken empty bar.
        </p>

        <figure className="inline-shot">
          <Image
            src="/images/shot-dashboard.png"
            alt="MetalRate Sync dashboard showing the four metal spot rates that feed the storefront ticker"
            width={1918}
            height={903}
            sizes="(max-width: 820px) 100vw, 720px"
            priority
          />
          <figcaption>
            Storefront ticker rates match the same four-metal feed and base
            currency shown on your app Dashboard.
          </figcaption>
        </figure>

        <h3>2. Works on Both Online Store 2.0 and Vintage Themes</h3>
        <p>
          Many Shopify bullion stores still run proven vintage themes alongside
          newer Dawn-based storefronts. MetalRate Sync ships two blocks inside
          the same Theme App Extension so both architectures work out of the
          box:
        </p>
        <ul>
          <li>
            <strong>Online Store 2.0 Section Block:</strong> In{" "}
            <strong>Online Store &rarr; Themes &rarr; Customize</strong>, click{" "}
            <strong>Add section &rarr; Apps &rarr; Metal Price Ticker</strong>{" "}
            and place it anywhere in your template.
          </li>
          <li>
            <strong>Vintage Theme App Embed Block:</strong> On older themes
            without App sections, enable <strong>Metal Price Ticker</strong> in
            the left-hand <strong>App embeds</strong> panel. The script
            automatically positions the full-width bar cleanly at the top of the
            page above your theme header.
          </li>
        </ul>

        <h3>3. Scrolling Marquee or Static Card Strip</h3>
        <p>
          Inside the Shopify Theme Editor, choose between a continuous
          full-bleed <strong>scrolling marquee</strong> (with configurable loop
          duration from <strong>10 to 90 seconds</strong>, pause-on-hover/focus,
          and automatic <code>prefers-reduced-motion</code> support) or a{" "}
          <strong>static card strip</strong> that shows all enabled metals in
          one centered row.
        </p>

        <h3>4. Lightweight Footprint (~11.7KB) &amp; Theme Color Controls</h3>
        <p>
          The combined storefront assets (<code>ticker.js</code> and{" "}
          <code>ticker.css</code>) weigh roughly <strong>11.7KB</strong> total
          with zero external JavaScript dependencies. Customize the look to
          match your brand using built-in Theme Editor settings without writing
          CSS:
        </p>

        <div
          className="docs-table-wrap table-scroll"
          role="region"
          tabIndex={0}
          aria-label="Metal Rate Ticker Theme Editor settings and specifications"
        >
          <table className="docs-table">
            <thead>
              <tr>
                <th>Setting / Specification</th>
                <th>Supported Options</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Metals &amp; Unit</strong></td>
                <td>Gold, Silver, Platinum, Palladium (<code>/ ozt</code>)</td>
                <td>Toggle each metal on/off individually; shown in store base currency</td>
              </tr>
              <tr>
                <td><strong>Layout Modes</strong></td>
                <td>Scrolling marquee or Static cards</td>
                <td>Scrolling speed adjustable from 10s to 90s</td>
              </tr>
              <tr>
                <td><strong>5 Color Pickers</strong></td>
                <td>Background, Text, Accent, Up, Down</td>
                <td>Matches dark bullion themes or light fine-jewelry themes</td>
              </tr>
              <tr>
                <td><strong>Spacing &amp; Delta</strong></td>
                <td>Vertical padding &amp; % change toggle</td>
                <td>Change % shown when prior cached rate history exists</td>
              </tr>
              <tr>
                <td><strong>Asset Size</strong></td>
                <td>~11.7KB combined JS + CSS</td>
                <td>Served via Shopify theme extension CDN; hides on error</td>
              </tr>
            </tbody>
          </table>
        </div>

        <figure className="inline-shot">
          <Image
            src="/images/shot-settings.png"
            alt="MetalRate Sync settings screen where rate provider and store currency are configured for both pricing and the storefront ticker"
            width={1912}
            height={891}
            sizes="(max-width: 820px) 100vw, 720px"
          />
          <figcaption>
            Configure your rate source and base currency once in Settings to
            power both product repricing and the storefront rate ticker.
          </figcaption>
        </figure>

        <h2>Frequently Asked Questions</h2>
        <h3>Does the storefront ticker slow down my Shopify store?</h3>
        <p>
          The combined ticker JavaScript and CSS assets are approximately 11.7KB
          with no third-party framework dependencies, and rate data is fetched
          from Shopify App Proxy with a 300-second cache header.
        </p>
        <h3>Can I customize the ticker colors and layout to match my brand?</h3>
        <p>
          Yes. Inside the Shopify Theme Editor you can switch between scrolling
          and static card modes, set scroll speed (10&ndash;90s), adjust
          padding, toggle individual metals and % change, and configure five
          color pickers (background, text, accent, up, and down).
        </p>
        <h3>Which units and currencies does the ticker display?</h3>
        <p>
          The ticker displays spot prices per troy ounce (<code>/ ozt</code>) in
          the base currency configured in your MetalRate Sync settings &mdash;
          such as USD, EUR, GBP, CAD, AUD, or INR.
        </p>

        <h2>Next Steps</h2>
        <p>
          Follow the step-by-step installation checklist in our{" "}
          <Link href="/docs#storefront-ticker">Storefront Ticker docs</Link>,
          pair the ticker with{" "}
          <Link href="/features/bullion-repricing">
            automated bullion repricing
          </Link>
          , or compare theme widget support across apps in our{" "}
          <Link href="/vs/shopify-precious-metals-apps">
            2026 Shopify precious metals apps benchmark
          </Link>
          .
        </p>

        <BlogCta />

        <p style={{ marginTop: "32px" }}>
          <Link href="/features">&larr; All features</Link> &middot;{" "}
          <Link href="/">Back to home</Link>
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
