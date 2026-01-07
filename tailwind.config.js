/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          luxury: {
            gold: '#D4AF37', // Oro clásico
            black: '#1A1A1A', // Negro profundo
            cream: '#F9F8F6', // Un crema más moderno (menos amarillento que el F5F5DC)
            charcoal: '#333333',
            sand: '#E5E1DA', // Color arena para fondos sutiles
          }
        },
        fontFamily: {
          // 'Cormorant Garamond' es la tipografía de lujo por excelencia
          serif: ['Cormorant Garamond', 'serif'], 
          // 'Inter' es la tipografía más limpia para lectura técnica/precios
          sans: ['Inter', 'sans-serif'],
        }
      },
    },
    plugins: [],
  }