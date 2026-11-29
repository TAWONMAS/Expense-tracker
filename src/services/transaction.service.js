import { api } from '@/boot/axios'

export const transactionService = {
  async getAll(userId) {
    try {
      const response = userId
        ? await api.get('/transactions', {
            params: { userId },
          })
        : await api.get('/transactions')
      return response.data
    } catch (error) {
      if (error.response?.status === 404) {
        return []
      }
      throw error
    }
  },

  async getById(id) {
    const response = await api.get(`/transactions/${id}`)
    return response.data
  },

  async create(data) {
    const response = await api.post('/transactions', data)
    return response.data
  },

  async update(id, data) {
    const response = await api.put(`/transactions/${id}`, data)
    return response.data
  },

  async delete(id) {
    const response = await api.delete(`/transactions/${id}`)
    return response.data
  },
}
