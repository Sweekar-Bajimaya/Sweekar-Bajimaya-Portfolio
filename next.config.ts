import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "export",
  images: {
    unoptimized: true, // required for static exports
  },
  turbopack: {
    resolveAlias: {
      "@": "./",
    },
  },
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
