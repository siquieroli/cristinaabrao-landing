import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // O português fica em "/", servido por app/[idioma]. Inglês em /en e francês em /fr.
  rewrites: async () => [{ source: "/", destination: "/pt" }],
  redirects: async () => [{ source: "/pt", destination: "/", permanent: true }],
  // As fotos do painel chegam por Server Action, já reduzidas no navegador.
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
};

export default nextConfig;
