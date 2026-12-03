import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const APP_NAME = 'ECM Pflanzenpflege'

/**
 * Routen-Konfiguration.
 * Neue Seiten: View in src/views/ anlegen, hier registrieren und – falls sie in der
 * Hauptnavigation erscheinen soll – `meta.nav: true` setzen (siehe App.vue).
 */
export const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: 'Übersicht', nav: true },
  },
  {
    path: '/simulation',
    name: 'simulation',
    // Lazy Loading: wird erst beim ersten Aufruf geladen
    component: () => import('@/views/SimulationView.vue'),
    meta: { title: 'Simulation', nav: true },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: { name: 'home' },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} · ${APP_NAME}` : APP_NAME
})

export default router
