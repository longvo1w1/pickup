import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#111412",
        muted: "#66716c",
        line: "#dfe7e1",
        paper: "#fbfcf9",
        mint: "#13a673",
        coral: "#f2695c",
        gold: "#d4a017"
      },
      boxShadow: {
        soft: "0 20px 60px rgba(21, 38, 30, 0.10)",
        card: "0 12px 34px rgba(21, 38, 30, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
