// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // 🎨 Giara Brand Colors
        giara: {
          green: "#08582D", // Primary deep green
          lightgreen: "#36A468", // Button green
          mint: "#E7F4ED", // Background tint
          black: "#000000", // Text black
          white: "#FFFFFF", // Background white
        },
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        poppins: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [],
};
