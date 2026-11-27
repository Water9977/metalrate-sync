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
] as const;
