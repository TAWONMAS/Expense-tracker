import { defineStore } from 'pinia'
import { transactionService } from '@/services/transaction.service.js'
import { useAuthStore } from '@/stores/auth-store'

export const useTransactionStore = defineStore('transaction', {
  state: () => ({
    transactions: [],
    loading: false,
    errorMessage: '',
  }),

  getters: {
    sorted: (state) =>
      [...state.transactions].sort((a, b) => String(b.date).localeCompare(String(a.date))),
  },

  actions: {
    async fetchTransactions() {
      const auth = useAuthStore()
      this.loading = true
      this.errorMessage = ''
      try {
        const data = await transactionService.getAll(auth.user?.id)
        this.transactions = Array.isArray(data) ? data : []
      } catch (error) {
        this.transactions = []
        this.errorMessage = 'ไม่สามารถโหลดรายการได้'
        console.error('Fetch error:', error)
      } finally {
        this.loading = false
      }
    },

    async addTransaction(data) {
      const auth = useAuthStore()
      const created = await transactionService.create({ ...data, userId: auth.user.id })
      this.transactions.push(created)
    },

    async updateTransaction(data) {
      const updated = await transactionService.update(data.id, data)
      const index = this.transactions.findIndex((item) => item.id === data.id)
      if (index !== -1) this.transactions[index] = updated
    },

    async deleteTransaction(id) {
      await transactionService.delete(id)
      this.transactions = this.transactions.filter((item) => item.id !== id)
    },

    clear() {
      this.transactions = []
    },
  },
})
