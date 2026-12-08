import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  ssr: {
    // Splide ships ESM in a .js file without "type": "module", which older
    // Node versions can't load during pre-rendering. Bundle it instead.
    noExternal: ['@splidejs/splide', '@splidejs/splide-extension-auto-scroll'],
  },
})
