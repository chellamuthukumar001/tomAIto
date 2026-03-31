/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        nature: {
          50: '#f1f8ee',
          100: '#ddeed4',
          500: '#5c9944',
          700: '#467732',
          900: '#3a622a',
        },
        tomato: {
          light: '#ff8a80',
          main: '#ff5252',
          dark: '#d50000',
        }
      }
    },
  },
  plugins: [],
};
