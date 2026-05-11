/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkteal: '#1A3A3A',
        sunset: '#F58220',
        gold: '#FFD700',
        aeroblue: '#1E3A5F',
        darkbg: '#0F172A',
      },
      fontFamily: {
        serif: ['Outfit', 'sans-serif'],
        sans: ['"Space Grotesk"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
