/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#05040A',
          900: '#09070F',
          850: '#100C1A',
          800: '#171124',
          700: '#211832',
        },
        aurora: {
          rose: '#F472B6',
          orchid: '#C084FC',
          violet: '#A78BFA',
          cyan: '#67E8F9',
          pearl: '#FDE7F3',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      animation: {
        'mesh-slow': 'meshFloat 22s ease-in-out infinite',
        'mesh-reverse': 'meshFloatReverse 28s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3.2s ease-in-out infinite',
        'spin-slow': 'spin 32s linear infinite',
        twinkle: 'twinkle 4.5s ease-in-out infinite',
      },
      keyframes: {
        meshFloat: {
          '0%, 100%': { transform: 'translate3d(0%, 0%, 0) scale(1)' },
          '33%': { transform: 'translate3d(6%, -7%, 0) scale(1.08)' },
          '66%': { transform: 'translate3d(-5%, 5%, 0) scale(0.95)' },
        },
        meshFloatReverse: {
          '0%, 100%': { transform: 'translate3d(0%, 0%, 0) scale(1)' },
          '40%': { transform: 'translate3d(-6%, 6%, 0) scale(1.09)' },
          '75%': { transform: 'translate3d(5%, -5%, 0) scale(0.94)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.22)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.25', transform: 'scale(0.85)' },
          '50%': { opacity: '0.95', transform: 'scale(1.25)' },
        },
      },
    },
  },
  plugins: [],
}
