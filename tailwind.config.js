/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      },
      colors: {
        brand: {
          purple: '#7c3aed',
          violet: '#5b21b6',
          pink: '#ec4899',
        },
        answer: {
          red:    '#e53e3e',
          blue:   '#3182ce',
          yellow: '#d69e2e',
          green:  '#38a169',
        },
      },
      animation: {
        'pulse-ring': 'pulse-ring 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-up':   'slide-up 0.4s ease-out forwards',
        'pop-in':     'pop-in 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'fade-in':    'fade-in 0.5s ease-out forwards',
        'confetti':   'confetti 1s ease-out forwards',
        'count-up':   'count-up 0.6s ease-out forwards',
      },
      keyframes: {
        'pulse-ring': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '.5' },
        },
        'slide-up': {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'pop-in': {
          from: { opacity: '0', transform: 'scale(0.8)' },
          to:   { opacity: '1', transform: 'scale(1)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        'count-up': {
          from: { transform: 'scale(1.5)', opacity: '0' },
          to:   { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
