/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#B94C05',  // Fond original, chaleureux et cuivré
          purple: '#6A05B9',  // Couleur des titres H1
          magenta: '#B90554', // Couleur des sous-titres H2
        },
        'brand-orange': '#B94C05',
        'brand-purple': '#6A05B9',
        'brand-magenta': '#B90554',
      },
    },
  },
  plugins: [],
};
