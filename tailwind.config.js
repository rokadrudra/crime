/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gov: {
          blue: {
            50: '#f0f4f9',
            100: '#dbe5f2',
            200: '#bcd0e6',
            300: '#8eafd6',
            400: '#5a87c0',
            500: '#3866a3',
            600: '#284f85',
            700: '#21406c',
            800: '#1d375a',
            900: '#1a304e',
            950: '#0f1d31', // KSP Deep Navy
          },
          gold: {
            50: '#fdfbeb',
            100: '#fbf5c8',
            200: '#f6ea8e',
            300: '#eed64d',
            400: '#e4bd20',
            500: '#cca115', // Emblem Gold
            600: '#b08110',
            700: '#8d5f10',
            800: '#734c13',
            900: '#634015',
            950: '#3a2107',
          },
          saffron: {
            50: '#fff7ed',
            100: '#ffecd5',
            200: '#ffd6aa',
            300: '#ffb573',
            400: '#ff8a38',
            500: '#ff620a', // Saffron
            600: '#f04306',
            700: '#c72e07',
            800: '#9e240c',
            900: '#7f210d',
          },
          green: {
            50: '#f0fdf4',
            100: '#dcfce7',
            200: '#bbf7d0',
            300: '#86efac',
            400: '#4ade80',
            500: '#22c55e',
            600: '#16a34a',
            700: '#15803d', // Ashoka Green
            800: '#166534',
            900: '#14532d',
          },
          text: {
            primary: '#111827', // dark slate
            secondary: '#4b5563', // gray
            muted: '#9ca3af',
          },
          bg: {
            light: '#f8fafc', // slate-50
            card: '#ffffff',
            border: '#e2e8f0', // slate-200
          }
        }
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
