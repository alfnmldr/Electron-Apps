/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/index.html",
    "./assets/**/*.{html,js}",
    "./*.{html,js}",
  ],
  theme: {
    extend: {
      fontFamily:{
        poppins:['"Poppins"', 'arial'],
      },
    },
  },
  plugins: [],
};
