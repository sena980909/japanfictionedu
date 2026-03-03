/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sakura: {
          50: '#fff5f7',
          100: '#ffe4ea',
          200: '#ffb7c5',
          300: '#ff8fa3',
          400: '#ff6b84',
          500: '#e8455e',
          600: '#c73050',
          700: '#a0223e',
          800: '#7a1830',
          900: '#540f20',
        },
        parchment: {
          50: '#fef9f0',
          100: '#fdf0db',
          200: '#fae0b8',
          300: '#f5c985',
          400: '#efad52',
          500: '#e8922e',
        }
      },
      fontFamily: {
        jp: ['"Noto Serif JP"', '"Yu Mincho"', '"Hiragino Mincho ProN"', 'Georgia', 'serif'],
        sans: ['"Noto Sans KR"', '"Malgun Gothic"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'petal-fall': 'petalFall 6s ease-in-out infinite',
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
      },
      keyframes: {
        petalFall: {
          '0%': { transform: 'translateY(-10px) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '0.8' },
          '100%': { transform: 'translateY(100vh) rotate(720deg)', opacity: '0' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
