// Publicação na Cloudflare: `npx cf deploy .` (o que não é do site fica no .assetsignore).
export default {
  worker: {
    name: "jean-aniceto",
    compatibilityDate: "2026-12-16",
    assets: { notFoundHandling: "404-page" },
    domains: ["janiceto.com.br"],
  },
};
