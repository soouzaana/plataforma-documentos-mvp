<script setup lang="ts">
import { computed } from 'vue'
import { CheckCircle2, AlertTriangle, XCircle } from 'lucide-vue-next'
import type { Status } from '../store'
const p = defineProps<{ status: Status }>()
const m = computed(() => ({
  ok: { t: 'Regular', c: 'bg-emerald-50 text-emerald-700', i: CheckCircle2 },
  warn: { t: 'Vence em breve', c: 'bg-amber-50 text-amber-700', i: AlertTriangle },
  late: { t: 'Vencido', c: 'bg-red-50 text-red-700', i: XCircle }
}[p.status]))
</script>
<template><span class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold" :class="m.c"><component :is="m.i" class="w-3.5 h-3.5" />{{ m.t }}</span></template>
