import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        red: {
          DEFAULT: "#C62839",
          deep: "#A41D2D",
        },
        blush: "#F5E3E0",
        ivory: {
          DEFAULT: "#FFF8F2",
          2: "#FBF1E8",
        },
        charcoal: "#1F1F1F",
        taupe: "#B89A8A",
        gold: "#D8B26E",
        muted: "#6B5E55",
      },
      fontFamily: {
        bebas: ["Bebas Neue", "sans-serif"],
        dancing: ["Dancing Script", "cursive"],
        montserrat: ["Montserrat", "sans-serif"],
        poppins: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
