/** @type {import('tailwindcss').Config} */
// Configuração do Tailwind CSS do projeto MeuBolso.
// Aqui fica a identidade visual: cores, fonte e sombras usadas em toda a interface.
const defaultTheme = require('tailwindcss/defaultTheme');

module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        // Cor principal da marca (verde MeuBolso)
        brand: {
          DEFAULT: '#0E6B57',
          light: '#14896F',
          dark: '#0B4A3D',
          soft: '#E3F2EE',
          accent: '#2BC79B',
          side: '#0B2A23',
          hover: '#17473B',
          card: '#123A30',
          muted: '#6F8F85',
          text: '#CFE3DC',
        },
        // Textos
        ink: {
          DEFAULT: '#14201C',
          soft: '#4A5A54',
          muted: '#8A9893',
        },
        line: '#E3E8E6',
        surface: '#F4F6F5',
        // Receitas sempre em verde e despesas sempre em vermelho
        rec: { DEFAULT: '#1A8F5A', soft: '#E4F4EB' },
        des: { DEFAULT: '#D14343', soft: '#FBE9E9' },
        warn: { DEFAULT: '#C98A12', soft: '#FBF1DC', ink: '#7A5410' },
        info: { DEFAULT: '#2F6FD6', soft: '#E6EEFB' },
        // Uma cor fixa para cada categoria de gasto
        cat: {
          moradia: '#2F6FD6',
          alimentacao: '#D9822B',
          'alimentacao-soft': '#FCEEDD',
          transporte: '#7A4FD0',
          'transporte-soft': '#EFE8FB',
          lazer: '#C2418F',
          outros: '#B9C4C0',
          contas: '#5A6B65',
          'contas-soft': '#ECEFEE',
        },
      },
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(20, 32, 28, 0.06), 0 4px 16px rgba(20, 32, 28, 0.04)',
        lift: '0 10px 30px rgba(14, 107, 87, 0.25)',
      },
      width: {
        sidebar: '248px',
      },
    },
  },
  plugins: [],
};
