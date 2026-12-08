import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90, 95, 100],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    const noindexHeaders = [
      {
        key: "X-Robots-Tag",
        value: "noindex, nofollow",
      },
    ];

    return [
      {
        source: "/llms.txt",
        headers: noindexHeaders,
      },
      {
        source: "/llms-full.txt",
        headers: noindexHeaders,
      },
      {
        source: "/feed.xml",
        headers: noindexHeaders,
      },
      {
        source: "/engineer.json",
        headers: noindexHeaders,
      },
      {
        source: "/manifest.webmanifest",
        headers: noindexHeaders,
      },
      {
        source: "/.well-known/:path*",
        headers: noindexHeaders,
      },
      {
        source: "/sitemap.xml",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, follow",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
