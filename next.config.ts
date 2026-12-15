import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Grundläggande säkerhetsheaders. HSTS sätts redan av Vercel.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/studio", destination: "/studio/structure", permanent: false },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "onyxcupen.se" },
      { protocol: "https", hostname: "cdn.sanity.io" },
      { protocol: "https", hostname: "stats.innebandy.se" },
    ],
  },
};

export default nextConfig;
