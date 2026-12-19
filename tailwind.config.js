/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#11110f',
        surface: '#171714',
        surfaceAlt: '#1e1e1a',
        bone: '#f0efe9',
        ash: '#a7a69d',
        copper: '#c87d4b',
        sand: '#d4a96a',
        line: '#2e2e28',
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        mono: ['DM Mono', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
