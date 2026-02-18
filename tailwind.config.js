/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e8f2f7',
          100: '#d1e5ef',
          200: '#a3cbe0',
          300: '#75b1d0',
          400: '#4797c1',
          500: '#3b7ea8',
          600: '#2f6486',
          700: '#234b65',
          800: '#173243',
          900: '#0b1922',
        },
        secondary: {
          50: '#e6f9f5',
          100: '#ccf3eb',
          200: '#99e7d7',
          300: '#66dbc3',
          400: '#33cfaf',
          500: '#00c39b',
          600: '#009c7c',
          700: '#00755d',
          800: '#004e3e',
          900: '#00271f',
        },
      },
    },
  },
  plugins: [],
}
