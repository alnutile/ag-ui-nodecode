import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable hot reload in WSL
  webpack: (config, { dev }) => {
    if (dev) {
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
      };
    }
    return config;
  },
  // Ensure proper file watching in WSL
  experimental: {
    // Disable turbopack for better WSL compatibility
    turbo: undefined,
  },
};

export default nextConfig;
