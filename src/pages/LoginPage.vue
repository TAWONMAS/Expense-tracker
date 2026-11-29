<template>
  <q-page class="flex flex-center bg-grey-2 q-pa-md">
    <q-card class="q-pa-lg shadow-4" style="width: 100%; max-width: 420px; border-radius: 16px">
      <div class="text-center q-mb-lg">
        <div class="text-h4 text-weight-bold text-primary">บันทึกรายรับรายจ่าย</div>
        <div class="text-grey-7 q-mt-sm">
          {{ isRegister ? 'สร้างบัญชีของคุณ' : 'ยินดีต้อนรับ' }}
        </div>
      </div>
      <q-form @submit.prevent="handleSubmit">
        <div v-if="isRegister">
          <q-input
            v-model="form.name"
            label="ชื่อ-นามสกุล"
            outlined
            class="q-mb-md"
            :rules="[(val) => !!val || 'กรุณากรอกชื่อ']"
          />
        </div>
        <q-input
          v-model="form.email"
          :label="isRegister ? 'อีเมล' : 'ชื่อผู้ใช้หรืออีเมล'"
          outlined
          class="q-mb-md"
          :rules="emailRules"
        />
        <q-input
          v-model="form.password"
          label="รหัสผ่าน"
          type="password"
          outlined
          class="q-mb-md"
          :rules="passwordRules"
        />
        <q-btn
          type="submit"
          color="primary"
          class="full-width q-mt-md"
          size="lg"
          :loading="auth.loading"
          :label="isRegister ? 'สมัครสมาชิก' : 'เข้าสู่ระบบ'"
        />
      </q-form>
      <div class="text-center q-mt-lg">
        <span class="text-grey-7">
          {{ isRegister ? 'มีบัญชีอยู่แล้ว?' : 'ยังไม่มีบัญชี?' }}
        </span>
        <q-btn
          flat
          dense
          color="primary"
          :label="isRegister ? 'เข้าสู่ระบบ' : 'สมัครสมาชิก'"
          @click="toggleMode"
        />
      </div>
    </q-card>
  </q-page>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Notify } from 'quasar'
import { useAuthStore } from '@/stores/auth-store'

const auth = useAuthStore()
const router = useRouter()
const isRegister = ref(false)

const emailRules = [
  (val) => !!val || 'กรุณากรอกอีเมลหรือชื่อผู้ใช้',
  (val) => !isRegister.value || /^\S+@\S+\.\S+$/.test(val) || 'รูปแบบอีเมลไม่ถูกต้อง',
]
const passwordRules = [
  (val) => !!val || 'กรุณากรอกรหัสผ่าน',
  (val) => !isRegister.value || val.length >= 6 || 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร',
]

const form = reactive({ name: '', email: '', password: '' })

function toggleMode() {
  isRegister.value = !isRegister.value
  auth.errorMessage = ''
  form.name = ''
  form.email = ''
  form.password = ''
}

async function handleSubmit() {
  try {
    if (isRegister.value) {
      await auth.register({ ...form })
      Notify.create({ type: 'positive', message: 'สมัครสมาชิกสำเร็จ' })
    } else {
      await auth.login(form.email, form.password)
      Notify.create({ type: 'positive', message: 'เข้าสู่ระบบสำเร็จ' })
    }
    router.push({ name: 'dashboard' })
  } catch {
    Notify.create({ type: 'negative', message: auth.errorMessage })
  }
}
</script>
