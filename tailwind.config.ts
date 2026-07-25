import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#223750",
          deep: "#182839",
          light: "#33506F",
        },
        orange: {
          DEFAULT: "#E7621C",
          light: "#F0975C",
          soft: "#FCEADD",
        },
        steel: {
          DEFAULT: "#6F7C8D",
          light: "#DFDEE4",
          pale: "#F5F6F7",
        },
      },
      fontFamily: {
        display: ["var(--font-baloo)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "ridge": "url('/images/ridge.svg')",
      },
    },
  },
  plugins: [],
};
export default config;
