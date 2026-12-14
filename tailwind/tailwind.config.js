/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ["./index.html"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
      },
      colors: {
        brand: {
          dark: '#0f172a',
          accent: '#10b981',
          accentHover: '#059669',
        },
      },
    },
  },
  plugins: [],
};
