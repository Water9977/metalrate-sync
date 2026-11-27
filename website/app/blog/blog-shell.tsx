import Image from "next/image";
import Link from "next/link";

const APP_STORE_URL = "https://apps.shopify.com/metalrate-sync";
const CONTACT_EMAIL = "metalratesync@gmail.com";

export function BlogNav() {
  return (
    <nav className="nav" aria-label="Main">
      <div className="nav-inner">
        <Link href="/" className="nav-logo">
          <Image src="/images/logo.png" alt="" width={30} height={30} />
          Ounce: MetalRate Sync
        </Link>
        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/features">Features</Link>
          <Link href="/vs">Compare</Link>
          <Link href="/guides">Guides</Link>
          <Link href="/calculator">Calculator</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/docs">Docs</Link>
        </div>
        <a
          className="nav-cta"
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Install on Shopify
        </a>
      </div>
    </nav>
  );
}

export function BlogCta() {
  return (
    <div className="docs-callout" style={{ marginTop: "32px" }}>
      MetalRate Sync keeps your Shopify prices in step with live gold, silver,
      platinum and palladium rates, and shows you every change before it
      happens. 14-day free trial on Starter ($30/mo) and Pro ($50/mo).{" "}
      <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
        See it on the Shopify App Store
      </a>
      .
    </div>
  );
}

export function BlogFooter() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="footer-brand">
          <Image src="/images/logo.png" alt="" width={22} height={22} />
          Ounce: MetalRate Sync · Water Developments
        </span>
        <Link href="/">Home</Link>
        <Link href="/features">Features</Link>
        <Link href="/vs">Compare</Link>
        <Link href="/guides">Guides</Link>
        <Link href="/calculator">Calculator</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/docs">Docs</Link>
        <a href={`mailto:${CONTACT_EMAIL}`}>Contact</a>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <span className="footer-tag">
          Built for people who sell metal by weight. &copy;{" "}
          {new Date().getFullYear()} Water Developments · listed on the Shopify
          App Store as <strong>Ounce: MetalRate Sync</strong>
        </span>
      </div>
    </footer>
  );
}
