/** @type {import('tailwindcss').Config} */
import defaultTheme from 'tailwindcss/defaultTheme';

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary:    "#4F46E5",
        secondary:  "#F28D35",
        analogous:  "#6A44F2",
        analogous2: "#1CBDDD",
        interstellar:"#4DCA79",
      },
      fontFamily: {
        inter: ["Inter", ...defaultTheme.fontFamily.sans],
        lato: ["Lato", ...defaultTheme.fontFamily.sans],
      },
    },
  },
  plugins: [],
};
