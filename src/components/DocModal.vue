<script setup lang="ts">
import { reactive, ref } from 'vue'
import { X, Save, Trash2 } from 'lucide-vue-next'
import StatusBadge from './StatusBadge.vue'
import { updateDoc, removeDoc, statusOf, notify, type Doc } from '../store'
const props = defineProps<{ doc: Doc }>()
const emit = defineEmits<{ close: [] }>()
const f = reactive<Doc>({ ...props.doc })
const editing = ref(false)
const save = () => { updateDoc(f); notify('Alterações salvas.'); emit('close') }
const del = () => { removeDoc(f.id); notify('Documento removido.'); emit('close') }
</script>
<template>
  <div class="fixed inset-0 z-50 bg-plum-900/50 flex items-center justify-center p-4" @click.self="emit('close')">
    <div class="card w-full max-w-lg p-6" role="dialog" aria-modal="true">
      <div class="flex items-start justify-between gap-4">
        <div><h3 class="text-lg font-bold">{{ doc.name }}</h3><div class="mt-2"><StatusBadge :status="statusOf(f.due)" /></div></div>
        <button class="btn-ghost !p-2" aria-label="Fechar" @click="emit('close')"><X class="w-4 h-4" /></button>
      </div>
      <div class="mt-5 grid grid-cols-2 gap-4 text-sm">
        <label class="col-span-2">Nome<input class="input mt-1" v-model="f.name" :disabled="!editing" /></label>
        <label>Categoria<input class="input mt-1" v-model="f.category" :disabled="!editing" /></label>
        <label>Órgão emissor<input class="input mt-1" v-model="f.issuer" :disabled="!editing" /></label>
        <label>Data de emissão<input type="date" class="input mt-1" v-model="f.issued" :disabled="!editing" /></label>
        <label>Data de vencimento<input type="date" class="input mt-1" v-model="f.due" :disabled="!editing" /></label>
      </div>
      <div class="mt-6 flex justify-between">
        <button class="btn-ghost text-red-600" @click="del"><Trash2 class="w-4 h-4" />Remover</button>
        <button v-if="!editing" class="btn-primary" @click="editing = true">Editar dados</button>
        <button v-else class="btn-primary" @click="save"><Save class="w-4 h-4" />Salvar alterações</button>
      </div>
    </div>
  </div>
</template>
