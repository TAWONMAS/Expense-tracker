import { api } from '@/boot/axios'

export const userService = {
  async getAll() {
    const response = await api.get('/user')
    return response.data
  },

  async update(id, data) {
    const response = await api.put(`/user/${id}`, data)
    return response.data
  },

  async delete(id) {
    const response = await api.delete(`/user/${id}`)
    return response.data
  },
}
