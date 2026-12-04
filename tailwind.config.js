/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: "class",
    content: [
        "./*.html",
        "./js/**/*.js"
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ["Montserrat", "system-ui", "-apple-system", "sans-serif"],
            },
            colors: {
                sedc: {
                    navy: "#0A1931",
                    blue: "#004DC2",
                    green: "#5DB922",
                },
            },
        },
    },
    plugins: [],
};