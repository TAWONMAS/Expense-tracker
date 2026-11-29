<template>
  <q-page class="q-pa-md">
    <div class="row items-center justify-between q-mb-lg">
      <div>
        <div class="text-h4 text-weight-bold">Dashboard</div>
        <div class="text-grey-7">จัดการรายรับและรายจ่ายของคุณ</div>
      </div>

      <q-btn color="primary" icon="add" label="เพิ่มรายการ" to="/add" />
    </div>

    <!-- Loading -->
    <div v-if="transactionStore.loading" class="text-center q-pa-lg">
      <q-spinner color="primary" size="40px" />
      <div class="q-mt-sm">กำลังโหลดรายการ...</div>
    </div>

    <!-- Error -->
    <q-banner
      v-else-if="transactionStore.errorMessage"
      class="bg-red-1 text-negative q-mb-md"
      rounded
    >
      {{ transactionStore.errorMessage }}
      <template v-slot:action>
        <q-btn flat color="negative" label="ลองใหม่" @click="loadTransactions" />
      </template>
    </q-banner>

    <template v-else>
      <!-- Summary Cards -->
      <div class="row q-col-gutter-md q-mb-lg">
        <div class="col-12 col-md-4">
          <SummaryCard title="รายรับรวม" :amount="totalIncome" />
        </div>

        <div class="col-12 col-md-4">
          <SummaryCard title="รายจ่ายรวม" :amount="totalExpense" />
        </div>

        <div class="col-12 col-md-4">
          <SummaryCard title="ยอดคงเหลือ" :amount="balance" />
        </div>
      </div>

      <!-- ประวัติรายการ -->
      <q-card class="q-pa-md">
        <div class="text-h6 text-weight-bold q-mb-md">รายการล่าสุด</div>

        <TransactionList
          :transactions="transactionStore.sorted"
          @edit="editTransaction"
          @delete="deleteTransaction"
        />
      </q-card>
    </template>
  </q-page>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useQuasar } from 'quasar'

import SummaryCard from '@/components/SummaryCard.vue'
import TransactionList from '@/components/TransactionList.vue'
import { useRouter } from 'vue-router'
import { useTransactionStore } from '@/stores/transaction-store'

const transactionStore = useTransactionStore()
const $q = useQuasar()

const router = useRouter()

// Load transactions from API
async function loadTransactions() {
  await transactionStore.fetchTransactions()
}

// Load data when Dashboard opens
onMounted(() => {
  loadTransactions()
})

// Calculate total income
const totalIncome = computed(() => {
  return transactionStore.transactions
    .filter((item) => item.type === 'income')
    .reduce((total, item) => total + Number(item.amount), 0)
})

// Calculate total expense
const totalExpense = computed(() => {
  return transactionStore.transactions
    .filter((item) => item.type === 'expense')
    .reduce((total, item) => total + Number(item.amount), 0)
})

// Calculate balance
const balance = computed(() => {
  return totalIncome.value - totalExpense.value
})

// Go to edit page
function editTransaction(item) {
  router.push({ name: 'edit-transaction', params: { id: item.id } })
}

// Delete transaction
function deleteTransaction(id) {
  $q.dialog({
    title: 'ยืนยันการลบ',
    message: 'ต้องการลบรายการนี้ใช่หรือไม่?',
    cancel: true,
    persistent: true,
  }).onOk(async () => {
    try {
      await transactionStore.deleteTransaction(id)

      $q.notify({
        type: 'positive',
        message: 'ลบรายการสำเร็จ',
      })
    } catch {
      $q.notify({
        type: 'negative',
        message: 'ไม่สามารถลบรายการได้',
      })
    }
  })
}
</script>
