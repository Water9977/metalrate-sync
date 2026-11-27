import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

// A strict nonce-based Content-Security-Policy is intentionally omitted here
// because Next.js App Router statically cached pages emit inline hydration
// scripts and JSON-LD <script type="application/ld+json"> blocks without
// per-request middleware nonces, alongside third-party YouTube, Loom, and
// Vercel Analytics embeds. Adding an `'unsafe-inline'` CSP weakens script
// guarantees while risking breakage on embedded walkthroughs and analytics.
const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
