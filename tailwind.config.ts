import type { Config } from "tailwindcss";

/**
 * Colour tokens are CSS variables (see globals.css) so light / dark mode switch automatically.
 * Brand palette (see globals.css): deep teal primary, soft sage and mist tints, buttery yellow accent.
 * `brass` is the single thin accent rule.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", md: "2rem" }, screens: { "2xl": "1240px" } },
    extend: {
      borderRadius: { sm: "0.5rem" },
      colors: {
        brass: "#E3BE62",
        primary: { DEFAULT: "rgb(var(--primary) / <alpha-value>)", hover: "rgb(var(--primary-hover) / <alpha-value>)" },
        "on-primary": "rgb(var(--on-primary) / <alpha-value>)",
        yellow: "#F7E0A7",
        mist: "rgb(var(--mist) / <alpha-value>)",
        footer: "rgb(var(--footer) / <alpha-value>)",
        "on-footer": "rgb(var(--on-footer) / <alpha-value>)",
        sage: "rgb(var(--sage) / <alpha-value>)",
        butter: "rgb(var(--butter) / <alpha-value>)",
        bg: "rgb(var(--bg) / <alpha-value>)",
        band: "rgb(var(--band) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        body: "rgb(var(--body) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
