const FORMS_KEY = 'demoForms'
const RESPONSES_KEY = 'demoFormResponses'
const UPDATE_EVENT = 'brio-forms-storage-update'

function notifyStorageUpdate(key) {
  window.dispatchEvent(new CustomEvent(UPDATE_EVENT, { detail: { key } }))
}

export function readJson(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return Array.isArray(fallback) ? (Array.isArray(value) ? value : fallback) : (value && typeof value === 'object' ? value : fallback)
  } catch {
    return fallback
  }
}

export function readForms() {
  return readJson(FORMS_KEY, []).filter((form) => form && typeof form.id === 'string' && Array.isArray(form.questions))
}

export function writeForms(forms) {
  localStorage.setItem(FORMS_KEY, JSON.stringify(forms))
  notifyStorageUpdate(FORMS_KEY)
}

export function readResponses() {
  return readJson(RESPONSES_KEY, []).filter((response) => response && typeof response.id === 'string' && response.answers && typeof response.answers === 'object')
}

export function writeResponses(responses) {
  localStorage.setItem(RESPONSES_KEY, JSON.stringify(responses))
  notifyStorageUpdate(RESPONSES_KEY)
}

export { FORMS_KEY, RESPONSES_KEY, UPDATE_EVENT }

export function makeId(prefix) {
  if (globalThis.crypto?.randomUUID) return `${prefix}-${globalThis.crypto.randomUUID()}`
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

export function createBlankForm() {
  const now = new Date().toISOString()
  return {
    id: makeId('form'),
    title: 'Untitled form',
    description: '',
    status: 'draft',
    createdAt: now,
    updatedAt: now,
    settings: {
      collectName: true,
      collectEmail: true,
      allowMultipleSubmissions: true,
      layout: 'standard',
      confirmationMessage: 'Thank you for your response!',
      reviewBeforeSubmit: false,
    },
    theme: {
      primaryColor: '#269C82',
      backgroundColor: '#F5F7F6',
      fontFamily: 'Inter',
      headerImage: '',
    },
    questions: [],
  }
}

export function exportResponsesCsv(form, responses) {
  const headers = ['Response ID', 'Submitted at', 'Respondent name', 'Respondent email', ...form.questions.map((question) => question.title || 'Untitled question')]
  const rows = responses.map((response) => [
    response.id,
    response.submittedAt,
    response.respondentName || '',
    response.respondentEmail || '',
    ...form.questions.map((question) => {
      const value = response.answers?.[question.id]
      return Array.isArray(value) ? value.join('; ') : (value ?? '')
    }),
  ])
  const escapeCell = (value) => `"${String(value).replaceAll('"', '""')}"`
  const csv = [headers, ...rows].map((row) => row.map(escapeCell).join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${form.title || 'form'}-responses.csv`
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
