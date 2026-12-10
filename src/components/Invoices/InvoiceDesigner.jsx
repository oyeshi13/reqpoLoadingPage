import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, Check, Save, X } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import InvoiceEditor from './InvoiceEditor'
import InvoicePreview from './InvoicePreview'
import TemplateGallery from './TemplateGallery'
import {
  clone, createDesignSettings, createInvoiceDesign, makeId, readInvoiceDraft,
  readSavedDesigns, writeInvoiceDraft, writeSavedDesigns,
} from './invoiceData'
import './invoices.css'

function comparable(design) {
  if (!design) return ''
  return JSON.stringify({ name: design.name, templateId: design.templateId, design: design.design, content: design.content })
}

function SaveDesignDialog({ initialName, onClose, onSave }) {
  const [name, setName] = useState(initialName || 'My invoice design')
  return (
    <div className="invoice-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <form className="invoice-save-dialog" role="dialog" aria-modal="true" aria-labelledby="invoice-save-title" onSubmit={(event) => { event.preventDefault(); onSave(name.trim()) }}>
        <button type="button" className="invoice-modal-close" onClick={onClose} aria-label="Close save dialog"><X size={18} /></button>
        <span className="invoice-modal-mark"><Save size={19} /></span>
        <h2 id="invoice-save-title">Save your design</h2>
        <p>Give this layout a name so it’s easy to find next time.</p>
        <label className="invoice-field"><span>Design name</span><input autoFocus required maxLength={70} value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Northstar standard invoice" /></label>
        <div className="invoice-modal-actions"><button type="button" className="invoice-secondary-button" onClick={onClose}>Cancel</button><button type="submit" className="invoice-primary-button"><Check size={16} />Save design</button></div>
      </form>
    </div>
  )
}

