import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        sand: {
          DEFAULT: "#EAE5DC",
          dark: "#DFD8CC",
        },
        cream: {
          DEFAULT: "#F5F1EA",
          light: "#FAF7F2",
          dark: "#EDE7DC",
        },
        stone: {
          DEFAULT: "#D6CFC3",
          light: "#E2DCD1",
          dark: "#C4BCAF",
        },
        charcoal: {
          DEFAULT: "#252722",
          surface: "#2B2D27",
          muted: "#353830",
          deep: "#1D1E1A",
        },
        olive: {
          DEFAULT: "#57554B",
          muted: "#666459",
          dark: "#45433B",
        },
        terracotta: {
          DEFAULT: "#8E563B",
          hover: "#7A4830",
          soft: "#A66B4F",
          light: "#F3EBE6",
          "on-dark": "#C98A6B",
        },
        warmgrey: {
          DEFAULT: "#CFC8BC",
          muted: "#C4BCAF",
          "dark-muted": "#A69F93",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "Instrument Sans",
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
        mono: [
          "var(--font-mono)",
          "JetBrains Mono",
          "SF Mono",
          "Menlo",
          "Consolas",
          "monospace",
        ],
      },
      boxShadow: {
        "editorial-sm": "0 1px 2px rgba(37, 39, 34, 0.05)",
        "editorial-card": "0 8px 24px rgba(37, 39, 34, 0.06)",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
