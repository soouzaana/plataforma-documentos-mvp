<script setup lang="ts">
import { Eye } from 'lucide-vue-next'
import StatusBadge from './StatusBadge.vue'
import { statusOf, fmt, daysLeft, type Doc } from '../store'
defineProps<{ items: Doc[] }>()
defineEmits<{ view: [Doc] }>()
const rail = { ok: 'bg-emerald-500', warn: 'bg-amber-400', late: 'bg-red-500' }
</script>
<template>
  <div class="overflow-x-auto">
    <table class="w-full text-sm">
      <thead><tr class="text-left text-ink-500 border-b border-[#ECEAF3]">
        <th class="py-3 pl-5 font-medium">Documento</th><th class="font-medium">Categoria</th><th class="font-medium">Órgão emissor</th><th class="font-medium">Vencimento</th><th class="font-medium">Situação</th><th class="pr-5"></th>
      </tr></thead>
      <tbody>
        <tr v-for="d in items" :key="d.id" class="border-b border-[#F3F1F8] last:border-0 hover:bg-plum-50/50">
          <td class="py-3.5 pl-5"><div class="flex items-center gap-3"><span class="w-1.5 h-9 rounded-full" :class="rail[statusOf(d.due)]"></span><span class="font-semibold">{{ d.name }}</span></div></td>
          <td class="text-ink-700">{{ d.category }}</td>
          <td class="text-ink-700 max-w-[220px]">{{ d.issuer }}</td>
          <td><div class="font-medium">{{ fmt(d.due) }}</div><div class="text-xs text-ink-500">{{ daysLeft(d.due) < 0 ? 'há ' + -daysLeft(d.due) + ' dias' : 'em ' + daysLeft(d.due) + ' dias' }}</div></td>
          <td><StatusBadge :status="statusOf(d.due)" /></td>
          <td class="pr-5 text-right"><button class="btn-ghost !py-1.5" @click="$emit('view', d)"><Eye class="w-4 h-4" />Detalhes</button></td>
        </tr>
        <tr v-if="!items.length"><td colspan="6" class="py-10 text-center text-ink-500">Nenhum documento encontrado.</td></tr>
      </tbody>
    </table>
  </div>
</template>
