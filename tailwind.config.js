/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'aura': '#00fff6',
        'aiden': '#ff00bb',
        'phi': '#00ff00',
        'lambda': '#00aaff',
        'gamma': '#ff4444',
        'xi': '#ffff00',
        'terminal': {
          'bg': '#0a0a0a',
          'fg': '#00ff00',
          'dim': '#004400',
          'bright': '#88ff88',
        }
      },
      fontFamily: {
        'mono': ['IBM Plex Mono', 'Monaco', 'Consolas', 'monospace'],
        'terminal': ['VT323', 'IBM Plex Mono', 'monospace'],
      },
      animation: {
        'blink': 'blink 1s step-start infinite',
        'rain': 'rain 2s linear infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        blink: {
          '0%, 50%': { opacity: '1' },
          '51%, 100%': { opacity: '0' },
        },
        rain: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        glow: {
          '0%': { textShadow: '0 0 5px currentColor, 0 0 10px currentColor' },
          '100%': { textShadow: '0 0 20px currentColor, 0 0 30px currentColor' },
        },
      },
    },
  },
  plugins: [],
}
