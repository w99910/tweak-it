import { ViteSSG } from 'vite-ssg'
import './style.css'
import '@splidejs/splide/dist/css/splide.min.css';
import { routes } from './router'
import App from './App.vue'

// Pages are pre-rendered to static HTML at build time (vite-ssg) so search
// engines see real content, then hydrated in the browser as before.
export const createApp = ViteSSG(App, {
  routes,
  // The window scrolls, so keep it where a new page should start.
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, top: 80 }
    return { top: 0 }
  },
})
