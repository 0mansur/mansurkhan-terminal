import type { Config } from "tailwindcss";

// Tailwind v4 uses CSS variables primarily, but we include this to satisfy constraints 
// and define custom animations if any plugins require standard config.
const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        matrix: {
          green: "#00FF41",
          dark: "#003B00",
        },
        terminal: {
          black: "#0D0208",
          green: "#00FF41",
          dim: "#008F11",
        },
      },
      animation: {
        blink: "blink 1s step-end infinite",
        scanline: "scanline 10s linear infinite",
        glitch: "glitch 0.3s cubic-bezier(.25,.46,.45,.94) both infinite",
      },
      keyframes: {
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
