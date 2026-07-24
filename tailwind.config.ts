import type { Config } from "tailwindcss";

/**
 * Brand tokens live here. To re-skin the site, edit the color values below and
 * the CSS variables in app/globals.css. Everything else references these tokens.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          // Deep primary blue
          blue: "#1E3A8A",
          // Accent / link blue
          accent: "#2563EB",
          // Highlight green
          green: "#10B981",
          // Near-black body text
          ink: "#0F172A",
          // Secondary gray text
          slate: "#64748B",
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(15, 23, 42, 0.15)",
        "soft-lg": "0 24px 60px -20px rgba(15, 23, 42, 0.25)",
      },
      maxWidth: {
        content: "1200px",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        blob: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(30px, -30px) scale(1.1)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.95)" },
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        blob: "blob 18s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
