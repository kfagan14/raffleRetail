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
        background: "var(--background)",
        foreground: "var(--foreground)",
        navy: {
          DEFAULT: "#1E3A5F",
          light: "#3B6B9C",
          dark: "#152B47",
        },
        orange: {
          DEFAULT: "#E8772E",
          hover: "#D4631A",
          light: "#FDF2E9",
        },
        success: "#2D8B4E",
        warning: "#E5A030",
        danger: "#DC3545",
        slate: {
          text: "#64748B",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
