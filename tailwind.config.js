/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./*.{js,ts,jsx,tsx}" // Catch App.tsx in root
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#8C0303',
          hover: '#590202', // Darker shade found in code
        },
        secondary: '#590202',
        dark: {
          DEFAULT: '#0D0000',
          card: '#260101',
        },
        surface: '#260101',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        rainbow: 'rainbow 2s infinite linear',
      },
      keyframes: {
        rainbow: {
          '0%': { backgroundPosition: '0%' },
          '100%': { backgroundPosition: '200%' },
        }
      }
    },
  },
  plugins: [],
}
