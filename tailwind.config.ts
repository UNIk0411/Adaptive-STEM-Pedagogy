import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#141414", // Netflix main background
        surface: "#181818", 
        highlight: "#e50914", // Netflix red
        highlightHover: "#f40612",
        textBase: "#ffffff",
        textMuted: "#a3a3a3", // Neutral gray
        borderSubtle: "#262626"
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
};
export default config;
