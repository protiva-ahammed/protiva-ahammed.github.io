/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: 'class',
    content: ['./index.html', './src/**/*.{vue,js}'],
    theme: {
        extend: {
            colors: {
                // Protiva's brand purple (same as the original site)
                brand: {
                    DEFAULT: '#4305ba',
                    50: '#f3effd',
                    100: '#e6dcfb',
                    200: '#cbb8f6',
                    300: '#a98bef',
                    400: '#8a63e6',
                    500: '#6a35d6',
                    600: '#4305ba',
                    700: '#370497',
                    800: '#2a0373',
                    900: '#1d0250',
                },
                'logo-from': '#fa3205',
                'logo-to': '#5301c5',
            },
            fontFamily: {
                sans: ['Raleway', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
                mono: ['"Source Code Pro"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
                logo: ['"Reenie Beanie"', 'cursive'],
            },
        },
    },
    plugins: [],
}
