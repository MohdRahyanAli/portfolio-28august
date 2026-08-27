/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F6EFDD',
          dark: '#EFE5CE',
          light: '#FAF6ED'
        },
        surface: {
          DEFAULT: '#FBF7EE',
          hover: '#FFFDF9',
          border: 'rgba(33, 29, 23, 0.12)'
        },
        ink: {
          DEFAULT: '#211D17',
          muted: '#3D362C',
          soft: '#595044'
        },
        warmgrey: {
          DEFAULT: '#6E655C',
          light: '#8E8479',
          dark: '#544D45'
        },
        honey: {
          DEFAULT: '#E3A857',
          hover: '#D49540',
          light: '#F5D59E',
          soft: 'rgba(227, 168, 87, 0.15)',
          glow: 'rgba(227, 168, 87, 0.35)'
        },
        clay: {
          DEFAULT: '#8A5A34',
          dark: '#6E4525',
          light: '#A87248',
          soft: 'rgba(138, 90, 52, 0.1)'
        }
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'soft': '0 10px 30px -5px rgba(33, 29, 23, 0.05), 0 2px 6px -1px rgba(33, 29, 23, 0.03)',
        'honey': '0 0 25px -5px rgba(227, 168, 87, 0.3)',
        'card-hover': '0 20px 40px -15px rgba(33, 29, 23, 0.08), 0 0 15px -3px rgba(227, 168, 87, 0.2)',
      },
      animation: {
        'marquee': 'marquee 35s linear infinite',
        'marquee-fast': 'marquee 20s linear infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(0.98)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      }
    },
  },
  plugins: [],
}