export default function InvoiceDesigner() {
  const location = useLocation()
  const navigate = useNavigate()
  const [savedDesigns, setSavedDesigns] = useState(readSavedDesigns)
  const [active, setActive] = useState(null)
  const [selectedSection, setSelectedSection] = useState('header')
  const [showSaveDialog, setShowSaveDialog] = useState(false)
  const [saveName, setSaveName] = useState('')
  const [saveState, setSaveState] = useState('Saved')
  const [storageError, setStorageError] = useState('')
  const pendingDraftSave = useRef(null)
  const routeMatch = location.pathname.match(/^\/invoices\/(edit|preview)\/([^/]+)$/)
  const routeMode = routeMatch?.[1]
  const routeId = routeMatch?.[2]
  const activeDesign = useMemo(() => {
    if (!routeId) return null
    if (active?.id === routeId) return active
    const draft = readInvoiceDraft()
    const saved = savedDesigns.find((item) => item.id === routeId)
    const design = draft?.id === routeId ? draft : saved
    return design ? clone(design) : null
  }, [routeId, active, savedDesigns])

  useEffect(() => {
    if (routeId && !activeDesign) navigate('/invoices', { replace: true })
  }, [routeId, activeDesign, navigate])

  useEffect(() => () => window.clearTimeout(pendingDraftSave.current), [])

  const savedDesign = useMemo(() => savedDesigns.find((item) => item.id === activeDesign?.id), [savedDesigns, activeDesign?.id])
  const isDirty = Boolean(savedDesign && comparable(activeDesign) !== comparable(savedDesign))

  const persistDraft = (design) => {
    try {
      writeInvoiceDraft(design)
      setSaveState('Saved')
      setStorageError('')
    } catch (error) {
      setSaveState('Storage error')
      setStorageError(`The draft could not be saved (${error?.name || 'storage error'}). Check available local storage and try again.`)
    }
  }

  const queueDraftSave = (design) => {
    setSaveState('Saving')
    window.clearTimeout(pendingDraftSave.current)
    pendingDraftSave.current = window.setTimeout(() => persistDraft(design), 180)
  }

  const openNew = (templateId) => {
    const design = createInvoiceDesign(templateId)
    setSelectedSection('header')
    setActive(design)
    persistDraft(design)
    navigate(`/invoices/edit/${design.id}`)
  }

  const openSaved = (design) => {
    setSelectedSection('header')
    const copy = clone(design)
    setActive(copy)
    persistDraft(copy)
    navigate(`/invoices/edit/${copy.id}`)
  }

  const updateActive = (design) => {
    setActive(design)
    queueDraftSave(design)
  }

  const chooseTemplate = (templateId) => {
    if (!activeDesign) return
    const updated = {
      ...activeDesign,
      templateId,
      design: createDesignSettings(templateId),
      updatedAt: new Date().toISOString(),
    }
    updateActive(updated)
  }

  const persistSaved = (next) => {
    try {
      writeSavedDesigns(next)
      setSavedDesigns(next)
      setStorageError('')
      setSaveState('Saved')
      return true
    } catch {
      setStorageError('Your saved designs could not be written to this browser. Check available local storage and try again.')
      return false
    }
  }

  const saveDesign = (name) => {
    if (!activeDesign || !name) return
    const now = new Date().toISOString()
    const existing = savedDesigns.find((item) => item.id === activeDesign.id)
    const updated = { ...activeDesign, name, createdAt: existing?.createdAt || now, updatedAt: now }
    const next = existing
      ? savedDesigns.map((item) => item.id === updated.id ? updated : item)
      : [updated, ...savedDesigns]
    if (persistSaved(next)) {
      setActive(updated)
      persistDraft(updated)
      setShowSaveDialog(false)
    }
  }

  const duplicateDesign = (design) => {
    const now = new Date().toISOString()
    const duplicate = { ...clone(design), id: makeId('design'), name: `${design.name} copy`, createdAt: now, updatedAt: now }
    persistSaved([duplicate, ...savedDesigns])
  }

  const deleteDesign = (id) => {
    const design = savedDesigns.find((item) => item.id === id)
    if (!design || !window.confirm(`Delete the saved design "${design.name}"?`)) return
    persistSaved(savedDesigns.filter((item) => item.id !== id))
  }

  const saveCurrent = () => {
    if (activeDesign) saveDesign(activeDesign.name)
  }

  const showSaveAs = () => {
    setSaveName(activeDesign?.name || 'My invoice design')
    setShowSaveDialog(true)
  }

  const goToGallery = () => navigate('/invoices')
  const goToPreview = () => activeDesign && navigate(`/invoices/preview/${activeDesign.id}`)
  const printInvoice = () => {
    const cleanup = () => {
      document.body.classList.remove('invoice-print-mode')
      window.removeEventListener('afterprint', cleanup)
    }
    document.body.classList.add('invoice-print-mode')
    window.addEventListener('afterprint', cleanup, { once: true })
    window.print()
    window.setTimeout(cleanup, 1000)
  }

  if (routeMode === 'preview' && activeDesign) {
    return (
      <div className="invoice-full-preview">
        <header className="invoice-full-preview-toolbar">
          <button type="button" className="invoice-back-button" onClick={() => navigate(`/invoices/edit/${activeDesign.id}`)}><ArrowLeft size={17} />Back to editor</button>
          <div><span>PREVIEW MODE</span><strong>{activeDesign.name}</strong></div>
          <button type="button" className="invoice-primary-button" title="Choose Save as PDF in the print dialog" onClick={printInvoice}><span>Download PDF</span></button>
        </header>
        <div className="invoice-full-preview-stage"><InvoicePreview invoice={activeDesign.content} design={activeDesign.design} selectedSection="" onSelect={() => {}} readOnly /></div>
      </div>
    )
  }

  if (routeMode === 'edit' && activeDesign) {
    return (
      <>
        <InvoiceEditor
          active={activeDesign}
          selectedSection={selectedSection}
          onChange={updateActive}
          onTemplateChange={chooseTemplate}
          onSectionSelect={(section) => setSelectedSection(section)}
          onSave={saveCurrent}
          onSaveAs={showSaveAs}
          onPreview={goToPreview}
          onGallery={goToGallery}
          onPrint={printInvoice}
          hasSaved={Boolean(savedDesign)}
          isDirty={isDirty}
          saveState={saveState}
        />
        {storageError && <div className="invoice-storage-error" role="alert">{storageError}<button type="button" onClick={() => setStorageError('')} aria-label="Dismiss storage warning"><X size={15} /></button></div>}
        {showSaveDialog && <SaveDesignDialog initialName={saveName} onClose={() => setShowSaveDialog(false)} onSave={saveDesign} />}
      </>
    )
  }

  return (
    <>
      <TemplateGallery
        savedDesigns={savedDesigns}
        onChoose={openNew}
        onOpen={openSaved}
        onDuplicate={duplicateDesign}
        onDelete={deleteDesign}
      />
      {storageError && <div className="invoice-storage-error" role="alert">{storageError}<button type="button" onClick={() => setStorageError('')} aria-label="Dismiss storage warning"><X size={15} /></button></div>}
    </>
  )
}
