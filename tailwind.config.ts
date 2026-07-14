import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // TRIQI-EDUCATION brand — navy + gold (sampled from the logo)
        triqi: {
          navy: "#16273D", // deep background navy
          "navy-800": "#1C324D",
          "navy-700": "#243C56", // logo hexagon fill
          "navy-600": "#33507031",
          gold: "#DDB448", // primary gold
          "gold-bright": "#EAC85F",
          "gold-pale": "#EAD79D",
          "gold-dark": "#B8912F",
          cream: "#FBF7EC", // warm light section background
          "cream-200": "#F3ECD9",
          ink: "#16273D", // primary text
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-poppins)", "var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        // Gold shimmer for headings/CTAs on dark surfaces
        "gold-flow": "linear-gradient(135deg, #EAD79D 0%, #DDB448 45%, #B8912F 100%)",
        // Deep navy hero backdrop
        "navy-deep": "linear-gradient(160deg, #16273D 0%, #243C56 60%, #1C324D 100%)",
        // Subtle warm section wash
        "warm-wash": "linear-gradient(135deg, #FBF7EC 0%, #F3ECD9 100%)",
      },
      boxShadow: {
        soft: "0 14px 44px -14px rgba(22, 39, 61, 0.35)",
        card: "0 6px 26px -10px rgba(22, 39, 61, 0.20)",
        gold: "0 10px 30px -10px rgba(221, 180, 72, 0.55)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
