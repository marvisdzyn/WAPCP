import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "wapcpharm.org",
        pathname: "/journal/wp-content/uploads/**",
      },
    ],
  },
};

export default nextConfig;
