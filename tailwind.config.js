/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{html,js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        pop: ["Poppins", "sans-serif"],
        luxury: ["Great Vibes", "cursive"],
        inter: ["Inter", "Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
        ballet: ["Ballet", "cursive"],
        helvetica: ["Helvetica Neue", "sans-serif"],
        ahganirya: ["Ahganirya", "serif"],
        aboreto: ["Aboreto", "serif"], 
        aeonik: ["Inter", "sans-serif"], 
      },
      letterSpacing: {
        tightCustom: "-4%", // existing
        tighter6: "-0.06em", // <-- ADD THIS for -6%
      },
      
    },
  },
  plugins: [],
};
