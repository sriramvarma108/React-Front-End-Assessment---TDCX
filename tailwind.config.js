/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    colors: {
      primary: "#5285EC",
      bodyBackground: "#F4F4F6",
      background: "#FFFFFF",
      componentBackground: "#D9DFEB",
      textPrimary: "#537178",
      textSecondary: "#8F9EA2",
      placeholder: "#7A7D7E",
      borderColor: "#E8E8E8",
      textWhite: "#FFFFFF",
    },
    extend: {
      borderRadius: {
        component: "8px",
        layout: "12px",
      },
      boxShadow: {
        default: "0px 3px 6px #00000029",
        base: "0px 3px 6px #0000000A",
        normal: "0px 3px 6px #00000014",
      },
      fontFamily: {
        primary: ["Montserrat", "sans-serif"],
      },
    },
  },
  plugins: [],
};
