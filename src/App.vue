<script setup lang="ts">
import { LayoutDashboard, FolderOpen, UploadCloud, Bell, Building2, ShieldCheck, RotateCcw } from 'lucide-vue-next'
import Dashboard from './views/Dashboard.vue'
import Documents from './views/Documents.vue'
import Upload from './views/Upload.vue'
import Alerts from './views/Alerts.vue'
import { route, toast, alerts, resetDemo, notify, type Route } from './store'
const nav: { k: Route; l: string; i: any }[] = [
  { k: 'dashboard', l: 'Dashboard', i: LayoutDashboard }, { k: 'documents', l: 'Documentos', i: FolderOpen },
  { k: 'upload', l: 'Enviar documento', i: UploadCloud }, { k: 'alerts', l: 'Alertas', i: Bell }
]
const views = { dashboard: Dashboard, documents: Documents, upload: Upload, alerts: Alerts }
const reset = () => { resetDemo(); notify('Dados de demonstração restaurados.') }
</script>
<template>
  <div class="min-h-screen lg:flex">
    <aside class="bg-plum-900 text-white lg:w-64 lg:min-h-screen lg:fixed lg:inset-y-0 flex lg:flex-col p-3 lg:p-5 gap-2 overflow-x-auto">
      <div class="hidden lg:flex items-center gap-2.5 mb-8 px-2"><span class="w-9 h-9 rounded-xl bg-brand-500 flex items-center justify-center"><ShieldCheck class="w-5 h-5" /></span><div><div class="font-bold leading-tight">Avisa Doc</div><div class="text-xs text-white/60">Documentos obrigatórios</div></div></div>
      <button v-for="n in nav" :key="n.k" class="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium whitespace-nowrap transition" :class="route === n.k ? 'bg-brand-500 text-white' : 'text-white/75 hover:bg-white/10'" @click="route = n.k"><component :is="n.i" class="w-5 h-5" />{{ n.l }}</button>
      <button class="hidden lg:flex mt-auto items-center gap-2 text-xs text-white/50 hover:text-white px-3" @click="reset"><RotateCcw class="w-3.5 h-3.5" />Restaurar dados de demonstração</button>
    </aside>
    <div class="flex-1 lg:ml-64 min-w-0">
      <header class="bg-white border-b border-[#ECEAF3] px-5 lg:px-8 h-16 flex items-center justify-between sticky top-0 z-30">
        <div class="flex items-center gap-2 font-semibold"><Building2 class="w-5 h-5 text-plum-600" /><span class="truncate">Oliveira & Santos Comércio Ltda.</span><span class="hidden sm:inline text-xs text-ink-500 font-normal">30 funcionários</span></div>
        <div class="flex items-center gap-4">
          <button class="relative btn-ghost !p-2" aria-label="Notificações" @click="route = 'alerts'"><Bell class="w-5 h-5" /><span v-if="alerts.length" class="absolute -top-1 -right-1 bg-brand-500 text-white text-[10px] font-bold rounded-full w-4.5 min-w-[18px] h-[18px] flex items-center justify-center">{{ alerts.length }}</span></button>
          <div class="flex items-center gap-2"><span class="w-9 h-9 rounded-full bg-plum-600 text-white flex items-center justify-center text-sm font-bold">RO</span><div class="hidden sm:block leading-tight"><div class="text-sm font-semibold">Roberto Oliveira</div><div class="text-xs text-ink-500">Sócio responsável</div></div></div>
        </div>
      </header>
      <main class="p-5 lg:p-8"><component :is="views[route]" /></main>
    </div>
    <Transition><div v-if="toast" class="fixed bottom-6 right-6 z-[60] bg-ink-900 text-white rounded-xl px-5 py-3 text-sm shadow-lg" role="status">{{ toast }}</div></Transition>
  </div>
</template>
