import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
    { path: '/', name: 'home', component: () => import('../pages/Home.vue') },
    { path: '/form/a', name: 'formA', component: () => import('../pages/FormA.vue') },
    { path: '/form/b', name: 'formB', component: () => import('../pages/FormB.vue') },
    { path: '/result', name: 'result', component: () => import('../pages/Result.vue') },
]

export default createRouter({ history: createWebHistory(), routes })
