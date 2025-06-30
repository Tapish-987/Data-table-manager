/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // 👈 class-based dark mode
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
