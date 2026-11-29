<template>
  <q-card class="q-pa-md shadow-2 rounded-borders">
    <div class="text-subtitle2 text-grey-7">
      {{ title }}
    </div>

    <div class="text-h5 text-weight-bold q-mt-sm">
      {{ formatAmount(amount) }}
    </div>
  </q-card>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  amount: {
    type: Number,
    default: 0,
  },
})

function formatAmount(value) {
  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB',
  }).format(value)
}
</script>
