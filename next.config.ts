import type { NextConfig } from "next";

// No GitHub Actions o site é publicado em https://jyagua.github.io/observatorio-beija-flor/
// (subcaminho = nome do repositório). Localmente (npm run dev) o basePath fica vazio.
const isGitHubPages = process.env.GITHUB_ACTIONS === "true";
const basePath = isGitHubPages ? "/observatorio-beija-flor" : "";

const nextConfig: NextConfig = {
  output: "export", // gera arquivos estáticos na pasta out/ (exigido pelo GitHub Pages)
  basePath,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath }, // usado em lib/images.js
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  // cacheComponents e partialPrefetching foram removidos: são incompatíveis com output: "export"
  // ("PPR cannot be enabled in export mode") e o site não usa "use cache" nem Suspense.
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
