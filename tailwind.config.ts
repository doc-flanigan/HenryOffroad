import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1rem", lg: "2rem" },
      screens: { "2xl": "1280px" },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Impact", "sans-serif"],
      },
      colors: {
        ink: {
          950: "#070707",
          900: "#0c0c0d",
          850: "#111113",
          800: "#16171a",
          700: "#1f2125",
          600: "#2a2c31",
        },
        ember: {
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#ea580c",
          700: "#c2410c",
        },
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        "topo":
          "radial-gradient(circle at 20% 30%, rgba(245,158,11,0.08), transparent 40%), radial-gradient(circle at 80% 70%, rgba(234,88,12,0.06), transparent 45%)",
        "hero-fade":
          "linear-gradient(180deg, rgba(7,7,7,0.0) 0%, rgba(7,7,7,0.6) 60%, rgba(7,7,7,1) 100%)",
      },
      backgroundSize: {
        "grid-32": "32px 32px",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        flicker: {
          "0%, 100%": { opacity: "1" },
          "45%": { opacity: "0.85" },
          "50%": { opacity: "0.6" },
          "55%": { opacity: "0.95" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "fade-up": "fade-up 0.6s ease-out both",
        flicker: "flicker 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
