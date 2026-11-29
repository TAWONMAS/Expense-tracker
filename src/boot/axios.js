import axios from 'axios'
import { useAuthStore } from '@/stores/auth-store'

const api = axios.create({
  baseURL: import.meta.env.QCLI_API_URL || 'https://6b0bd0b54c1437f1e5146025.mockapi.io/api/v1',
  timeout: 10000,
})

api.interceptors.request.use(
  (config) => {
    const authStore = useAuthStore()
    config.headers['Content-type'] = 'application/json; charset=UTF-8'
    if (authStore.accessToken) {
      config.headers['Authorization'] = `Bearer ${authStore.accessToken}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

export default ({ app }) => {
  app.config.globalProperties.$axios = axios
  app.config.globalProperties.$api = api
}

export { axios, api }
