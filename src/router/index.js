import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import AddStudent from '../views/AddStudent.vue'
import EditStudent from '../views/EditStudent.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/add', component: AddStudent },
  { path: '/edit/:id', component: EditStudent }
]

const router = createRouter({

  history: createWebHistory('/'),
  routes
})

export default router
