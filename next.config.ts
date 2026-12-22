import type { NextConfig } from "next";

const config: NextConfig = {
  // GitHub Pages serves plain files, so every page is rendered at build time.
  output: "export",
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default config;
