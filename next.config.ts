import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const securityHeaders = [
  // Prevent browsers from MIME-sniffing the content type
  { key: "X-Content-Type-Options", value: "nosniff" },

  // Block the site from being embedded in any iframe (clickjacking protection)
  { key: "X-Frame-Options", value: "SAMEORIGIN" },

  // Stop browsers leaking the full referrer URL to third-party sites
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },

  // Disable features this site never uses
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },

  // Force HTTPS for 2 years (Vercel already enforces TLS, this locks in browsers).
  // Skipped in development so browsers don't pin localhost to HTTPS.
  ...(isDev
    ? []
    : [{
        key: "Strict-Transport-Security",
        value: "max-age=63072000; includeSubDomains; preload",
      }]),

  // Content Security Policy
  // - script-src: 'self' + Next.js inline hydration ('unsafe-inline') +
  //   analytics (GA, Clarity). 'unsafe-eval' is NOT included.
  // - style-src: 'unsafe-inline' needed for Tailwind's runtime styles.
  // - img-src: self, data URIs (inline SVGs), and GA pixel.
  // - connect-src: analytics endpoints.
  // - font-src: self only (next/font serves fonts locally).
  // - frame-ancestors: blocks all iframe embedding.
  // - object-src / base-uri: locked down.
  // - form-action: only allow form submissions to this origin.
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      // 'unsafe-eval' is added in development only — Next's dev server needs it to hydrate.
      `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://www.google-analytics.com https://www.clarity.ms`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https://www.google-analytics.com",
      "font-src 'self'",
      `connect-src 'self'${isDev ? " ws: wss:" : ""} https://www.google-analytics.com https://region1.google-analytics.com https://www.clarity.ms https://c.clarity.ms`,
      "frame-src 'none'",
      "frame-ancestors 'none'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      // Production only: Safari/WebKit also upgrades http://localhost requests to https,
      // which breaks CSS/JS/images when testing the dev server on iOS.
      ...(isDev ? [] : ["upgrade-insecure-requests"]),
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        // Apply security headers to every route
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
