import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-clash)", "sans-serif"],
        body: ["var(--font-satoshi)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      colors: {
        accent: {
          DEFAULT: "#FF6B35",
          light: "#FF8F65",
          dark: "#E5531F",
        },
        teal: { DEFAULT: "#4ECDC4" },
        gold: { DEFAULT: "#FFE66D" },
      },
      animation: {
        "blob-morph": "blobMorph 8s ease-in-out infinite",
        "float": "float 4s ease-in-out infinite",
        "glow-pulse": "glowPulse 2s ease-in-out infinite",
        "gradient-x": "gradientX 6s ease infinite",
        "cursor-glow": "cursorGlow 0.15s ease-out",
        "spin-slow": "spin 12s linear infinite",
      },
      keyframes: {
        blobMorph: {
          "0%,100%": { borderRadius: "60% 40% 55% 45% / 50% 60% 40% 50%" },
          "33%": { borderRadius: "40% 60% 45% 55% / 60% 40% 60% 40%" },
          "66%": { borderRadius: "55% 45% 60% 40% / 45% 55% 45% 55%" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        glowPulse: {
          "0%,100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(1.3)" },
        },
        gradientX: {
          "0%,100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      backgroundSize: { "300%": "300%" },
      screens: {
        xs: "480px",
        "3xl": "1920px",
        "4xl": "2560px",
      },
      boxShadow: {
        "glow-accent": "0 0 40px rgba(255, 107, 53, 0.35)",
        "glow-teal": "0 0 40px rgba(78, 205, 196, 0.35)",
        "card-hover": "0 20px 60px rgba(0,0,0,0.15), 0 0 0 1px rgba(255,107,53,0.2)",
      },
    },
  },
  plugins: [],
};

export default config;
