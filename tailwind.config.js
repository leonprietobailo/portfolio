/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#000000',
        surface: '#0A0A0A',
        surfaceLight: '#111111',
        primary: '#FFFFFF',
        secondary: '#888888',
        accent: '#00E5FF',
        accentDark: '#0055FF',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(0, 229, 255, 0.15)',
        'glow-strong': '0 0 20px rgba(0, 229, 255, 0.4)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
    container: { center: true, padding: '1rem' }
  },
  plugins: [],
}