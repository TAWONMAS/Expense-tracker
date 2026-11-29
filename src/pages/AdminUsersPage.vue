<template>
  <q-page class="q-pa-md">
    <div class="q-mb-lg">
      <div class="text-h4 text-weight-bold">แอดมิน: จัดการผู้ใช้</div>
      <div class="text-grey-7">จัดการผู้ใช้และสิทธิ์การใช้งาน</div>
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
      <q-list separator>
        <q-item v-for="u in users" :key="u.id">
          <q-item-section>
            <q-item-label class="text-weight-bold">
              {{ u.name }}
              <q-badge v-if="isSelf(u)" color="primary" label="คุณ" class="q-ml-sm" />
            </q-item-label>
            <q-item-label caption>{{ u.email }}</q-item-label>
          </q-item-section>

          <q-item-section side>
            <q-select
              :model-value="u.role || 'user'"
              :options="['user', 'admin']"
              :disable="isSelf(u)"
              outlined
              dense
              style="width: 120px"
              @update:model-value="(val) => changeRole(u, val)"
            />
          </q-item-section>

          <q-item-section side>
            <q-btn
              flat
              round
              color="negative"
              icon="delete"
              :disable="isSelf(u)"
              @click="confirmDelete(u)"
            />
          </q-item-section>
        </q-item>
        <q-item v-if="users.length === 0">
          <q-item-section class="text-center text-grey">ไม่มีผู้ใช้</q-item-section>
        </q-item>
      </q-list>
    </q-card>
  </q-page>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useQuasar } from 'quasar'
import { userService } from '@/services/user.service'
import { transactionService } from '@/services/transaction.service'
import { useAuthStore } from '@/stores/auth-store'

const $q = useQuasar()
const auth = useAuthStore()
const users = ref([])
const loading = ref(false)
const errorMessage = ref('')

const isSelf = (u) => String(u.id) === String(auth.user?.id)

async function load() {
  loading.value = true
  errorMessage.value = ''
  try {
    const data = await userService.getAll()
    users.value = Array.isArray(data) ? data : []
  } catch {
    errorMessage.value = 'ไม่สามารถโหลดรายชื่อผู้ใช้ได้'
  } finally {
    loading.value = false
  }
}

onMounted(load)

async function changeRole(u, role) {
  try {
    const updated = await userService.update(u.id, { ...u, role })
    const i = users.value.findIndex((x) => x.id === u.id)
    if (i !== -1) users.value[i] = updated
    $q.notify({ type: 'positive', message: `เปลี่ยนสิทธิ์ของ ${u.name} เป็น ${role}` })
  } catch {
    $q.notify({ type: 'negative', message: 'ไม่สามารถเปลี่ยนสิทธิ์ได้' })
  }
}

function confirmDelete(u) {
  $q.dialog({
    title: 'ยืนยันการลบ',
    message: `ลบผู้ใช้ ${u.name} และรายการทั้งหมดของผู้ใช้นี้ใช่หรือไม่?`,
    cancel: true,
    persistent: true,
  }).onOk(async () => {
    try {
      const items = await transactionService.getAll(u.id)
      await Promise.all(items.map((t) => transactionService.delete(t.id)))
      await userService.delete(u.id)
      users.value = users.value.filter((x) => x.id !== u.id)
      $q.notify({ type: 'positive', message: 'ลบผู้ใช้สำเร็จ' })
    } catch {
      $q.notify({ type: 'negative', message: 'ไม่สามารถลบผู้ใช้ได้' })
    }
  })
}
</script>
