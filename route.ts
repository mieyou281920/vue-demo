import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import Login from '../views/Login.vue'
import Dashboard from '../views/Dashboard.vue'
import Settings from '../views/Settings.vue'
import Admins from '../views/Admins.vue'
import ResellersCustomers from '../views/ResellersCustomers.vue'
import Users from '../views/Users.vue'
import Cards from '../views/Cards.vue'
import Activation from '../views/Activation.vue'
import Reports from '../views/Reports.vue'
import Maintenance from '../views/Maintenance.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [ 
    { path: '/', redirect: '/dashboard' },
    { path: '/login', component: Login, meta: { title: '登录', public: true } },
    { path: '/dashboard', component: Dashboard, meta: { title: '总览' } },
    { path: '/settings', component: Settings, meta: { title: '账号与设置' } },
    { path: '/admins', component: Admins, meta: { title: '管理员管理', superAdminOnly: true } },
    { path: '/resellers-customers', component: ResellersCustomers, meta: { title: '代理商与客户' } },
    { path: '/users', component: Users, meta: { title: '用户管理' } },
    { path: '/cards', component: Cards, meta: { title: '卡密管理' } },
    { path: '/activation', component: Activation, meta: { title: '卡密激活' } },
    { path: '/reports', component: Reports, meta: { title: '统计报表' } },
    { path: '/maintenance', component: Maintenance, meta: { title: '维护任务' } },
    { path: '/:pathMatch(.*)*', redirect: '/dashboard' }
  ]
})

router.beforeEach(to => {
  const auth = useAuthStore()
  auth.hydrate()

  if (to.meta.public) {
    if (to.path === '/login' && auth.isAuthenticated) return '/dashboard'
    return true
  }

  if (!auth.isAuthenticated) {
    return { path: '/login', query: { redirect: to.fullPath } }
  }

  if (to.meta.superAdminOnly && !auth.isSuperAdmin) return '/dashboard'

  return true
})

export default router
