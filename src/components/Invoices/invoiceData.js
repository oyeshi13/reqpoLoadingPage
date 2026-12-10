export const INVOICES_KEY = 'brioInvoiceDesigns'
export const INVOICE_DRAFT_KEY = 'brioInvoiceDraft'

export const templateCategories = [
  'Minimal',
  'Modern',
  'Corporate',
  'Professional',
  'Colorful',
  'Elegant',
  'Traditional',
  'Nordic',
]

export const invoiceTemplates = [
  { id: 'minimal', name: 'Quiet Lines', category: 'Minimal', description: 'Open space, fine rules, and a quiet monochrome palette.', accent: '#33443d', background: '#ffffff', font: 'Inter', fontSize: 10, headerStyle: 'line', tableStyle: 'rules', totalsStyle: 'plain', footerStyle: 'simple' },
  { id: 'modern', name: 'Studio Grid', category: 'Modern', description: 'A crisp split header with a contemporary teal accent.', accent: '#168b79', background: '#ffffff', font: 'Inter', fontSize: 10, headerStyle: 'split', tableStyle: 'striped', totalsStyle: 'card', footerStyle: 'simple' },
  { id: 'corporate', name: 'Ledger', category: 'Corporate', description: 'Structured navy bands for a confident business document.', accent: '#263d68', background: '#ffffff', font: 'Arial', fontSize: 10, headerStyle: 'band', tableStyle: 'boxed', totalsStyle: 'band', footerStyle: 'band' },
  { id: 'professional', name: 'Clearview', category: 'Professional', description: 'Balanced hierarchy and restrained blue details.', accent: '#396c9d', background: '#ffffff', font: 'Inter', fontSize: 10, headerStyle: 'line', tableStyle: 'rules', totalsStyle: 'outline', footerStyle: 'simple' },
  { id: 'colorful', name: 'Citrus Pop', category: 'Colorful', description: 'A bright orange accent and expressive section blocks.', accent: '#e16e42', background: '#fffefa', font: 'Arial', fontSize: 10, headerStyle: 'block', tableStyle: 'striped', totalsStyle: 'band', footerStyle: 'band' },
  { id: 'elegant', name: 'Atelier', category: 'Elegant', description: 'Serif typography, generous margins, and warm plum details.', accent: '#845c76', background: '#fffefd', font: 'Georgia', fontSize: 11, headerStyle: 'center', tableStyle: 'rules', totalsStyle: 'card', footerStyle: 'simple' },
  { id: 'traditional', name: 'Heritage', category: 'Traditional', description: 'Classic document styling with formal green accents.', accent: '#365f4b', background: '#fffefa', font: 'Georgia', fontSize: 10, headerStyle: 'traditional', tableStyle: 'boxed', totalsStyle: 'plain', footerStyle: 'simple' },
  { id: 'nordic', name: 'North Paper', category: 'Nordic', description: 'A cool, airy layout with soft blue-gray surfaces.', accent: '#557d91', background: '#fbfdff', font: 'Inter', fontSize: 10, headerStyle: 'split', tableStyle: 'minimal', totalsStyle: 'outline', footerStyle: 'simple' },
]

export const sectionCatalog = [
  { id: 'header', label: 'Business & invoice header', required: true },
  { id: 'parties', label: 'Customer details', required: true },
  { id: 'items', label: 'Items table', required: true },
  { id: 'totals', label: 'Totals', required: true },
  { id: 'payment', label: 'Payment information' },
  { id: 'notes', label: 'Notes' },
  { id: 'terms', label: 'Terms & conditions' },
  { id: 'signature', label: 'Signature' },
  { id: 'customFields', label: 'Custom text fields' },
  { id: 'footer', label: 'Footer' },
]

const defaultSections = ['header', 'parties', 'items', 'totals', 'payment', 'notes', 'terms', 'footer']

