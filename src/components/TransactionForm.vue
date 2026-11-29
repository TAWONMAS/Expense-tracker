<template>
  <q-card flat bordered class="q-pa-md">
    <div class="text-h6 text-weight-bold q-mb-md">
      {{ isEdit ? 'แก้ไขรายการ' : 'เพิ่มรายการ' }}
    </div>

    <q-form @submit.prevent="submitForm">
      <q-select
        v-model="form.type"
        :options="typeOptions"
        label="ประเภทรายการ"
        outlined
        emit-value
        map-options
        class="q-mb-md"
        :rules="[(val) => !!val || 'กรุณาเลือกประเภท']"
      />

      <q-input
        v-model.number="form.amount"
        type="number"
        label="จำนวนเงิน"
        outlined
        class="q-mb-md"
        :rules="[(val) => val > 0 || 'จำนวนเงินต้องมากกว่า 0']"
      />

      <q-select
        v-model="form.category"
        :options="categoryOptions"
        label="หมวดหมู่"
        outlined
        class="q-mb-md"
        :rules="[(val) => !!val || 'กรุณาเลือกหมวดหมู่']"
      />

      <q-input
        v-model="form.date"
        type="date"
        label="วันที่"
        outlined
        class="q-mb-md"
        :rules="[(val) => !!val || 'กรุณาเลือกวันที่']"
      />

      <q-input
        v-model="form.description"
        label="รายละเอียด"
        outlined
        type="textarea"
        class="q-mb-md"
      />

      <div class="row justify-end q-gutter-sm">
        <q-btn v-if="!isEdit" flat label="ล้างข้อมูล" color="grey" type="reset" @click="resetForm" />

        <q-btn
          unelevated
          color="primary"
          :label="isEdit ? 'อัปเดต' : 'บันทึก'"
          type="submit"
          :loading="loading"
        />
      </div>
    </q-form>
  </q-card>
</template>

<script setup>
import { computed, reactive, watch } from 'vue'

const props = defineProps({
  transaction: {
    type: Object,
    default: null,
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['save'])

const typeOptions = [
  { label: 'รายรับ', value: 'income' },
  { label: 'รายจ่าย', value: 'expense' },
]

const categoryOptions = ['เงินเดือน', 'ค่าขนม', 'อาหาร', 'การเดินทาง', 'ช้อปปิ้ง', 'บันเทิง', 'ค่าบิล', 'อื่นๆ']

const today = () => new Date().toISOString().slice(0, 10)

const form = reactive({
  type: 'expense',
  amount: null,
  category: '',
  date: today(),
  description: '',
})

const isEdit = computed(() => !!props.transaction)

function resetForm() {
  Object.assign(form, {
    type: 'expense',
    amount: null,
    category: '',
    date: today(),
    description: '',
  })
}

watch(
  () => props.transaction,
  (value) => {
    if (value) {
      Object.assign(form, value)
    } else {
      resetForm()
    }
  },
  { immediate: true },
)

function submitForm() {
  emit('save', { ...form, amount: Number(form.amount) })
  if (!isEdit.value) resetForm()
}
</script>
