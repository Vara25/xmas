import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        porcelain: "#FAF8FF",
        cobalt: "#0037B0",
        "cobalt-bright": "#436CF5",
        "cobalt-deep": "#0C0E16",
        tangerine: "#FD761A",
        "tangerine-deep": "#9D4300",
        ruby: "#BA0035",
        "ruby-deep": "#8E0026",
        gold: "#F4C430",
      },
      fontFamily: {
        display: ["var(--font-abril)", "serif"],
        body: ["var(--font-nunito)", "sans-serif"],
        mono: ["var(--font-source-code)", "monospace"],
      },
      borderRadius: { squircle: "2rem" },
      boxShadow: {
        theater: "0 30px 80px -20px rgba(0,55,176,.35)",
        warm: "0 24px 60px -18px rgba(253,118,26,.45)",
        ruby: "0 24px 60px -18px rgba(186,0,53,.4)",
      },
    },
  },
  plugins: [],
};
export default config;
