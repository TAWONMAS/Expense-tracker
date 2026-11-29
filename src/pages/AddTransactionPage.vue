<template>
  <q-page class="q-pa-md">
    <div class="text-center q-mb-lg">
      <div class="text-h4 text-weight-bold q-mb-sm">เพิ่มรายการ</div>
      <div class="text-grey-7 q-mb-lg">บันทึกรายรับหรือรายจ่ายของคุณ</div>
    </div>
    <div class="row justify-center">
      <q-card class="q-pa-md" style="width: 100%; max-width: 600px">
        <TransactionForm :loading="saving" @save="saveTransaction" />
      </q-card>
    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'

import TransactionForm from '@/components/TransactionForm.vue'
import { useTransactionStore } from '@/stores/transaction-store'

const router = useRouter()
const $q = useQuasar()
const transactionStore = useTransactionStore()
const saving = ref(false)

async function saveTransaction(data) {
  saving.value = true
  try {
    await transactionStore.addTransaction(data)
    $q.notify({ type: 'positive', message: 'เพิ่มรายการสำเร็จ' })
    router.push('/')
  } catch {
    $q.notify({ type: 'negative', message: 'ไม่สามารถเพิ่มรายการได้' })
  } finally {
    saving.value = false
  }
}
</script>
