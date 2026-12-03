<script setup lang="ts">
import { ref } from 'vue'
import { FileStack, ShieldCheck, Clock, ShieldAlert, UploadCloud } from 'lucide-vue-next'
import DocTable from '../components/DocTable.vue'
import DocModal from '../components/DocModal.vue'
import { docs, stats, route, statusOf, daysLeft, type Doc } from '../store'
const sel = ref<Doc | null>(null)
const sorted = () => [...docs.value].sort((a, b) => daysLeft(a.due) - daysLeft(b.due))
const cards = [
  { k: 'total', l: 'Documentos cadastrados', i: FileStack, c: 'bg-plum-50 text-plum-600' },
  { k: 'ok', l: 'Regulares', i: ShieldCheck, c: 'bg-emerald-50 text-emerald-600' },
  { k: 'warn', l: 'Próximos do vencimento', i: Clock, c: 'bg-amber-50 text-amber-600' },
  { k: 'late', l: 'Vencidos', i: ShieldAlert, c: 'bg-red-50 text-red-600' }
] as const
</script>
<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-end justify-between gap-3">
      <div><h1 class="text-2xl font-bold">Situação documental</h1><p class="text-ink-500">Avisamos antes da multa chegar.</p></div>
      <button class="btn-primary" @click="route = 'upload'"><UploadCloud class="w-4 h-4" />Enviar documento</button>
    </div>
    <div class="grid grid-cols-2 xl:grid-cols-4 gap-4">
      <div v-for="c in cards" :key="c.k" class="card p-5 flex items-center gap-4">
        <span class="w-11 h-11 rounded-xl flex items-center justify-center" :class="c.c"><component :is="c.i" class="w-5 h-5" /></span>
        <div><div class="text-3xl font-bold leading-none">{{ stats[c.k] }}</div><div class="text-sm text-ink-500 mt-1">{{ c.l }}</div></div>
      </div>
    </div>
    <div class="card p-5">
      <div class="flex h-3 rounded-full overflow-hidden bg-[#EFEDF5]">
        <div class="bg-emerald-500" :style="{ width: (stats.ok / Math.max(stats.total,1)) * 100 + '%' }"></div>
        <div class="bg-amber-400" :style="{ width: (stats.warn / Math.max(stats.total,1)) * 100 + '%' }"></div>
        <div class="bg-red-500" :style="{ width: (stats.late / Math.max(stats.total,1)) * 100 + '%' }"></div>
      </div>
      <p class="text-sm text-ink-500 mt-3">Verde: regular. Amarelo: vence em até 45 dias. Vermelho: vencido.</p>
    </div>
    <div class="card"><div class="p-5 pb-2 font-bold">Documentos, do mais urgente ao mais distante</div><DocTable :items="sorted()" @view="sel = $event" /></div>
    <DocModal v-if="sel" :key="sel.id" :doc="sel" @close="sel = null" />
  </div>
</template>