export function makeId(prefix = 'invoice') {
  if (globalThis.crypto?.randomUUID) return `${prefix}-${globalThis.crypto.randomUUID()}`
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export function clone(value) {
  return JSON.parse(JSON.stringify(value))
}

export function createInvoiceContent() {
  const today = new Date()
  const due = new Date(today)
  due.setDate(due.getDate() + 30)
  const iso = (date) => date.toISOString().slice(0, 10)
  return {
    invoiceTitle: 'INVOICE',
    invoiceNumber: 'BR-2026-0148',
    issueDate: iso(today),
    dueDate: iso(due),
    currency: 'BDT',
    seller: {
      name: 'Northstar Studio',
      address: '48 Lakeview Avenue, Gulshan 2\nDhaka 1212, Bangladesh',
      email: 'hello@northstar.studio',
      phone: '+880 1700 123 456',
      taxId: 'BIN 004512390-0101',
      logo: '',
    },
    customer: {
      name: 'Maya Rahman',
      company: 'Riverbend Coffee Co.',
      address: 'House 16, Road 7\nBanani, Dhaka 1213',
      email: 'accounts@riverbend.example',
      phone: '+880 1811 456 789',
    },
    items: [
      { id: makeId('item'), description: 'Brand identity design', quantity: 1, unitPrice: 42000 },
      { id: makeId('item'), description: 'Packaging concepts', quantity: 3, unitPrice: 8500 },
      { id: makeId('item'), description: 'Launch consultation', quantity: 2, unitPrice: 6000 },
    ],
    taxRate: 7.5,
    discountType: 'percent',
    discountValue: 5,
    payment: 'Bank transfer · Northstar Studio\nCity Bank · Account ending 2048\nReference: invoice number',
    notes: 'Thank you for trusting us with your next chapter.',
    terms: 'Payment is due within 30 days. Please include the invoice number with your transfer.',
    signature: 'Ayesha Karim',
    footer: 'Northstar Studio · Thoughtful work, built together',
    customFields: [],
    labels: {
      subtotal: 'Subtotal',
      tax: 'Tax',
      discount: 'Discount',
      total: 'Total due',
      quantity: 'Qty',
      unitPrice: 'Unit price',
      amount: 'Amount',
    },
  }
}

export function createDesignSettings(templateId = 'minimal') {
  const template = invoiceTemplates.find((item) => item.id === templateId) || {
    accent: '#3e5f50',
    background: '#ffffff',
    font: 'Inter',
    fontSize: 10,
    headerStyle: 'line',
    tableStyle: 'minimal',
    totalsStyle: 'plain',
    footerStyle: 'simple',
  }
  return {
    accent: template.accent,
    paper: template.background,
    font: template.font,
    fontSize: template.fontSize,
    pageSize: 'A4',
    orientation: 'Portrait',
    margin: 15,
    spacing: 14,
    headerStyle: template.headerStyle,
    tableStyle: template.tableStyle,
    totalsStyle: template.totalsStyle,
    footerStyle: template.footerStyle,
    sections: [...defaultSections],
    sectionLayout: {},
    columns: [
      { id: 'description', label: 'Description', visible: true },
      { id: 'quantity', label: 'Qty', visible: true },
      { id: 'unitPrice', label: 'Unit price', visible: true },
      { id: 'amount', label: 'Amount', visible: true },
    ],
  }
}

export function createInvoiceDesign(templateId = 'minimal', name) {
  const template = invoiceTemplates.find((item) => item.id === templateId)
  return {
    id: makeId('design'),
    name: name || (template ? `${template.name} invoice` : 'Untitled invoice'),
    templateId: template ? template.id : 'blank',
    design: createDesignSettings(templateId),
    content: createInvoiceContent(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
}

export function readJson(key, fallback) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key))
    if (Array.isArray(fallback)) return Array.isArray(parsed) ? parsed : fallback
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : fallback
  } catch {
    return fallback
  }
}

export function readSavedDesigns() {
  return readJson(INVOICES_KEY, []).filter((design) =>
    design && typeof design.id === 'string' && design.design && design.content,
  )
}

export function readInvoiceDraft() {
  const draft = readJson(INVOICE_DRAFT_KEY, null)
  return draft && typeof draft.id === 'string' && draft.design && draft.content ? draft : null
}

export function writeSavedDesigns(designs) {
  localStorage.setItem(INVOICES_KEY, JSON.stringify(designs))
}

export function writeInvoiceDraft(draft) {
  if (draft) localStorage.setItem(INVOICE_DRAFT_KEY, JSON.stringify(draft))
}

export function calculateInvoice(content) {
  const subtotal = (content.items || []).reduce((sum, item) => {
    const quantity = Number(item.quantity) || 0
    const unitPrice = Number(item.unitPrice) || 0
    return sum + quantity * unitPrice
  }, 0)
  const discountValue = Math.max(0, Number(content.discountValue) || 0)
  const discount = content.discountType === 'percent'
    ? subtotal * Math.min(discountValue, 100) / 100
    : Math.min(discountValue, subtotal)
  const taxable = Math.max(0, subtotal - discount)
  const tax = taxable * Math.max(0, Number(content.taxRate) || 0) / 100
  return { subtotal, discount, tax, total: taxable + tax }
}

export function formatMoney(value, currency = 'BDT') {
  try {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency,
      maximumFractionDigits: 2,
    }).format(Number(value) || 0)
  } catch {
    return `${currency} ${(Number(value) || 0).toFixed(2)}`
  }
}
