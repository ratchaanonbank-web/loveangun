import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mali: ["'Mali'", "'Prompt'", "sans-serif"],
        prompt: ["'Prompt'", "sans-serif"],
      },
      colors: {
        pastel: {
          cream: "#FFFDF9",
          blush: "#FFF4F7",
          softPink: "#FFE5EE",
          pink: "#FFC2D4",
          rose: "#FF8FAB",
          deepRose: "#FB6F92",
          berry: "#6D3B52",
          mutedBerry: "#9A6B80",
        },
      },
      boxShadow: {
        sweet: "0 12px 36px -8px rgba(251, 111, 146, 0.22)",
        card: "0 20px 50px -12px rgba(255, 143, 171, 0.28)",
        button: "0 8px 20px -4px rgba(251, 111, 146, 0.4)",
      },
    },
  },
  plugins: [],
};

export default config;
