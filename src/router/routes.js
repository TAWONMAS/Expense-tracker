const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      {
        path: '',
        name: 'dashboard',
        component: () => import('@/pages/DashboardPage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'add',
        name: 'add-transaction',
        component: () => import('@/pages/AddTransactionPage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'edit/:id',
        name: 'edit-transaction',
        component: () => import('@/pages/EditTransactionPage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'admin',
        name: 'admin-transactions',
        component: () => import('@/pages/AdminTransactionsPage.vue'),
        meta: { requiresAuth: true, roles: ['admin'] },
      },
      {
        path: 'admin/users',
        name: 'admin-users',
        component: () => import('@/pages/AdminUsersPage.vue'),
        meta: { requiresAuth: true, roles: ['admin'] },
      },
      {
        path: 'login',
        name: 'login',
        component: () => import('@/pages/LoginPage.vue'),
        meta: { guestOnly: true },
      },
    ],
  },

  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/ErrorNotFound.vue'),
  },
]

export default routes
