<template>
  <q-page class="q-pa-md">
    <div class="row items-center justify-between q-mb-lg">
      <div>
        <div class="text-h4 text-weight-bold">แอดมิน: รายการทั้งหมด</div>
        <div class="text-grey-7">ดูและลบรายการของผู้ใช้ทุกคน</div>
      </div>
      <q-select
        v-model="selectedUser"
        :options="userOptions"
        label="กรองตามผู้ใช้"
        outlined
        dense
        emit-value
        map-options
        style="min-width: 220px"
      />
    </div>

    <div v-if="loading" class="text-center q-pa-lg">
      <q-spinner color="primary" size="40px" />
    </div>

    <q-banner v-else-if="errorMessage" class="bg-red-1 text-negative" rounded>
      {{ errorMessage }}
      <template #action>
        <q-btn flat color="negative" label="ลองใหม่" @click="load" />
      </template>
    </q-banner>

    <q-card v-else flat bordered>
      <q-table
        :rows="rows"
        :columns="columns"
        row-key="id"
        flat
        :pagination="{ rowsPerPage: 10 }"
        no-data-label="ไม่มีรายการ"
      >
        <template #body-cell-amount="props">
          <q-td :props="props">
            <span :class="props.row.type === 'income' ? 'text-positive' : 'text-negative'">
              {{ props.row.type === 'income' ? '+' : '-' }}{{ formatAmount(props.row.amount) }}
            </span>
          </q-td>
        </template>
        <template #body-cell-actions="props">
          <q-td :props="props">
            <q-btn flat round color="negative" icon="delete" @click="confirmDelete(props.row)" />
          </q-td>
        </template>
      </q-table>
    </q-card>
  </q-page>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useQuasar } from 'quasar'
import { transactionService } from '@/services/transaction.service'
import { userService } from '@/services/user.service'

const $q = useQuasar()
const transactions = ref([])
const users = ref([])
const loading = ref(false)
const errorMessage = ref('')
const selectedUser = ref(null)

const columns = [
  { name: 'date', label: 'วันที่', field: 'date', align: 'left', sortable: true },
  { name: 'owner', label: 'ผู้ใช้', field: 'owner', align: 'left', sortable: true },
  { name: 'category', label: 'หมวดหมู่', field: 'category', align: 'left', sortable: true },
  { name: 'description', label: 'รายละเอียด', field: 'description', align: 'left' },
  { name: 'amount', label: 'จำนวนเงิน', field: 'amount', align: 'right', sortable: true },
  { name: 'actions', label: '', field: 'id', align: 'center' },
]

const userName = (id) => users.value.find((u) => String(u.id) === String(id))?.name ?? 'ไม่ทราบ'

const userOptions = computed(() => [
  { label: 'ทุกคน', value: null },
  ...users.value.map((u) => ({ label: `${u.name} (${u.email})`, value: String(u.id) })),
])

const rows = computed(() =>
  transactions.value
    .filter((t) => !selectedUser.value || String(t.userId) === selectedUser.value)
    .map((t) => ({ ...t, owner: userName(t.userId) }))
    .sort((a, b) => String(b.date).localeCompare(String(a.date))),
)

function formatAmount(value) {
  return new Intl.NumberFormat('th-TH', { style: 'currency', currency: 'THB' }).format(
    Number(value) || 0,
  )
}

async function load() {
  loading.value = true
  errorMessage.value = ''
  try {
    const [t, u] = await Promise.all([transactionService.getAll(), userService.getAll()])
    transactions.value = Array.isArray(t) ? t : []
    users.value = Array.isArray(u) ? u : []
  } catch {
    errorMessage.value = 'ไม่สามารถโหลดข้อมูลได้'
  } finally {
    loading.value = false
  }
}

onMounted(load)

function confirmDelete(row) {
  $q.dialog({
    title: 'ยืนยันการลบ',
    message: `ลบรายการของ ${row.owner} ใช่หรือไม่?`,
    cancel: true,
    persistent: true,
  }).onOk(async () => {
    try {
      await transactionService.delete(row.id)
      transactions.value = transactions.value.filter((t) => t.id !== row.id)
      $q.notify({ type: 'positive', message: 'ลบรายการสำเร็จ' })
    } catch {
      $q.notify({ type: 'negative', message: 'ไม่สามารถลบรายการได้' })
    }
  })
}
</script>
