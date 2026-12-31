import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Standalone web copies of decks, served from public/<folder>/index.html:
  // /partners = Kingsday 2027 partner deck, /CCRecordspitchdeck = CC Sounds pitch deck for producers,
  // /kingsdaylocation = Kingsday 2027 deck for location owners, /KingsdayCCxJD = Kingsday 2027 proposal for JD Sports.
  async rewrites() {
    return [
      { source: "/partners", destination: "/partners/index.html" },
      { source: "/CCRecordspitchdeck", destination: "/CCRecordspitchdeck/index.html" },
      { source: "/kingsdaylocation", destination: "/kingsdaylocation/index.html" },
      { source: "/KingsdayCCxJD", destination: "/KingsdayCCxJD/index.html" },
    ];
  },
};

export default nextConfig;
