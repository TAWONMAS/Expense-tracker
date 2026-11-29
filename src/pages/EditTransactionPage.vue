<template>
  <q-page class="q-pa-md">
    <div class="text-center q-mb-lg">
      <div class="text-h4 text-weight-bold q-mb-sm">แก้ไขรายการ</div>
      <div class="text-grey-7 q-mb-lg">แก้ไขรายรับหรือรายจ่ายของคุณ</div>
    </div>

    <div v-if="loading" class="text-center q-pa-lg">
      <q-spinner color="primary" size="40px" />
    </div>

    <q-banner v-else-if="notFound" class="bg-red-1 text-negative" rounded>
      ไม่พบรายการนี้
      <template #action>
        <q-btn flat color="negative" label="กลับ Dashboard" to="/" />
      </template>
    </q-banner>

    <div v-else class="row justify-center">
      <q-card class="q-pa-md" style="width: 100%; max-width: 600px">
        <TransactionForm :transaction="transaction" :loading="saving" @save="saveEdit" />
        <div class="row justify-end q-mt-sm">
          <q-btn flat color="grey-7" label="ยกเลิก" to="/" />
        </div>
      </q-card>
    </div>
  </q-page>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuasar } from 'quasar'

import TransactionForm from '@/components/TransactionForm.vue'
import { transactionService } from '@/services/transaction.service'
import { useTransactionStore } from '@/stores/transaction-store'
import { useAuthStore } from '@/stores/auth-store'

const route = useRoute()
const router = useRouter()
const $q = useQuasar()
const transactionStore = useTransactionStore()
const auth = useAuthStore()

const transaction = ref(null)
const loading = ref(true)
const notFound = ref(false)
const saving = ref(false)

onMounted(async () => {
  try {
    const data = await transactionService.getById(route.params.id)
    // only the owner may edit
    if (!data || String(data.userId) !== String(auth.user?.id)) {
      notFound.value = true
    } else {
      transaction.value = data
    }
  } catch {
    notFound.value = true
  } finally {
    loading.value = false
  }
})

async function saveEdit(data) {
  saving.value = true
  try {
    await transactionStore.updateTransaction({ ...data, id: transaction.value.id })
    $q.notify({ type: 'positive', message: 'แก้ไขรายการสำเร็จ' })
    router.push('/')
  } catch {
    $q.notify({ type: 'negative', message: 'ไม่สามารถแก้ไขรายการได้' })
  } finally {
    saving.value = false
  }
}
</script>
