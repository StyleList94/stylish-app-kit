import tailwindcss from '@tailwindcss/vite';
import exGirl from '@stylelish/vite-plugin-ex-girl';
import reactSvg from '@stylelish/vite-plugin-react-svg';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    reactSvg(),
    exGirl({
      manifest: 'src/manifest.json',
      content: 'src/scripts/content.ts',
      background: 'src/service-worker/background.ts',
    }),
  ],
});
