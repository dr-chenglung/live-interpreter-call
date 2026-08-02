import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  serverExternalPackages: ["@livekit/rtc-node", "ws"],
  // Allow accessing the dev server from other devices (e.g. testing on a
  // phone) via this machine's LAN/public IP instead of localhost. Set
  // ALLOWED_DEV_ORIGIN in .env.local; the value is machine-specific so it's
  // not committed.
  allowedDevOrigins: process.env.ALLOWED_DEV_ORIGIN
    ? [process.env.ALLOWED_DEV_ORIGIN]
    : undefined,
};

export default nextConfig;
