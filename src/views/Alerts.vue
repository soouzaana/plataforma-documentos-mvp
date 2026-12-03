<script setup lang="ts">
import { ref, computed } from 'vue'
import { MessageCircle, Mail, BellRing, ShieldCheck } from 'lucide-vue-next'
import { alerts, fmt } from '../store'
const selIdx = ref(0)
const cur = computed(() => alerts.value[Math.min(selIdx.value, alerts.value.length - 1)])
const today = new Date().toISOString().slice(0, 10)
const tone = { 'Crítica': 'bg-red-50 text-red-700', 'Alta': 'bg-brand-50 text-brand-600', 'Moderada': 'bg-amber-50 text-amber-700' }
</script>
<template>
  <div class="space-y-6">
    <div><h1 class="text-2xl font-bold">Central de alertas</h1><p class="text-ink-500">Avisos preventivos enviados por WhatsApp e e-mail.</p></div>
    <div v-if="!alerts.length" class="card p-10 text-center"><ShieldCheck class="w-10 h-10 mx-auto text-emerald-500" /><p class="mt-2 font-semibold">Nenhum alerta ativo. Todos os documentos estão regulares.</p></div>
    <div v-else class="grid xl:grid-cols-5 gap-6">
      <div class="xl:col-span-3 space-y-3">
        <button v-for="(a, i) in alerts" :key="a.doc.id" class="card w-full text-left p-4 flex gap-4 hover:border-plum-600/40" :class="i === selIdx ? '!border-plum-600' : ''" @click="selIdx = i">
          <span class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" :class="tone[a.level]"><BellRing class="w-5 h-5" /></span>
          <div class="flex-1 min-w-0">
            <div class="flex flex-wrap items-center gap-2"><span class="font-semibold">{{ a.doc.name }}</span><span class="text-xs font-semibold rounded-full px-2 py-0.5" :class="tone[a.level]">Urgência {{ a.level.toLowerCase() }}</span></div>
            <p class="text-sm text-ink-700 mt-1">{{ a.message }}</p>
            <p class="text-xs text-ink-500 mt-2">Alerta de {{ fmt(today) }} | {{ a.days < 0 ? 'Vencido há ' + -a.days + ' dias' : 'Prazo restante: ' + a.days + ' dias' }}</p>
          </div>
        </button>
      </div>
      <div class="xl:col-span-2 space-y-4">
        <div class="card overflow-hidden">
          <div class="bg-[#128C7E] text-white px-4 py-3 flex items-center gap-2 text-sm font-semibold"><MessageCircle class="w-4 h-4" />WhatsApp | Avisa Doc</div>
          <div class="bg-[#ECE5DD] p-4"><div class="bg-white rounded-xl rounded-tl-none p-3 text-sm max-w-[85%] shadow-sm"><b>Oliveira & Santos Comércio</b><p class="mt-1">{{ cur.message }}</p><p class="mt-1 text-ink-500">Vencimento: {{ fmt(cur.doc.due) }}. Responda RENOVAR para receber orientações.</p></div></div>
        </div>
        <div class="card overflow-hidden">
          <div class="bg-plum-800 text-white px-4 py-3 flex items-center gap-2 text-sm font-semibold"><Mail class="w-4 h-4" />E-mail</div>
          <div class="p-4 text-sm space-y-2">
            <div class="text-ink-500">Para: roberto@oliveirasantos.com.br</div>
            <div class="font-bold">Atenção: {{ cur.doc.name }} | {{ cur.days < 0 ? 'vencido' : 'vence em ' + cur.days + ' dias' }}</div>
            <p>Olá, Roberto. {{ cur.message }}</p>
            <p class="text-ink-500">Órgão emissor: {{ cur.doc.issuer }}. Vencimento em {{ fmt(cur.doc.due) }}.</p>
            <span class="btn-primary !py-2 pointer-events-none">Ver documento</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
