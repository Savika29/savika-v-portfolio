/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          dark: '#050816',
          darker: '#03050c',
          light: '#f8fafc',
          lightCard: '#ffffff',
        },
        electric: {
          blue: '#38BDF8',
          cyan: '#22D3EE',
          purple: '#8B5CF6',
          indigo: '#6366F1',
        },
        surface: {
          glass: 'rgba(15, 23, 42, 0.65)',
          glassBorder: 'rgba(56, 189, 248, 0.15)',
          glassHover: 'rgba(30, 41, 59, 0.8)',
          glassLight: 'rgba(255, 255, 255, 0.75)',
          glassBorderLight: 'rgba(203, 213, 225, 0.6)',
        }
      },
      fontFamily: {
        space: ['"Space Grotesk"', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        'neon-blue': '0 0 25px -5px rgba(56, 189, 248, 0.35), 0 0 10px -5px rgba(56, 189, 248, 0.2)',
        'neon-purple': '0 0 25px -5px rgba(139, 92, 246, 0.35), 0 0 10px -5px rgba(139, 92, 246, 0.2)',
        'neon-cyan': '0 0 25px -5px rgba(34, 211, 238, 0.4), 0 0 10px -5px rgba(34, 211, 238, 0.25)',
        'glass-card': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      animation: {
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
        'border-beam': 'borderBeam 8s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        borderBeam: {
          '0%': { offsetDistance: '0%' },
          '100%': { offsetDistance: '100%' },
        }
      }
    },
  },
  plugins: [],
}
