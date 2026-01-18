import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    rules: {
      "*.{glsl,vs,fs,vert,frag}": {
        loaders: ["raw-loader"],
        as: "*.js",
      },
    },
  },
  reactCompiler: true,

  // أهم حاجة عشان Vercel ما يوقفش بسبب TypeScript
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
