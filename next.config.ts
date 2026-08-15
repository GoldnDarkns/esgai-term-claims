import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  // Cloud / forwarded previews hit /_next from a non-localhost origin.
  // Without this, Next.js 16 returns 403 on JS chunks and the page stays black.
  allowedDevOrigins: [
    "127.0.0.1",
    "172.30.0.2",
    "*.localhost",
    "*.cursor.sh",
    "*.cursor.com",
    "*.cursorusercontent.com",
  ],
};

export default nextConfig;
