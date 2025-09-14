import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@mantine/core", "@mantine/hooks"],
  reactStrictMode: true,
};

export default nextConfig;
