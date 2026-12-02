import type { NextConfig } from "next";

function storageHostname() {
  const endpoint = process.env.NEON_STORAGE_ENDPOINT;
  if (!endpoint) return null;
  try {
    return new URL(endpoint).hostname;
  } catch {
    return null;
  }
}

const neonStorageHost = storageHostname();

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: neonStorageHost
      ? [
          {
            protocol: "https",
            hostname: neonStorageHost,
            pathname: "/**",
          },
        ]
      : [
          {
            protocol: "https",
            hostname: "*.aws.neon.tech",
            pathname: "/**",
          },
        ],
  },
  experimental: {
    optimizePackageImports: ["motion"],
  },
  async redirects() {
    // Articles that moved to shorter addresses. 301 so Google transfers the old URLs.
    return [
      {
        source: "/media/tennis-news/beyond-the-court-how-lolia-kienka-turned-tennis-discipline-into-a-blueprint-for-leadership-and-success",
        destination: "/media/tennis-news/beyond-the-court-lolia-kienka",
        statusCode: 301,
      },
      {
        source: "/media/tennis-news/tennista-offer-junior-tennis-tournament-winners-runner-ups-scholarship",
        destination: "/media/tennis-news/tennista-offer-winners-runner-ups-scholarship",
        statusCode: 301,
      },
      {
        source: "/media/tennis-news/atilola-zara-others-shine-at-tennista-foundation-junior-tennis-tourney",
        destination: "/media/tennis-news/atilola-zara-shine-at-junior-tennis-open",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
