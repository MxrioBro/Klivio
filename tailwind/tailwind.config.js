/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0a",
        paper: "#fafafa",
        mute: "#a3a3a3",
        line: "#262626",
        panel: "#141414",
      },
      fontFamily: {
        sans: ["Montserrat", "sans-serif"],
        glitch: ['"Rubik Glitch"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
