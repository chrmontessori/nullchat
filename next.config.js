/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(process.env.STATIC_EXPORT === "1" ? { output: "export" } : {}),
  // Fixed build ID derived from the package version, so identical
  // source produces identical build output
  generateBuildId: async () => "nullchat-" + require("./package.json").version,
  turbopack: {},
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "connect-src 'self' wss://ws.nullchat.org wss://localhost:* ws://localhost:*",
              "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self'",
              "font-src 'self'",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'none'",
            ].join("; "),
          },
          { key: "Cache-Control", value: "no-store, no-cache, must-revalidate" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "no-referrer" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), display-capture=(), browsing-topics=()",
          },
          { key: "X-DNS-Prefetch-Control", value: "off" },
          {
            key: "Onion-Location",
            value: "http://562eq4tjnhvjvvyhhe2fd2wsj6hbxedgwcorej2nqbxbo6kj7im4vmqd.onion",
          },
          {
            key: "Alt-Svc",
            value: 'h2="562eq4tjnhvjvvyhhe2fd2wsj6hbxedgwcorej2nqbxbo6kj7im4vmqd.onion:80"; ma=86400',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
