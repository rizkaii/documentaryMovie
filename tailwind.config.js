/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { ink: '#0a0809', wine: '#2b0d13', ember: '#d4572f', gold: '#e6b36a', bone: '#f0e8d8', teal: '#123436' },
    fontFamily: { display: ['"Cormorant Garamond"', 'serif'], hand: ['"Nanum Pen Script"', 'cursive'], sans: ['"DM Sans"', 'sans-serif'] },
  } },
  plugins: [],
}
