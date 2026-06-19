import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ProductsView from '@/views/ProductsView.vue'
import CartView from '@/views/CartView.vue'
import LoginView from '@/views/LoginView.vue'
import RegisterView from '@/views/RegisterView.vue'
import AboutView from '@/views/AboutView.vue'
import ContactView from '@/views/ContactView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/products',
      name: 'products',
      component: ProductsView,
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView,
    },
    {
      path: '/contact',
      name: 'contact',
      component: ContactView,
    },
    {
      path:'/products/:id',
      name:'product-detail',
      component:()=>import("@/views/ProductDetailView.vue"),
    },
    {
      path:'/cart',
      name:'cart',
      component:CartView,
    },
    {
      path:'/login',
      name:'login',
      component:LoginView,
    },
    {
      path:'/register',
      name:'register',
      component:RegisterView,
    }
  ],
})

export default router
