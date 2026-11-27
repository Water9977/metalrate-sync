import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const CONTACT_EMAIL = "metalratesync@gmail.com";

export const metadata: Metadata = {
  title: {
    absolute: "Privacy Policy: Merchant Data Protection | MetalRate",
  },
  description:
    "Read how MetalRate Sync protects your Shopify store data, what information we process, and our strict zero-retention policies for store credentials.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    type: "website",
    title: "Privacy Policy: Merchant Data Protection | MetalRate",
    description:
      "Read how MetalRate Sync protects your Shopify store data, what information we process, and our strict zero-retention policies for store credentials.",
    url: "https://metalratesync.com/privacy",
    images: [
      {
        url: "/images/hero-feature.png",
        width: 1600,
        height: 900,
        alt: "MetalRate Sync Privacy Policy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy: Merchant Data Protection | MetalRate",
    description:
      "Read how MetalRate Sync protects your Shopify store data, what information we process, and our strict zero-retention policies for store credentials.",
    images: ["/images/hero-feature.png"],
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
      name: "Privacy Policy",
      item: "https://metalratesync.com/privacy",
    },
  ],
};

export default function Privacy() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <nav className="nav" aria-label="Main">
        <div className="nav-inner">
          <Link href="/" className="nav-logo">
            <Image src="/images/logo.png" alt="" width={30} height={30} />
            Ounce: MetalRate Sync
          </Link>
          <div className="nav-links">
            <Link href="/features">Features</Link>
            <Link href="/vs">Comparisons</Link>
            <Link href="/guides">Guides</Link>
            <Link href="/calculator">Calculator</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/docs">Docs</Link>
          </div>
          <a
            className="nav-cta"
            href="https://apps.shopify.com/metalrate-sync"
            target="_blank"
            rel="noopener noreferrer"
          >
            Install on Shopify
          </a>
        </div>
      </nav>

      <main className="legal">
        <h1>Privacy Policy</h1>
        <p className="legal-date">Last updated: November 27, 2026</p>

        <p>
          MetalRate Sync (&quot;the app&quot;, &quot;we&quot;), developed by
          Water Developments, is a Shopify application that reprices products
          based on live precious-metal rates. This policy explains what data the
          app touches, what it stores, and what happens to that data when you
          leave.
        </p>

        <h2>What we store</h2>
        <p>When you install the app, we store:</p>
        <ul>
          <li>Your store&apos;s myshopify.com domain.</li>
          <li>
            Your app configuration: rate source choice, base currency, schedule
            preference, pricing formulas, and per-product weight and formula
            assignments.
          </li>
          <li>
            Sync history: for each price sync, a per-variant record of the old
            price, new price, outcome (updated, skipped, or failed), and the
            metal rates used — this is the audit trail shown in the app.
          </li>
          <li>
            Product identifiers, titles, and SKUs for the products you choose to
            track — the minimum needed to match your catalog and reprice it.
          </li>
        </ul>

        <h2>What we never touch</h2>
        <ul>
          <li>
            <strong>No customer data.</strong> The app does not request, read, or
            store your customers&apos; names, email addresses, physical
            addresses, orders, or payment information. It requests only two
            Shopify permissions: writing product prices (
            <code>write_products</code>) and serving the storefront rate ticker
            via Shopify App Proxy (<code>write_app_proxy</code>).
          </li>
          <li>
            <strong>No payment details.</strong> Billing is handled entirely by
            Shopify. We never see a card number.
          </li>
          <li>
            <strong>No selling of data.</strong> We do not sell, rent, or share
            your data with third parties for marketing.
          </li>
        </ul>

        <h2>Third-party services</h2>
        <ul>
          <li>
            <strong>Metal rate provider.</strong> Live rates are fetched from a
            commercial metals-price API using the app&apos;s own credentials.
            Your store data is never sent to the rate provider — requests contain
            only currency and metal codes.
          </li>
          <li>
            <strong>Hosting.</strong> The app and its database run on Railway
            (railway.com) infrastructure. Data is stored in a managed PostgreSQL
            database.
          </li>
          <li>
            <strong>Shopify.</strong> The app operates inside your Shopify admin
            under Shopify&apos;s own security model and API terms.
          </li>
        </ul>

        <h2>Data retention and deletion</h2>
        <ul>
          <li>
            When you uninstall the app, its access to your store is revoked
            immediately and scheduled syncing stops.
          </li>
          <li>
            Following Shopify&apos;s mandatory data-erasure process, all stored
            data for your shop — settings, formulas, product configuration, and
            sync history — is permanently deleted after uninstall.
          </li>
          <li>
            You can request earlier deletion at any time by emailing us (address
            below).
          </li>
        </ul>

        <h2>GDPR &amp; compliance webhooks</h2>
        <p>
          The app implements Shopify&apos;s mandatory compliance webhooks. Since
          no customer personal data is stored, customer data requests return
          nothing to export, and customer redaction requests have nothing to
          delete. Shop redaction requests permanently erase all shop-level data
          listed above.
        </p>

        <h2>Cookies and analytics</h2>
        <p>
          This website (metalratesync.com) uses privacy-friendly, cookieless
          Vercel Web Analytics (<code>@vercel/analytics</code>) to measure
          aggregated page visits without storing personal profiles or setting
          cross-site marketing cookies. We do not run third-party advertising
          trackers.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          If this policy changes materially, the &quot;last updated&quot; date
          above will change with it. Continued use of the app after a change
          constitutes acceptance.
        </p>

        <h2>Contact</h2>
        <p>
          Questions or deletion requests:{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>

        <p>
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
