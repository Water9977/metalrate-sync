export interface BlogPost {
  readonly slug: string;
  readonly title: string;
  readonly seoTitle: string;
  readonly description: string;
  readonly date: string;
  readonly dateModified: string;
}

export const POSTS: readonly BlogPost[] = [
  {
    slug: "update-gold-prices-on-shopify-automatically",
    title: "How to update gold prices on Shopify automatically",
    seoTitle: "Update Gold Prices on Shopify: Live Sync Guide | MetalRate",
    description:
      "Automate Shopify jewelry and bullion prices from live gold spot rates. Compare manual CSVs vs scheduled sync apps and protect margins with preview diffs.",
    date: "2026-10-24",
    dateModified: "2026-11-27",
  },
  {
    slug: "price-jewelry-by-weight-shopify",
    title: "How to price jewelry by weight on Shopify: formula and examples",
    seoTitle: "Price Jewelry by Weight on Shopify: Formulas | MetalRate",
    description:
      "Calculate gold, silver, and platinum jewelry prices by weight on Shopify using troy ounce, gram, tola, and dwt conversions with worked examples.",
    date: "2026-10-24",
    dateModified: "2026-11-27",
  },
  {
    slug: "jewelry-making-charges-wastage-shopify",
    title: "How to calculate jewelry making charges and wastage on Shopify",
    seoTitle: "Jewelry Making Charges & Wastage on Shopify | MetalRate",
    description:
      "Structure flat, per-gram, and percentage making charges plus casting wastage on Shopify. Includes worked 14K chain math and rounding rules.",
    date: "2026-11-15",
    dateModified: "2026-11-27",
  },
  {
    slug: "karat-gold-pricing-shopify",
    title: "How to price karat gold on Shopify: 10K, 14K, 18K, 22K, and 24K",
    seoTitle: "Karat Gold Pricing on Shopify: 10K to 24K Guide | MetalRate",
    description:
      "Set accurate purity factors for 10K, 14K, 18K, 22K, and 24K gold variants on Shopify. Avoid troy-vs-avoirdupois math errors and protect margins.",
    date: "2026-11-15",
    dateModified: "2026-11-27",
  },
  {
    slug: "usa-vs-india-gold-rate-shopify-multi-currency",
    title: "US vs India gold rates on Shopify: USD, INR, duty & 3% GST",
    seoTitle: "US vs India Gold Rates for Shopify Jewelry Sync | MetalRate",
    description:
      "Learn why US COMEX spot diverges from Indian retail gold rates due to USD/INR exchange, duty, and 3% GST, and how to price Shopify stores accurately.",
    date: "2026-12-08",
    dateModified: "2026-12-08",
  },
  {
    slug: "gold-spot-api-vs-shopify-app",
    title: "Gold price API vs Shopify sync app: engineering build vs buy",
    seoTitle: "Gold Rate API vs Shopify Sync App: Build vs Buy | MetalRate",
    description:
      "Engineering comparison for Shopify founders: building custom MetalPriceAPI, MCX, or IBJA sync scripts vs. managed GraphQL bulk pricing at $30-$50/month.",
    date: "2026-12-08",
    dateModified: "2026-12-08",
  },
] as const;

export function getPostBySlug(slug: string): BlogPost {
  const found = POSTS.find((p) => p.slug === slug);
  if (!found) {
    throw new Error(`Unknown blog post slug: ${slug}`);
  }
  return found;
}
