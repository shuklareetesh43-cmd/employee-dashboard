module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"] ,
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef6ff",
          100: "#d9eaff",
          200: "#b8d6ff",
          300: "#8cb9ff",
          400: "#5d93ff",
          500: "#3c6fff",
          600: "#2d52f4",
          700: "#2340c2",
          800: "#1f3797",
          900: "#1d3278"
        },
        slateDark: "#0f172a"
      },
      boxShadow: {
        soft: "0 10px 30px rgba(15, 23, 42, 0.12)",
        lift: "0 14px 34px rgba(15, 23, 42, 0.18)"
      }
    },
  },
  plugins: [],
};
