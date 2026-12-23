import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Built to plain files in out/ for Cloudflare Pages: every page is static. Images are served as
  // they are (there is no server to resize them).
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
