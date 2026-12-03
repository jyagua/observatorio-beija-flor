import type { NextConfig } from "next";

const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (process.env.GITHUB_ACTIONS === "true" ? "/observatorio-beija-flor" : "");

const nextConfig: NextConfig = {
  output: "export", 
  basePath,
  trailingSlash: true, 
  images: { unoptimized: true }, 
  env: { NEXT_PUBLIC_BASE_PATH: basePath }, 

  experimental: {
    agentFeedback: true,
  },
  // cacheComponents e partialPrefetching foram removidos:
  // são incompatíveis com output: "export".
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
