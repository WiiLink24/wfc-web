/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./templates/**/*.html", "./static/js/**/*.js", "!./static/js/globe.bundle.js", "./routes/**/*.py"],
  theme: { extend: {} },
  plugins: [],
};
