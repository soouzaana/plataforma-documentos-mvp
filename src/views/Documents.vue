<script setup lang="ts">
import { ref, computed } from 'vue'
import { Search } from 'lucide-vue-next'
import DocTable from '../components/DocTable.vue'
import DocModal from '../components/DocModal.vue'
import { docs, statusOf, type Doc, type Status } from '../store'
const q = ref(''); const flt = ref<'all' | Status>('all'); const sel = ref<Doc | null>(null)
const items = computed(() => docs.value.filter(d => (flt.value === 'all' || statusOf(d.due) === flt.value) && (d.name + d.category + d.issuer).toLowerCase().includes(q.value.toLowerCase())))
const tabs = [['all', 'Todos'], ['ok', 'Regulares'], ['warn', 'Próximos'], ['late', 'Vencidos']] as const
</script>
<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-bold">Documentos</h1>
    <div class="flex flex-wrap gap-3 items-center">
      <div class="relative flex-1 min-w-[220px] max-w-sm"><Search class="w-4 h-4 absolute left-3 top-3.5 text-ink-500" /><input v-model="q" class="input !pl-9" placeholder="Buscar por nome, categoria ou órgão" /></div>
      <div class="flex gap-1 bg-white border border-[#E2DFEC] rounded-xl p-1">
        <button v-for="t in tabs" :key="t[0]" class="px-3 py-1.5 rounded-lg text-sm font-medium" :class="flt === t[0] ? 'bg-plum-600 text-white' : 'text-ink-700 hover:bg-plum-50'" @click="flt = t[0]">{{ t[1] }}</button>
      </div>
    </div>
    <div class="card"><DocTable :items="items" @view="sel = $event" /></div>
    <DocModal v-if="sel" :key="sel.id" :doc="sel" @close="sel = null" />
  </div>
</template>
