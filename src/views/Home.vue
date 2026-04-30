<template>
  <main class="mx-auto w-full px-4 py-6 sm:px-6 lg:max-w-4xl lg:px-8 xl:max-w-5xl">
    <section class="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-[1.1fr_0.9fr]">
      <WheelCanvas :items="items" :can-spin="canSpin" :sound-enabled="soundEnabled" :is-dark="isDark" @result="handleResult" />
      <ControlsPanel />
    </section>

    <ResultModal v-if="showResult" :result="lastResult" @close="showResult = false" />
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import WheelCanvas from '../components/WheelCanvas.vue'
import ControlsPanel from '../components/ControlsPanel.vue'
import ResultModal from '../components/ResultModal.vue'
import { useWheelStore } from '../stores/wheelStore'

const showResult = ref(false)
const store = useWheelStore()
const { items, canSpin, soundEnabled, lastResult, isDark } = storeToRefs(store)

function handleResult(item) {
  store.setResult(item)
  showResult.value = true
}
</script>
