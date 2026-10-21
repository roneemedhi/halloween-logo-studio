/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          900: '#0a0a0b',
          800: '#121212',
          700: '#1a1a1d',
          600: '#222226',
          500: '#2a2a30',
          400: '#3a3a42',
        },
        neon: {
          500: '#a855f7',
          400: '#c084fc',
          300: '#d8b4fe',
          600: '#9333ea',
        },
        spook: {
          green: '#22c55e',
          amber: '#f59e0b',
          orange: '#f97316',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 24px rgba(168, 85, 247, 0.55), 0 0 48px rgba(168, 85, 247, 0.25)',
        innerline: 'inset 0 0 0 1px rgba(255,255,255,0.06)',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        drift: {
          '0%': { transform: 'translateY(0) translateX(0)', opacity: '0' },
          '10%': { opacity: '0.8' },
          '90%': { opacity: '0.6' },
          '100%': { transform: 'translateY(-120px) translateX(10px)', opacity: '0' },
        },
        batswarm: {
          '0%': { transform: 'translate(0,0) scale(1)', opacity: '0' },
          '20%': { opacity: '0.9' },
          '80%': { opacity: '0.7' },
          '100%': { transform: 'translate(40px,-80px) scale(0.6)', opacity: '0' },
        },
        sheen: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        confettiFall: {
          '0%': { transform: 'translateY(-10vh) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(110vh) rotate(720deg)', opacity: '0' },
        },
        pulseGlow: {
          '0%,100%': { filter: 'drop-shadow(0 0 4px rgba(168,85,247,0.6))' },
          '50%': { filter: 'drop-shadow(0 0 14px rgba(168,85,247,0.9))' },
        },
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        drift: 'drift 7s linear infinite',
        batswarm: 'batswarm 6s ease-in-out infinite',
        sheen: 'sheen 3s linear infinite',
        'confetti-fall': 'confettiFall 3.5s linear forwards',
        'pulse-glow': 'pulseGlow 2.4s ease-in-out infinite',
        'spin-slow': 'spinSlow 18s linear infinite',
      },
    },
  },
  plugins: [],
};
