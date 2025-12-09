/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'hector-blue': '#0066FF',
        'hector-purple': '#A300FF',
        'hector-pink': '#FF007A',
        'hector-black': '#000000',
        'hector-dark-grey': '#333333',
        'hector-light-grey': '#F7F7FA',
      },

      fontFamily: {
        'outfit': ['Outfit', 'sans-serif'],
      },

      /** ------------------------
       *  ADDING borderWidth: 3px
       * ------------------------ */
      borderWidth: {
        '3': '3px',
      },

      animation: {
        'float': 'float 3s ease-in-out infinite',
        'float-delayed': 'float-delayed 3s ease-in-out infinite 1.5s',
        'shimmer': 'shimmer 2s infinite linear',
        'spin': 'spin 1s linear infinite',
      },

      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'float-delayed': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        spin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
}
