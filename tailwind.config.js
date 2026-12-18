/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#F2FAF3',
          100: '#E8F7E9', // Light green requested
          200: '#C7EDCB',
          300: '#9CE0A4',
          400: '#52C263',
          500: '#168A45', // Primary green requested
          600: '#127339',
          700: '#0E5C2D',
          800: '#0C4924',
          900: '#17251B', // Dark text requested
        },
        surface: {
          DEFAULT: '#FFFFFF',
          subtle: '#F9FCFA',
          border: '#E2EFE4',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'soft-xs': '0 1px 3px rgba(22, 138, 69, 0.04), 0 1px 2px rgba(0, 0, 0, 0.02)',
        'soft-sm': '0 2px 8px -1px rgba(22, 138, 69, 0.06), 0 1px 3px -1px rgba(0, 0, 0, 0.04)',
        'soft': '0 8px 24px -4px rgba(22, 138, 69, 0.08), 0 2px 6px -1px rgba(0, 0, 0, 0.03)',
        'soft-lg': '0 16px 36px -6px rgba(22, 138, 69, 0.12), 0 4px 12px -2px rgba(0, 0, 0, 0.04)',
        'soft-xl': '0 24px 48px -12px rgba(22, 138, 69, 0.16)',
        'glow-green': '0 0 25px -3px rgba(22, 138, 69, 0.25)',
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'float-delayed': 'floatDelayed 7s ease-in-out infinite',
        'laser-scan': 'laserScan 3s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        floatDelayed: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(8px)' },
        },
        laserScan: {
          '0%, 100%': { top: '8%', opacity: '0.2' },
          '50%': { top: '85%', opacity: '0.9' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.02)' },
        },
      },
    },
  },
  plugins: [],
}
