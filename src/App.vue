<script setup>
import { watch } from 'vue'
import Home from './views/Home.vue'
import Navbar from './components/Navbar.vue'
import { storeToRefs } from 'pinia'
import { useWheelStore } from './stores/wheelStore'

const store = useWheelStore()
const { isDark } = storeToRefs(store)

watch(isDark, (val) => {
  if (val) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}, { immediate: true })
</script>

<template>
  <div class="min-h-screen bg-slate-50 transition-colors duration-300 dark:bg-slate-950">
    <Navbar />
    <Home />
  </div>
</template>

