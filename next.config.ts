import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    useLightningcss: true,
    // disables light-dark() polyfill of lightningcss which is broken
    // https://github.com/porsche-design-system/porsche-design-system/issues/4257
    lightningCssFeatures: {
      exclude: ["light-dark"],
    },
  } as NextConfig["experimental"],
};

export default nextConfig;
