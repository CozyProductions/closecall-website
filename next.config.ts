import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // /partners serves the standalone web copy of the Kingsday 2027 partner deck (public/partners/index.html).
  async rewrites() {
    return [{ source: "/partners", destination: "/partners/index.html" }];
  },
};

export default nextConfig;
