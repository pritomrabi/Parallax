
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      container: {
        center: true,
        width:1536,
      },
      colors: {
        primary: "#222222",
        secandari: "#7A7A7A",
        brand: "#32375C",
        navegrey: "#244255",
      },
      fontFamily: {
        nunitoFont: ["Nunito", "sans-serif"],
        poppins:["Poppins", "sans-serif"],
        Montserrat:["Montserrat", "sans-serif"],
        Raleway:["Raleway", "sans-serif"],
        Opensans:["Open Sans", "sans-serif"]
      },
    },
  },
  plugins: [],
};
