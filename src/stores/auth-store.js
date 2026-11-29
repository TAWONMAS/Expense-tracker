import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { login as loginService, register as registerService } from '@/services/auth.service'

export const useAuthStore = defineStore(
  'auth',
  () => {
    const user = ref(null)
    const accessToken = ref(null)
    const loading = ref(false)
    const errorMessage = ref('')

    const isAuthenticated = computed(() => !!accessToken.value && !!user.value)

    const role = computed(() => user.value?.role || 'user')
    const isAdmin = computed(() => isAuthenticated.value && role.value === 'admin')

    async function run(fn) {
      loading.value = true
      errorMessage.value = ''
      try {
        const session = await fn()
        accessToken.value = session.accessToken
        user.value = session.user
        return session
      } catch (error) {
        console.error('Auth error:', error)
        const status = error.response?.status
        const url = error.config ? `${error.config.baseURL ?? ''}${error.config.url ?? ''}` : ''
        errorMessage.value =
          error.response?.data?.message ??
          (status ? `เชื่อมต่อ API ไม่สำเร็จ (${status}) ${url}` : `เชื่อมต่อ API ไม่ได้: ${error.message}`)
        throw error
      } finally {
        loading.value = false
      }
    }

    const login = (usernameOrEmail, password) => run(() => loginService(usernameOrEmail, password))
    const register = (data) => run(() => registerService(data))

    const logout = () => {
      accessToken.value = null
      user.value = null
      errorMessage.value = ''
      loading.value = false
    }

    const checkAuth = async () => {
      if (!accessToken.value || !user.value) {
        logout()
        return false
      }
      return true
    }

    return {
      user,
      accessToken,
      loading,
      errorMessage,
      isAuthenticated,
      role,
      isAdmin,
      login,
      register,
      logout,
      checkAuth,
    }
  },
  { persist: true },
)
