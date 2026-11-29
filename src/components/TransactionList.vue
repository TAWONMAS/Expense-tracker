<template>
  <q-card flat bordered>
    <q-card-section>
      <div class="text-h6 text-weight-bold">ประวัติรายการ</div>
    </q-card-section>
    <q-separator />
    <q-list separator>
      <q-item v-for="item in transactions" :key="item.id">
        <q-item-section>
          <q-item-label class="text-weight-bold">
            {{ item.category || 'ไม่ระบุหมวดหมู่' }}
          </q-item-label>
          <q-item-label caption>
            {{ item.description || 'ไม่มีรายละเอียด' }}
          </q-item-label>
          <q-item-label caption>
            {{ item.date || 'ไม่ระบุวันที่' }}
          </q-item-label>
        </q-item-section>
        <q-item-section side>
          <div
            :class="item.type === 'income' ? 'text-positive' : 'text-negative'"
            class="text-weight-bold"
          >
            {{ item.type === 'income' ? '+' : '-' }}
            {{ formatAmount(item.amount) }}
          </div>
        </q-item-section>
        <q-item-section side>
          <div class="row">
            <q-btn flat round color="primary" icon="edit" @click="$emit('edit', item)" />
            <q-btn flat round color="negative" icon="delete" @click="$emit('delete', item.id)" />
          </div>
        </q-item-section>
      </q-item>
      <q-item v-if="transactions.length === 0">
        <q-item-section class="text-center text-grey"> ยังไม่มีรายการ </q-item-section>
      </q-item>
    </q-list>
  </q-card>
</template>
<script setup>
defineProps({
  transactions: {
    type: Array,
    default: () => [],
  },
})

defineEmits(['edit', 'delete'])

function formatAmount(value) {
  const amount = Number(value)

  if (!Number.isFinite(amount)) {
    return '฿0.00'
  }

  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB',
  }).format(amount)
}
</script>
