import { createRouter, createWebHistory } from 'vue-router'
import Home from '../components/Home.vue'
import Films from '@/components/Films.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/film/:title',
      name: 'film',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../components/Films.vue'),
    },
  ],
})

export default router
