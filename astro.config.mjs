import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://fpigeonjr.github.io',
  base: '/caleb-pc',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
