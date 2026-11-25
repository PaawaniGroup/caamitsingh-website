import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

/** @param {string} phase */
const config = (phase) => ({
  reactStrictMode: true,
  poweredByHeader: false,
  // Dev uses its own folder so `next build` / `next start` can't overwrite it and kill `next dev`.
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
});

export default config;
