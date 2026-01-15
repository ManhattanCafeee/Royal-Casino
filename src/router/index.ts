import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Layout',
    component: () => import('@/components/Layout.vue'),
    children: [
      {
        path: '/home',
        name: 'Home',
        component: () => import('@/views/Defut.vue'),
        meta: { title: 'Home', requiresAuth: true },
      },
      {
        path: '/wallet',
        name: 'Wallet',
        component: () => import('@/views/Wallets.vue'),
        meta: { title: 'Wallet', requiresAuth: true },
      },
      {
        path: '/status',
        name: 'Status',
        component: () => import('@/views/Statu.vue'),
        meta: { title: 'Status' },
      },
      {
        path: '/user',
        name: 'User',
        component: () => import('@/views/Users.vue'),
        meta: { title: 'User' },
      },
    ],
  },
]
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
