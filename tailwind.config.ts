import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        space: {
          DEFAULT: "#020b06",
          card: "#0a1f13",
        },
        cyan: {
          accent: "#39ff88",
        },
        blue: {
          accent: "#1f8f4e",
        },
      },
      fontFamily: {
        display: ["var(--font-nunito)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
