/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        'islamic-green': '#065f46',
        'islamic-gold': '#d4af37',
        'islamic-night': '#0b1220'
      },
      boxShadow: { 'gold-soft': '0 10px 25px rgba(212,175,55,0.15)' },
      borderRadius: { 'xl2': '1.25rem' }
    },
  },
  plugins: [],
}