/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cream': '#F5F0E8',
        'warm-white': '#FAF8F4',
        'charcoal': '#1A1714',
        'espresso': '#2D2318',
        'walnut': '#5C3D2E',
        'gold': '#C9A96E',
        'gold-light': '#E8D5B0',
        'sage': '#8B9E7A',
        'stone': '#9E9187',
      },
      fontFamily: {
        'display': ['Cormorant Garamond', 'serif'],
        'sans': ['Inter', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      letterSpacing: {
        'ultra': '0.3em',
        'widest': '0.25em',
      }
    },
  },
  plugins: [],
}
