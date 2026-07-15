/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { ink: '#111508', 'ink-lowest': '#0c1005', 'ink-low': '#191d10', panel: '#1d2114', 'panel-high': '#272c1d', line: '#434933', mist: '#e1e5cf', muted: '#c3caac', lime: '#baf600', violet: '#7c3aed', danger: '#ffb4ab' },
      fontFamily: { display: ['Anybody', 'sans-serif'], sans: ['Hanken Grotesk', 'sans-serif'] },
    },
  },
  plugins: [],
}
