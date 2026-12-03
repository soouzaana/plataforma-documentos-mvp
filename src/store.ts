import { ref, watch, computed } from 'vue'

export type Status = 'ok' | 'warn' | 'late'
export interface Doc { id: string; name: string; category: string; issuer: string; issued: string; due: string }
export type Route = 'dashboard' | 'documents' | 'upload' | 'alerts'

const iso = (n: number) => { const x = new Date(); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10) }
export const WARN_DAYS = 45

const seed = (): Doc[] => [
  { id: 's1', name: 'Alvará de Funcionamento', category: 'Alvará', issuer: 'Prefeitura Municipal de Porto Velho', issued: iso(-335), due: iso(30) },
  { id: 's2', name: 'Licença Ambiental de Operação', category: 'Licença ambiental', issuer: 'SEDAM - Secretaria de Desenvolvimento Ambiental', issued: iso(-715), due: iso(15) },
  { id: 's3', name: 'PGR - Programa de Gerenciamento de Riscos', category: 'Saúde e segurança', issuer: 'Ministério do Trabalho e Emprego', issued: iso(-357), due: iso(8) },
  { id: 's4', name: 'PCMSO - Programa de Controle Médico', category: 'Saúde e segurança', issuer: 'Ministério do Trabalho e Emprego', issued: iso(-377), due: iso(-12) },
  { id: 's5', name: 'AVCB - Auto de Vistoria do Corpo de Bombeiros', category: 'Segurança', issuer: 'Corpo de Bombeiros Militar de Rondônia', issued: iso(-155), due: iso(210) },
  { id: 's6', name: 'Alvará Sanitário', category: 'Alvará', issuer: 'Vigilância Sanitária Municipal', issued: iso(-225), due: iso(140) }
]

export interface Demo { file: string; name: string; category: string; issuer: string; issued: string; due: string }
export const demos: Demo[] = [
  { file: 'alvara-funcionamento-2026.pdf', name: 'Alvará de Funcionamento', category: 'Alvará', issuer: 'Prefeitura Municipal de Porto Velho', issued: '2026-01-15', due: '2027-01-15' },
  { file: 'licenca-ambiental-operacao.pdf', name: 'Licença Ambiental de Operação', category: 'Licença ambiental', issuer: 'SEDAM - Secretaria de Desenvolvimento Ambiental', issued: '2026-03-10', due: '2028-03-10' },
  { file: 'pgr-2026.pdf', name: 'PGR - Programa de Gerenciamento de Riscos', category: 'Saúde e segurança', issuer: 'Ministério do Trabalho e Emprego', issued: '2026-02-01', due: '2027-02-01' },
  { file: 'pcmso-2026.pdf', name: 'PCMSO - Programa de Controle Médico', category: 'Saúde e segurança', issuer: 'Ministério do Trabalho e Emprego', issued: '2026-02-01', due: '2027-02-01' }
]

const KEY = 'avisadoc-mvp-v1'
const load = (): Doc[] => { try { const r = localStorage.getItem(KEY); if (r) return JSON.parse(r) } catch {} return seed() }

export const docs = ref<Doc[]>(load())
watch(docs, v => { try { localStorage.setItem(KEY, JSON.stringify(v)) } catch {} }, { deep: true })

export const route = ref<Route>('dashboard')
export const toast = ref('')
export const notify = (m: string) => { toast.value = m; setTimeout(() => (toast.value = ''), 3500) }

export const daysLeft = (due: string) => {
  const t = new Date(); t.setHours(0, 0, 0, 0)
  return Math.round((new Date(due + 'T00:00:00').getTime() - t.getTime()) / 864e5)
}
export const statusOf = (due: string): Status => { const d = daysLeft(due); return d < 0 ? 'late' : d <= WARN_DAYS ? 'warn' : 'ok' }
export const fmt = (d: string) => (d ? d.split('-').reverse().join('/') : '')

export const stats = computed(() => ({
  total: docs.value.length,
  ok: docs.value.filter(d => statusOf(d.due) === 'ok').length,
  warn: docs.value.filter(d => statusOf(d.due) === 'warn').length,
  late: docs.value.filter(d => statusOf(d.due) === 'late').length
}))

export interface Alert { doc: Doc; days: number; level: 'Crítica' | 'Alta' | 'Moderada'; message: string }
export const alerts = computed<Alert[]>(() =>
  docs.value.filter(d => statusOf(d.due) !== 'ok').map(doc => {
    const days = daysLeft(doc.due)
    const level = days < 0 ? 'Crítica' : days <= 15 ? 'Alta' : 'Moderada'
    const message = days < 0 ? `O documento ${doc.name} está vencido. Regularize sua situação.`
      : days <= 15 ? `O vencimento do seu ${doc.name} está próximo (${days} dias). Providencie a renovação.`
      : `Seu ${doc.name} vence em ${days} dias.`
    return { doc, days, level, message } as Alert
  }).sort((a, b) => a.days - b.days))

export const addDoc = (d: Omit<Doc, 'id'>) => docs.value.unshift({ ...d, id: 'd' + Date.now() })
export const updateDoc = (d: Doc) => { const i = docs.value.findIndex(x => x.id === d.id); if (i >= 0) docs.value[i] = { ...d } }
export const removeDoc = (id: string) => { docs.value = docs.value.filter(d => d.id !== id) }
export const resetDemo = () => { docs.value = seed() }
