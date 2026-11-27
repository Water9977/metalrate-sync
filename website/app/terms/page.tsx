import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const CONTACT_EMAIL = "metalratesync@gmail.com";

export const metadata: Metadata = {
  title: {
    absolute: "Terms of Service: App Usage Agreement | MetalRate",
  },
  description:
    "Review the terms of service, subscription policies, and usage guidelines for the MetalRate Sync precious metals pricing application for Shopify.",
  alternates: { canonical: "/terms" },
  openGraph: {
    type: "website",
    title: "Terms of Service: App Usage Agreement | MetalRate",
    description:
      "Review the terms of service, subscription policies, and usage guidelines for the MetalRate Sync precious metals pricing application for Shopify.",
    url: "https://metalratesync.com/terms",
    images: [
      {
        url: "/images/hero-feature.png",
        width: 1600,
        height: 900,
        alt: "MetalRate Sync Terms of Service",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service: App Usage Agreement | MetalRate",
    description:
      "Review the terms of service, subscription policies, and usage guidelines for the MetalRate Sync precious metals pricing application for Shopify.",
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
      name: "Terms of Service",
      item: "https://metalratesync.com/terms",
    },
  ],
};

export default function Terms() {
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
        <h1>Terms of Service</h1>
        <p className="legal-date">Last updated: July 19, 2026</p>

        <p>
          These terms govern your use of MetalRate Sync (&quot;the app&quot;), a
          Shopify application developed by Water Developments that updates
          product prices based on precious-metal market rates. By installing or
          using the app you agree to these terms.
        </p>

        <h2>1. The service</h2>
        <p>
          The app computes product prices from pricing formulas you configure
          (weight, purity, charges, markup, tax) combined with metal rates from
          a commercial rate feed or rates you enter manually, and writes those
          prices to your Shopify store — after your explicit approval in manual
          mode, or on a fixed schedule if you enable automatic syncing.
        </p>

        <h2>2. Your responsibility for prices</h2>
        <ul>
          <li>
            <strong>You own your prices.</strong> The app executes the formulas
            you configure. You are responsible for verifying that formulas,
            weights, purities, and charges are correct before applying them to a
            live store.
          </li>
          <li>
            Market rates are sourced from third-party feeds and may be delayed,
            cached, or occasionally unavailable. The app shows the timestamp of
            the rates it uses; verify them before relying on them for
            high-value decisions.
          </li>
          <li>
            The app is a pricing automation tool. It is not financial advice,
            not a trading platform, and not a guarantee of margin or profit.
          </li>
        </ul>

        <h2>3. Billing</h2>
        <p>
          Paid plans are billed through Shopify&apos;s app billing system on the
          terms shown at install time, including any free-trial period. You can
          cancel any time by uninstalling the app; Shopify handles proration and
          refunds under its own policies.
        </p>

        <h2>4. Acceptable use</h2>
        <ul>
          <li>Don&apos;t attempt to disrupt, overload, or reverse-engineer the service.</li>
          <li>Don&apos;t use the app to violate Shopify&apos;s terms or applicable law.</li>
        </ul>

        <h2>5. Availability and support</h2>
        <p>
          We aim for continuous availability but do not guarantee uninterrupted
          service. Scheduled syncs depend on the app&apos;s servers and
          Shopify&apos;s API being reachable. Support is provided by email at
          the address below.
        </p>

        <h2>6. Limitation of liability</h2>
        <p>
          To the maximum extent permitted by law, the app is provided &quot;as
          is&quot; without warranties of any kind. We are not liable for
          indirect or consequential damages, including lost profits arising
          from price changes, market movements, delayed rates, or
          misconfigured formulas. Our total liability for any claim is limited
          to the fees you paid for the app in the three months preceding the
          claim.
        </p>

        <h2>7. Termination</h2>
        <p>
          You may stop using the app at any time by uninstalling it. We may
          suspend or terminate service for breach of these terms. Data handling
          on termination is described in the{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>

        <h2>8. Changes</h2>
        <p>
          We may update these terms; material changes will be reflected in the
          &quot;last updated&quot; date. Continued use after a change
          constitutes acceptance.
        </p>

        <h2>Contact</h2>
        <p>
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
