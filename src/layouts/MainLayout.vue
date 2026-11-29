<template>
  <q-layout view="hHh lpR fFf" class="bg-grey-1">
    <AppHeader />
    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import AppHeader from '@/components/AppHeader.vue'
</script>
