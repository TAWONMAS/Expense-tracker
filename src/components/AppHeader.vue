<template>
  <q-header class="bg-white text-dark">
    <q-toolbar class="q-px-lg" style="min-height: 70px">
      <div class="text-h5 text-weight-bold text-primary">บันทึกรายรับรายจ่าย</div>
      <q-space />
      <div class="row items-center q-gutter-sm">
        <template v-if="auth.isAuthenticated">
          <q-btn flat no-caps label="Dashboard" to="/" />
          <q-btn flat no-caps label="เพิ่มรายการ" to="/add" />
          <template v-if="auth.isAdmin">
            <q-btn flat no-caps color="deep-orange" label="แอดมิน: รายการทั้งหมด" to="/admin" />
            <q-btn flat no-caps color="deep-orange" label="แอดมิน: ผู้ใช้" to="/admin/users" />
          </template>
          <span class="text-grey-7 gt-xs">
            {{ auth.user?.name }}
            <q-badge v-if="auth.isAdmin" color="deep-orange" label="แอดมิน" />
          </span>
          <q-btn
            flat
            no-caps
            color="negative"
            icon="logout"
            label="ออกจากระบบ"
            @click="handleLogout"
          />
        </template>
        <q-btn v-else flat no-caps label="เข้าสู่ระบบ" to="/login" />
      </div>
    </q-toolbar>
  </q-header>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth-store'
import { useTransactionStore } from '@/stores/transaction-store'

const auth = useAuthStore()
const transactionStore = useTransactionStore()
const router = useRouter()

function handleLogout() {
  auth.logout()
  transactionStore.clear()
  router.push({ name: 'login' })
}
</script>
