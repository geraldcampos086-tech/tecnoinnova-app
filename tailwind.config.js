/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1e3a5f',
        secondary: '#2c5282',
        accent: '#4299e1',
        success: '#48bb78',
        warning: '#ed8936',
        danger: '#f56565',
        dark: '#1a202c',
      }
    },
  },
  plugins: [],
}
