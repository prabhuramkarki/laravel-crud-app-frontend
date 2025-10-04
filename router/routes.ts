import { createRouter, createWebHistory } from 'vue-router'
import Home from '../src/App.vue'
import AddProduct from '../src/components/AddProducts.vue'
import ListProduct from '../src/components/ListProducts.vue'

const routes = [
  { path: '/', component: ListProduct },
  { path: '/addproduct', component: AddProduct },
  { path: '/products', component: ListProduct }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
