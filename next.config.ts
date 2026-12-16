import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Standalone web copies of decks, served from public/<folder>/index.html:
  // /partners = Kingsday 2027 partner deck, /CCRecordspitchdeck = CC Sounds pitch deck for producers.
  async rewrites() {
    return [
      { source: "/partners", destination: "/partners/index.html" },
      { source: "/CCRecordspitchdeck", destination: "/CCRecordspitchdeck/index.html" },
    ];
  },
};

export default nextConfig;
