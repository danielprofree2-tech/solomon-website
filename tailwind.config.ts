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
        lemon: "#FBDE68",
        sunshine: "#FBD457",
        lime: "#E6DE86",
        chartreuse: "#DFE060",
        pistachio: "#D8DEB4",
        sage: "#B6C5A1",
        grass: "#9EBE79",
        forest: "#5E9368",
        hunter: "#2E5443",
        midnight: "#143124",
        ivory: "#FAF9F4",
        cream: "#FFFDF7",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
