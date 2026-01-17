/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './**/*.{html,js}'], // Pastikan ini mengarah ke file index.html Anda
  theme: {
    extend: {
      colors: {
        dark: '#0f172a',
        primary: '#0ea5e9',
        secondary: '#6366f1',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
