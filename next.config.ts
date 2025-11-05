import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "mango.blender.org",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "download.blender.org",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
