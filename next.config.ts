import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow the dev server (HMR, client assets) when opened via 127.0.0.1
  // in addition to localhost.
  allowedDevOrigins: ["127.0.0.1"],
};

export default nextConfig;
