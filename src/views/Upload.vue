<script setup lang="ts">
import { ref, reactive, computed, onBeforeUnmount } from 'vue'
import { UploadCloud, FileText, Sparkles, CheckCircle2, Loader2, ScanSearch, FileCheck2 } from 'lucide-vue-next'
import { demos, addDoc, notify, route, statusOf, type Demo } from '../store'
import StatusBadge from '../components/StatusBadge.vue'

const step = ref<'select' | 'processing' | 'review'>('select')
const file = ref<File | null>(null); const preview = ref(''); const demoSel = ref<Demo | null>(null)
const drag = ref(false); const err = ref(''); const input = ref<HTMLInputElement>()
const msgs = ['Analisando documento...', 'Identificando tipo documental...', 'Extraindo informações...', 'Identificando órgão emissor...', 'Localizando data de vencimento...']
const idx = ref(0); const confirmed = ref(false); let timer = 0; let rot = 0
const f = reactive({ name: '', category: '', issuer: '', issued: '', due: '' })
const fileName = computed(() => file.value?.name ?? demoSel.value?.file ?? '')
const isImg = computed(() => file.value?.type.startsWith('image/'))
const isPdf = computed(() => file.value?.type === 'application/pdf')

const pick = (fl?: File | null) => {
  err.value = ''
  if (!fl) return
  if (!['application/pdf', 'image/jpeg', 'image/png'].includes(fl.type)) { err.value = 'Formato não aceito. Envie um arquivo PDF, JPG ou PNG.'; return }
  if (preview.value) URL.revokeObjectURL(preview.value)
  file.value = fl; demoSel.value = null; preview.value = URL.createObjectURL(fl)
}
const useDemo = (d: Demo) => { file.value = null; preview.value = ''; demoSel.value = d; err.value = '' }
const match = (): Demo => {
  const n = (file.value?.name ?? '').toLowerCase()
  const k = n.includes('alvar') ? 0 : n.includes('licen') || n.includes('ambient') ? 1 : n.includes('pgr') ? 2 : n.includes('pcmso') ? 3 : -1
  return k >= 0 ? demos[k] : demos[rot++ % demos.length]
}
const start = () => {
  const d = demoSel.value ?? match()
  Object.assign(f, { name: d.name, category: d.category, issuer: d.issuer, issued: d.issued, due: d.due })
  step.value = 'processing'; idx.value = 0; confirmed.value = false
  timer = window.setInterval(() => { if (++idx.value >= msgs.length) { clearInterval(timer); setTimeout(() => (step.value = 'review'), 500) } }, 900)
}
const save = () => { addDoc({ ...f }); notify('Documento salvo. O painel foi atualizado.'); route.value = 'dashboard' }
onBeforeUnmount(() => { clearInterval(timer); if (preview.value) URL.revokeObjectURL(preview.value) })
</script>
<template>
  <div class="space-y-6 max-w-5xl">
    <div><h1 class="text-2xl font-bold">Enviar documento</h1><p class="text-ink-500">Envie o arquivo. Nós lemos os dados e você confere antes de salvar.</p></div>

    <div v-if="step === 'select'" class="grid lg:grid-cols-5 gap-6">
      <div class="lg:col-span-3 space-y-4">
        <div class="card border-2 border-dashed p-10 text-center transition" :class="drag ? 'border-brand-500 bg-brand-50' : 'border-plum-100'"
          @dragover.prevent="drag = true" @dragleave="drag = false" @drop.prevent="drag = false; pick($event.dataTransfer?.files[0])">
          <UploadCloud class="w-10 h-10 mx-auto text-brand-500" />
          <p class="mt-3 font-semibold">Arraste o documento até aqui</p>
          <p class="text-sm text-ink-500">PDF, JPG ou PNG</p>
          <button class="btn-ghost mt-4" @click="input?.click()">Selecionar arquivo do computador</button>
          <input ref="input" type="file" class="hidden" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" @change="pick(($event.target as HTMLInputElement).files?.[0])" />
          <p v-if="err" class="mt-3 text-sm text-red-600">{{ err }}</p>
        </div>
        <div v-if="fileName" class="card p-4 flex items-center gap-4">
          <div class="w-20 h-24 rounded-lg bg-plum-50 overflow-hidden flex items-center justify-center shrink-0">
            <img v-if="isImg" :src="preview" class="w-full h-full object-cover" alt="Prévia" />
            <embed v-else-if="isPdf" :src="preview" type="application/pdf" class="w-full h-full pointer-events-none" />
            <FileText v-else class="w-8 h-8 text-plum-600" />
          </div>
          <div class="flex-1 min-w-0"><div class="text-xs text-ink-500">Arquivo selecionado</div><div class="font-semibold truncate">{{ fileName }}</div></div>
          <button class="btn-primary" @click="start"><Sparkles class="w-4 h-4" />Ler com IA</button>
        </div>
      </div>
      <div class="lg:col-span-2 card p-5">
        <div class="font-bold">Documentos de demonstração</div>
        <p class="text-sm text-ink-500 mb-3">Escolha um para testar sem arquivo próprio.</p>
        <div class="space-y-2">
          <button v-for="d in demos" :key="d.file" class="w-full text-left flex items-center gap-3 rounded-xl border p-3 hover:bg-plum-50" :class="demoSel === d ? 'border-brand-500 bg-brand-50' : 'border-[#E2DFEC]'" @click="useDemo(d)">
            <FileText class="w-5 h-5 text-plum-600 shrink-0" /><span class="text-sm"><b>{{ d.name.split(' - ')[0] }}</b><br /><span class="text-ink-500">{{ d.file }}</span></span>
          </button>
        </div>
      </div>
    </div>

    <div v-else-if="step === 'processing'" class="card p-8 grid md:grid-cols-2 gap-8 items-center">
      <div class="relative h-72 rounded-xl bg-plum-50 overflow-hidden p-6">
        <div class="space-y-3"><div v-for="n in 9" :key="n" class="h-2.5 rounded bg-plum-100" :style="{ width: 40 + ((n * 37) % 55) + '%' }"></div></div>
        <div class="scanline"></div>
      </div>
      <div>
        <div class="flex items-center gap-2 font-bold text-lg"><ScanSearch class="w-5 h-5 text-brand-500" />Lendo o documento</div>
        <ul class="mt-4 space-y-3">
          <li v-for="(m, i) in msgs" :key="m" class="flex items-center gap-3 text-sm" :class="i > idx ? 'text-ink-500/50' : ''">
            <CheckCircle2 v-if="i < idx" class="w-5 h-5 text-emerald-500" /><Loader2 v-else-if="i === idx" class="w-5 h-5 text-brand-500 animate-spin" /><span v-else class="w-5 h-5 rounded-full border border-[#DDD9EA]"></span>{{ m }}
          </li>
        </ul>
      </div>
    </div>

    <div v-else class="card p-6 space-y-5">
      <div class="flex items-center gap-2 font-bold text-lg"><Sparkles class="w-5 h-5 text-brand-500" />Confira os dados extraídos</div>
      <div class="grid sm:grid-cols-2 gap-4 text-sm">
        <label class="sm:col-span-2">Nome do documento<input class="input mt-1" v-model="f.name" /></label>
        <label>Tipo<input class="input mt-1" v-model="f.category" /></label>
        <label>Órgão emissor<input class="input mt-1" v-model="f.issuer" /></label>
        <label>Data de emissão<input type="date" class="input mt-1" v-model="f.issued" /></label>
        <label>Data de vencimento<input type="date" class="input mt-1" v-model="f.due" /></label>
      </div>
      <div class="flex items-center gap-2 text-sm">Situação prevista: <StatusBadge v-if="f.due" :status="statusOf(f.due)" /></div>
      <label class="flex items-start gap-3 rounded-xl bg-brand-50 p-4 text-sm cursor-pointer">
        <input type="checkbox" v-model="confirmed" class="mt-0.5 w-4 h-4 accent-[#F26A1B]" />
        <span>Conferi as informações e confirmo que a data de vencimento está correta.</span>
      </label>
      <div class="flex justify-end gap-3">
        <button class="btn-ghost" @click="step = 'select'">Cancelar</button>
        <button class="btn-primary" :disabled="!confirmed || !f.name || !f.due" @click="save"><FileCheck2 class="w-4 h-4" />Confirmar e salvar</button>
      </div>
    </div>
  </div>
</template>
