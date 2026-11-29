import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  serverExternalPackages: ["@livekit/rtc-node", "ws"],
  experimental: {
    // Do not keep the Turbopack cache in .next between `next dev` runs. The
    // saved cache went stale here more than once (after a folder rename, and
    // after the dev server was stopped mid-build) and then answered 404 for
    // /session/[id]/room until .next was deleted. Starting cold costs a few
    // seconds on the first page load.
    turbopackFileSystemCacheForDev: false,
  },
  // Allow accessing the dev server from other devices (e.g. testing on a
  // phone) via this machine's LAN/public IP instead of localhost. Set
  // ALLOWED_DEV_ORIGIN in .env.local (comma-separated, wildcards allowed,
  // e.g. "163.18.23.120,*.trycloudflare.com"); the value is machine-specific
  // so it's not committed.
  allowedDevOrigins: process.env.ALLOWED_DEV_ORIGIN
    ? process.env.ALLOWED_DEV_ORIGIN.split(",").map((s) => s.trim()).filter(Boolean)
    : undefined,
};

export default nextConfig;
