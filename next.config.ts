import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: `next build` writes plain HTML/CSS/JS to ./out,
  // which Cloudflare Pages serves directly (no next-on-pages adapter needed).
  output: "export",
  images: {
    // The Next image optimizer needs a server; images are pre-sized instead.
    unoptimized: true,
  },
};

export default nextConfig;
