<template>
  <div class="fixed inset-0 z-50 flex h-[100dvh] w-screen flex-col items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm transition-colors duration-300 dark:bg-slate-950/80" @click.self="$emit('close')">
    <div class="pointer-events-none absolute inset-0 overflow-hidden">
      <div v-for="(p, i) in confetti" :key="i" 
        class="confetti-particle absolute -top-10"
        :style="{
          left: p.left,
          backgroundColor: p.color,
          width: p.size,
          height: p.size,
          animationDelay: p.delay,
          animationDuration: p.duration
        }"
      ></div>
    </div>

    <div class="w-full max-w-md rounded-[2rem] border border-white/70 bg-white p-6 text-center shadow-2xl transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 md:p-7">
      <p class="text-xs font-black uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Resultado sorteado</p>
      <h3 class="mt-2 break-words text-4xl font-black sm:text-5xl" :style="{ color: result?.color?.includes('gradient') ? '#6200ee' : result?.color }">{{ result?.label }}</h3>
      <button
        class="mt-6 rounded-xl bg-slate-900 px-6 py-2.5 font-semibold text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
        @click="$emit('close')"
      >
        Fechar
      </button>
    </div>
  </div>
</template>

<style scoped>
.confetti-particle {
  opacity: 0.9;
  border-radius: 2px;
  animation: fall-and-sway linear forwards;
}

@keyframes fall-and-sway {
  0% { 
    transform: translateY(-20px) translateX(0) rotate(0deg); 
    opacity: 1; 
  }
  25% { transform: translateY(25vh) translateX(15px) rotate(90deg); }
  50% { transform: translateY(50vh) translateX(-15px) rotate(180deg); }
  75% { transform: translateY(75vh) translateX(15px) rotate(270deg); }
  100% { 
    transform: translateY(110vh) translateX(0) rotate(720deg); 
    opacity: 0; 
  }
}
</style>

<script setup>
import { onMounted, ref } from 'vue'

defineProps({
  result: { type: Object, default: null },
})

defineEmits(['close'])

const confetti = ref([])

onMounted(() => {
  confetti.value = Array.from({ length: 120 }).map(() => ({
    left: Math.random() * 100 + '%',
    color: ['#f43f5e', '#3b82f6', '#10b981', '#f59e0b', '#6366f1', '#ec4899', '#8b5cf6'][Math.floor(Math.random() * 7)],
    size: Math.random() * 10 + 6 + 'px',
    delay: Math.random() * 0.8 + 's',
    duration: Math.random() * 2 + 2.5 + 's'
  }))
})
</script>
