import type { MetadataRoute } from "next";
import { POSTS } from "./blog/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://metalratesync.com";
  return [
    { url: base, lastModified: "2026-11-27" },
    { url: `${base}/calculator`, lastModified: "2026-12-08" },
    { url: `${base}/docs`, lastModified: "2026-11-27" },
    { url: `${base}/blog`, lastModified: "2026-12-08" },
    ...POSTS.map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: p.date,
    })),
    { url: `${base}/vs`, lastModified: "2026-12-08" },
    { url: `${base}/vs/best-shopify-gold-rate-apps`, lastModified: "2026-11-27" },
    { url: `${base}/vs/shopify-precious-metals-apps`, lastModified: "2026-11-27" },
    { url: `${base}/vs/gold-feed-alternative`, lastModified: "2026-11-27" },
    { url: `${base}/vs/gpe-alternative`, lastModified: "2026-12-08" },
    { url: `${base}/vs/jewelsync-alternative`, lastModified: "2026-12-08" },
    { url: `${base}/guides`, lastModified: "2026-12-08" },
    { url: `${base}/guides/shopify-gold-jewellery-pricing-india`, lastModified: "2026-12-08" },
    { url: `${base}/guides/sell-gold-silver-bullion-shopify`, lastModified: "2026-11-27" },
    { url: `${base}/guides/jewelry-pricing-formula`, lastModified: "2026-11-27" },
    { url: `${base}/features`, lastModified: "2026-12-08" },
    { url: `${base}/features/bullion-repricing`, lastModified: "2026-11-27" },
    { url: `${base}/features/silver-price-sync`, lastModified: "2026-12-08" },
    { url: `${base}/features/gold-price-drop-protection`, lastModified: "2026-12-08" },
    { url: `${base}/features/bulk-price-import`, lastModified: "2026-12-08" },
    { url: `${base}/features/storefront-ticker`, lastModified: "2026-11-27" },
    { url: `${base}/privacy`, lastModified: "2026-11-27" },
    { url: `${base}/terms`, lastModified: "2026-07-19" },
  ];
}
