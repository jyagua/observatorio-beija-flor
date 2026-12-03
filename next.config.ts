import type { NextConfig } from "next";

// No GitHub Pages o site fica em https://jyagua.github.io/observatorio-beija-flor/
// (subcaminho = nome do repositório). O workflow informa o valor em NEXT_PUBLIC_BASE_PATH;
// se a variável não existir, usamos o nome do repositório quando estiver rodando no GitHub Actions.
// Localmente (npm run dev) o basePath fica vazio.
const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (process.env.GITHUB_ACTIONS === "true" ? "/observatorio-beija-flor" : "");

const nextConfig: NextConfig = {
  output: "export", // gera o site estático na pasta out/ (exigido pelo GitHub Pages)
  basePath,
  trailingSlash: true, // /biodiversidade/ funciona melhor no GitHub Pages
  images: { unoptimized: true }, // otimização de imagem precisa de servidor
  env: { NEXT_PUBLIC_BASE_PATH: basePath }, // lido por lib/asset.js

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
