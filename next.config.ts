import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // the fund tracker was FundLens; keep old case-study links working
    return [{ source: "/work/fundlens", destination: "/work/investoptics", permanent: true }];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
