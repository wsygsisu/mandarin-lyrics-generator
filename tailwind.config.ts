import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Forest theme: wood-brown accents and moss-green highlights
        wood: { 300: "#dbb07e", 400: "#c9955f" },
        moss: { 400: "#7fa865", 500: "#5f8a4a" },
      },
    },
  },
  plugins: [],
};

export default config;
