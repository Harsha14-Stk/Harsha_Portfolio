import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0a0c0d",
        panel: "#12161a",
        panel2: "#161b1f",
        border: "#232a2e",
        text: "#d8d4c8",
        textDim: "#7d8489",
        accent: "#ffb400",
        accentDim: "#8a6a2a",
        danger: "#ff5f56",
        ok: "#5fd97e",
      },
      fontFamily: {
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
        sans: ["var(--font-plex-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
