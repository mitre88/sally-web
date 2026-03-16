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
        sage: {
          50: "#f4f7f3",
          100: "#e6ede4",
          200: "#cddbc9",
          300: "#a8bfa3",
          400: "#8FAE8B",
          500: "#6a9166",
          600: "#537551",
          700: "#435e42",
          800: "#374c36",
          900: "#2e3f2d",
        },
        mint: {
          100: "#e8f5ee",
          200: "#c8e9d7",
          300: "#A8D5BA",
          400: "#7cbfa0",
          500: "#55a883",
        },
        cream: {
          50: "#FAFAF8",
          100: "#F5F5F2",
          200: "#EEEDE9",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Display",
          "SF Pro Text",
          "Inter",
          "system-ui",
          "sans-serif",
        ],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};

export default config;
