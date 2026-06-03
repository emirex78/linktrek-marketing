// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import FeaturesView from '@/views/FeaturesView.vue'
import PricingView from '@/views/PricingView.vue'
import FaqView from '@/views/FaqView.vue'
import ContactView from '@/views/ContactView.vue'
import NotFoundView from '@/views/NotFoundView.vue'
import LoginView from '@/views/LoginView.vue'
import RegisterView from '@/views/RegisterView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/login', name: 'Login', component: LoginView },
  { path: '/register', name: 'Register', component: RegisterView },
  { path: '/features', component: FeaturesView },
  { path: '/pricing', component: PricingView },
  { path: '/faq', component: FaqView },
  { path: '/contact', component: ContactView },

  { path: '/:pathMatch(.*)*', component: NotFoundView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// ✅ Add redirect logic for logged-in users      
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')

  if ((to.path === '/login' || to.path === '/register') && token) {
    // Already logged in? Go to dashboard on subdomain:
    window.location.href = 'http://my.linktrek.test:5173/dashboard'
    return
  }

  next()
})

export default router
