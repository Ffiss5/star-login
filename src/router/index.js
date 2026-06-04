import { createRouter, createWebHashHistory } from 'vue-router'
import LoginForm from '../components/LoginForm.vue'
import RegisterForm from '../components/RegisterForm.vue'
import HomePage from '../views/HomePage.vue'
import OfflineModule from '../views/OfflineModule.vue'
import MiningModule from '../views/MiningModule.vue'
import RealtimeModule from '../views/RealtimeModule.vue'
import VisualModule from '../views/VisualModule.vue'
import VectorModule from '../views/VectorModule.vue'
import AnalysisModule from '../views/AnalysisModule.vue'

const routes = [
  { path: '/',                name: 'login',    component: LoginForm },
  { path: '/register',        name: 'register', component: RegisterForm },
  { path: '/index',           name: 'home',     component: HomePage },
  { path: '/module/offline',  name: 'offline',  component: OfflineModule },
  { path: '/module/mining',   name: 'mining',   component: MiningModule },
  { path: '/module/realtime', name: 'realtime', component: RealtimeModule },
  { path: '/module/visual',   name: 'visual',   component: VisualModule },
  { path: '/module/vector',   name: 'vector',   component: VectorModule },
  { path: '/module/analysis', name: 'analysis', component: AnalysisModule }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
