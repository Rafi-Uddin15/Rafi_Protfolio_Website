import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site moved to rafi-uddin.vercel.app; old links forward there, path included.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "rafi-uddin-portfolio.vercel.app" }],
        destination: "https://rafi-uddin.vercel.app/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
