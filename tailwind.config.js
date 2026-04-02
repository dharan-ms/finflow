/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
        script: ['Great Vibes', 'cursive'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        brand: {
          50: '#f7f2ff',
          100: '#ecdfff',
          200: '#d9bfff',
          300: '#bf93ff',
          400: '#ab6dff',
          500: '#9747ff',
          600: '#7f2dff',
          700: '#6620d4',
          800: '#4d19a0',
          900: '#321265',
        },
        surface: {
          light: '#f6f5fb',
          dark: '#000000',
        },
      },
      boxShadow: {
        card: '0 8px 30px rgba(22, 14, 56, 0.08)',
        'card-dark': '0 12px 40px rgba(124, 58, 237, 0.25)',
        glow: '0 0 34px rgba(151, 71, 255, 0.35)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease forwards',
        'slide-up': 'slideUp 0.4s ease forwards',
        'scale-in': 'scaleIn 0.3s ease forwards',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        scaleIn: { from: { opacity: '0', transform: 'scale(0.95)' }, to: { opacity: '1', transform: 'scale(1)' } },
      },
    },
  },
  plugins: [],
}
