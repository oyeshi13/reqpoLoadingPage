import { useState } from 'react'
import {
  AlignLeft, ArrowDown, ArrowLeft, ArrowUp, Check, ChevronDown, Download,
  Eye, Plus, Printer, Save, Trash2, Upload, X,
} from 'lucide-react'
import InvoicePreview from './InvoicePreview'
import { invoiceTemplates, sectionCatalog } from './invoiceData'

function Field({ label, value, onChange, type = 'text', placeholder, min, max, step, rows }) {
  const Control = rows ? 'textarea' : 'input'
  return (
    <label className="invoice-field">
      <span>{label}</span>
      <Control
        type={rows ? undefined : type}
        value={value ?? ''}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        min={min}
        max={max}
        step={step}
        rows={rows}
      />
    </label>
  )
}

function DesignControls({ active, onDesignChange, onTemplateChange }) {
  const { design } = active
  const [draggedSection, setDraggedSection] = useState('')
  const availableSections = sectionCatalog.filter((section) => !design.sections.includes(section.id))
  const updateSections = (sections) => onDesignChange({ sections })
  const reorder = (from, to) => {
    const list = [...design.sections]
    const source = list.indexOf(from)
    const target = list.indexOf(to)
    if (source < 0 || target < 0) return
    list.splice(target, 0, ...list.splice(source, 1))
    updateSections(list)
  }

  return (
    <div className="invoice-control-scroll">
      <div className="invoice-panel-title"><span>DESIGN STUDIO</span><h2>Make it yours</h2><p>Change the whole document, then fine-tune each section.</p></div>
      <details className="invoice-accordion" open>
        <summary>Starting template <ChevronDown size={15} /></summary>
        <label className="invoice-field"><span>Choose a design</span><select value={active.templateId} onChange={(event) => onTemplateChange(event.target.value)}><option value="blank">Blank canvas</option>{invoiceTemplates.map((template) => <option key={template.id} value={template.id}>{template.category} · {template.name}</option>)}</select></label>
      </details>
      <details className="invoice-accordion" open>
        <summary>Color &amp; type <ChevronDown size={15} /></summary>
        <div className="invoice-color-fields">
          <label className="invoice-color-field"><span>Accent</span><input aria-label="Accent color" type="color" value={design.accent} onChange={(event) => onDesignChange({ accent: event.target.value })} /></label>
          <label className="invoice-color-field"><span>Paper</span><input aria-label="Paper color" type="color" value={design.paper} onChange={(event) => onDesignChange({ paper: event.target.value })} /></label>
        </div>
        <div className="invoice-color-swatches">{['#168b79', '#263d68', '#e16e42', '#845c76', '#365f4b', '#557d91', '#33443d'].map((color) => <button key={color} type="button" aria-label={`Use ${color} accent`} title={`Accent ${color}`} style={{ background: color }} onClick={() => onDesignChange({ accent: color })} />)}</div>
        <label className="invoice-field"><span>Font family</span><select value={design.font} onChange={(event) => onDesignChange({ font: event.target.value })}><option>Inter</option><option>Arial</option><option>Georgia</option></select></label>
        <label className="invoice-range-field"><span>Document text size <strong>{design.fontSize}px</strong></span><input type="range" min="9" max="14" value={design.fontSize} onChange={(event) => onDesignChange({ fontSize: Number(event.target.value) })} /></label>
      </details>
      <details className="invoice-accordion" open>
        <summary>Page &amp; spacing <ChevronDown size={15} /></summary>
        <div className="invoice-inline-fields">
          <label className="invoice-field"><span>Page size</span><select value={design.pageSize} onChange={(event) => onDesignChange({ pageSize: event.target.value })}><option>A4</option><option>Letter</option></select></label>
          <label className="invoice-field"><span>Orientation</span><select value={design.orientation} onChange={(event) => onDesignChange({ orientation: event.target.value })}><option>Portrait</option><option>Landscape</option></select></label>
        </div>
        <label className="invoice-range-field"><span>Page margins <strong>{design.margin} mm</strong></span><input type="range" min="8" max="28" value={design.margin} onChange={(event) => onDesignChange({ margin: Number(event.target.value) })} /></label>
        <label className="invoice-range-field"><span>Section spacing <strong>{design.spacing}px</strong></span><input type="range" min="6" max="30" value={design.spacing} onChange={(event) => onDesignChange({ spacing: Number(event.target.value) })} /></label>
      </details>
      <details className="invoice-accordion">
        <summary>Style details <ChevronDown size={15} /></summary>
        <label className="invoice-field"><span>Header style</span><select value={design.headerStyle} onChange={(event) => onDesignChange({ headerStyle: event.target.value })}><option value="line">Fine rule</option><option value="split">Split header</option><option value="band">Color band</option><option value="block">Color block</option><option value="center">Centered</option><option value="traditional">Traditional</option></select></label>
        <label className="invoice-field"><span>Items table</span><select value={design.tableStyle} onChange={(event) => onDesignChange({ tableStyle: event.target.value })}><option value="rules">Fine rules</option><option value="striped">Soft stripes</option><option value="boxed">Boxed grid</option><option value="minimal">Minimal</option></select></label>
        <label className="invoice-field"><span>Totals style</span><select value={design.totalsStyle} onChange={(event) => onDesignChange({ totalsStyle: event.target.value })}><option value="plain">Plain</option><option value="card">Soft card</option><option value="band">Accent band</option><option value="outline">Outlined</option></select></label>
        <label className="invoice-field"><span>Footer style</span><select value={design.footerStyle} onChange={(event) => onDesignChange({ footerStyle: event.target.value })}><option value="simple">Simple</option><option value="band">Accent band</option></select></label>
      </details>
      <details className="invoice-accordion" open>
        <summary>Page sections <ChevronDown size={15} /></summary>
        <p className="invoice-control-hint">Drag to reorder, or use the arrows. Click a section in the preview to edit its layout.</p>
        <div className="invoice-section-list">
          {design.sections.map((id, index) => {
            const section = sectionCatalog.find((item) => item.id === id)
            if (!section) return null
            return (
              <div className={`invoice-section-row ${draggedSection === id ? 'dragging' : ''}`} key={id} draggable onDragStart={(event) => { setDraggedSection(id); event.dataTransfer.setData('text/plain', id) }} onDragEnd={() => setDraggedSection('')} onDragOver={(event) => event.preventDefault()} onDrop={(event) => { event.preventDefault(); reorder(event.dataTransfer.getData('text/plain'), id); setDraggedSection('') }}>
                <span className="invoice-drag-handle" aria-hidden="true">⠿</span>
                <span className="invoice-section-name">{section.label}</span>
                <button type="button" disabled={index === 0} title="Move up" aria-label={`Move ${section.label} up`} onClick={() => reorder(id, design.sections[index - 1])}><ArrowUp size={13} /></button>
                <button type="button" disabled={index === design.sections.length - 1} title="Move down" aria-label={`Move ${section.label} down`} onClick={() => reorder(id, design.sections[index + 1])}><ArrowDown size={13} /></button>
                {!section.required && <button type="button" title={`Remove ${section.label}`} aria-label={`Remove ${section.label}`} onClick={() => updateSections(design.sections.filter((item) => item !== id))}><X size={14} /></button>}
              </div>
            )
          })}
        </div>
        {availableSections.length > 0 && <label className="invoice-add-section"><Plus size={15} /><span>Add optional section</span><select aria-label="Add optional section" value="" onChange={(event) => { if (event.target.value) updateSections([...design.sections, event.target.value]) }}><option value="">Choose…</option>{availableSections.map((section) => <option key={section.id} value={section.id}>{section.label}</option>)}</select></label>}
      </details>
      <button type="button" className="invoice-reset-button" onClick={() => onTemplateChange(active.templateId)}>Reset design to template defaults</button>
    </div>
  )
}

function ContactFields({ title, value, onChange, includeCompany = false, includeTax = false }) {
  const patch = (key, next) => onChange({ ...value, [key]: next })
  return (
    <details className="invoice-accordion invoice-content-group" open>
      <summary>{title}<ChevronDown size={15} /></summary>
      <Field label="Name" value={value.name} onChange={(next) => patch('name', next)} />
      {includeCompany && <Field label="Company" value={value.company} onChange={(next) => patch('company', next)} />}
      <Field label="Address" value={value.address} rows={2} onChange={(next) => patch('address', next)} />
      <div className="invoice-inline-fields"><Field label="Email" type="email" value={value.email} onChange={(next) => patch('email', next)} /><Field label="Phone" value={value.phone} onChange={(next) => patch('phone', next)} /></div>
      {includeTax && <Field label="Business / tax ID" value={value.taxId} onChange={(next) => patch('taxId', next)} />}
    </details>
  )
}

function ContentControls({ active, onContentChange, onDesignChange }) {
  const { content, design } = active
  const [logoError, setLogoError] = useState('')
  const patchContent = (patch) => onContentChange({ ...content, ...patch })
  const patchLabels = (patch) => patchContent({ labels: { ...content.labels, ...patch } })
  const patchItem = (id, patch) => patchContent({ items: content.items.map((item) => item.id === id ? { ...item, ...patch } : item) })
  const addItem = () => patchContent({ items: [...content.items, { id: `item-${Date.now()}`, description: 'New service', quantity: 1, unitPrice: 0 }] })
  const uploadLogo = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) { setLogoError('Choose an image file.'); return }
    if (file.size > 2 * 1024 * 1024) { setLogoError('Choose an image smaller than 2 MB.'); return }
    const reader = new FileReader()
    reader.onload = () => {
      patchContent({ seller: { ...content.seller, logo: String(reader.result) } })
      setLogoError('')
    }
    reader.onerror = () => setLogoError('This image could not be read.')
    reader.readAsDataURL(file)
  }
  const reorderColumn = (id, delta) => {
    const columns = [...design.columns]
    const index = columns.findIndex((column) => column.id === id)
    const target = Math.max(0, Math.min(columns.length - 1, index + delta))
    if (index < 0 || index === target) return
    ;[columns[index], columns[target]] = [columns[target], columns[index]]
    onDesignChange({ columns })
  }

  return (
    <div className="invoice-control-scroll">
      <div className="invoice-panel-title"><span>INVOICE CONTENT</span><h2>Fill in the details</h2><p>Content stays intact when you switch templates.</p></div>
      <details className="invoice-accordion" open>
        <summary>Invoice details<ChevronDown size={15} /></summary>
        <Field label="Invoice title" value={content.invoiceTitle} onChange={(value) => patchContent({ invoiceTitle: value })} />
        <div className="invoice-inline-fields"><Field label="Invoice number" value={content.invoiceNumber} onChange={(value) => patchContent({ invoiceNumber: value })} /><label className="invoice-field"><span>Currency</span><select value={content.currency} onChange={(event) => patchContent({ currency: event.target.value })}><option value="BDT">BDT · Taka</option><option value="USD">USD · US Dollar</option><option value="EUR">EUR · Euro</option><option value="GBP">GBP · Pound</option></select></label></div>
        <div className="invoice-inline-fields"><Field label="Issue date" type="date" value={content.issueDate} onChange={(value) => patchContent({ issueDate: value })} /><Field label="Due date" type="date" value={content.dueDate} onChange={(value) => patchContent({ dueDate: value })} /></div>
      </details>
      <details className="invoice-accordion" open>
        <summary>Your business<ChevronDown size={15} /></summary>
        <ContactFields title="Company details" value={content.seller} onChange={(seller) => patchContent({ seller })} includeTax />
        <label className="invoice-upload-logo"><Upload size={15} /><span>{content.seller.logo ? 'Replace company logo' : 'Upload company logo'}</span><input aria-label="Upload company logo" type="file" accept="image/*" onChange={uploadLogo} /></label>
        {content.seller.logo && <button type="button" className="invoice-remove-logo" onClick={() => patchContent({ seller: { ...content.seller, logo: '' } })}>Remove logo</button>}
        {logoError && <p className="invoice-validation-message" role="alert">{logoError}</p>}
      </details>
      <ContactFields title="Customer details" value={content.customer} onChange={(customer) => patchContent({ customer })} includeCompany />
      <details className="invoice-accordion" open>
        <summary>Line items<ChevronDown size={15} /></summary>
        <div className="invoice-item-editor-list">{content.items.map((item, index) => (
          <div className="invoice-item-editor" key={item.id}>
            <div className="invoice-item-editor-heading"><strong>Item {index + 1}</strong><button type="button" title="Remove item" aria-label={`Remove item ${index + 1}`} onClick={() => patchContent({ items: content.items.filter((entry) => entry.id !== item.id) })}><Trash2 size={14} /></button></div>
            <Field label="Description" value={item.description} onChange={(value) => patchItem(item.id, { description: value })} />
            <div className="invoice-inline-fields"><Field label="Quantity" type="number" min="0" step="0.01" value={item.quantity} onChange={(value) => patchItem(item.id, { quantity: value })} /><Field label="Unit price" type="number" min="0" step="0.01" value={item.unitPrice} onChange={(value) => patchItem(item.id, { unitPrice: value })} /></div>
          </div>
        ))}</div>
        <button type="button" className="invoice-add-item" onClick={addItem}><Plus size={15} />Add line item</button>
      </details>
      <details className="invoice-accordion" open>
        <summary>Tax &amp; discount<ChevronDown size={15} /></summary>
        <div className="invoice-inline-fields"><Field label="Tax rate (%)" type="number" min="0" step="0.1" value={content.taxRate} onChange={(value) => patchContent({ taxRate: value })} /><Field label="Discount" type="number" min="0" step="0.1" value={content.discountValue} onChange={(value) => patchContent({ discountValue: value })} /></div>
        <label className="invoice-field"><span>Discount type</span><select value={content.discountType} onChange={(event) => patchContent({ discountType: event.target.value })}><option value="percent">Percentage</option><option value="fixed">Fixed amount</option></select></label>
      </details>
      <details className="invoice-accordion">
        <summary>Labels &amp; column layout<ChevronDown size={15} /></summary>
        <Field label="Subtotal label" value={content.labels.subtotal} onChange={(value) => patchLabels({ subtotal: value })} />
        <Field label="Tax label" value={content.labels.tax} onChange={(value) => patchLabels({ tax: value })} />
        <Field label="Discount label" value={content.labels.discount} onChange={(value) => patchLabels({ discount: value })} />
        <Field label="Grand total label" value={content.labels.total} onChange={(value) => patchLabels({ total: value })} />
        <div className="invoice-column-editor">{design.columns.map((column, index) => <div key={column.id}><input type="checkbox" checked={column.visible} aria-label={`Show ${column.label} column`} onChange={(event) => onDesignChange({ columns: design.columns.map((entry) => entry.id === column.id ? { ...entry, visible: event.target.checked } : entry) })} /><Field label="Column label" value={column.label} onChange={(value) => onDesignChange({ columns: design.columns.map((entry) => entry.id === column.id ? { ...entry, label: value } : entry) })} /><button type="button" disabled={index === 0} aria-label={`Move ${column.label} column up`} onClick={() => reorderColumn(column.id, -1)}><ArrowUp size={13} /></button><button type="button" disabled={index === design.columns.length - 1} aria-label={`Move ${column.label} column down`} onClick={() => reorderColumn(column.id, 1)}><ArrowDown size={13} /></button></div>)}</div>
      </details>
      <details className="invoice-accordion">
        <summary>Payment, notes &amp; footer<ChevronDown size={15} /></summary>
        <Field label="Payment information" value={content.payment} rows={3} onChange={(value) => patchContent({ payment: value })} />
        <Field label="Notes" value={content.notes} rows={2} onChange={(value) => patchContent({ notes: value })} />
        <Field label="Terms & conditions" value={content.terms} rows={3} onChange={(value) => patchContent({ terms: value })} />
        <Field label="Signature name" value={content.signature} onChange={(value) => patchContent({ signature: value })} />
        <Field label="Footer text" value={content.footer} onChange={(value) => patchContent({ footer: value })} />
      </details>
      <details className="invoice-accordion">
        <summary>Custom text fields<ChevronDown size={15} /></summary>
        {(content.customFields || []).map((field) => <div className="invoice-custom-editor" key={field.id}><Field label="Custom label" value={field.label} onChange={(label) => patchContent({ customFields: content.customFields.map((item) => item.id === field.id ? { ...item, label } : item) })} /><Field label="Custom text" value={field.value} rows={2} onChange={(value) => patchContent({ customFields: content.customFields.map((item) => item.id === field.id ? { ...item, value } : item) })} /><button type="button" aria-label={`Remove ${field.label || 'custom field'}`} onClick={() => patchContent({ customFields: content.customFields.filter((item) => item.id !== field.id) })}><Trash2 size={14} />Remove field</button></div>)}
        <button type="button" className="invoice-add-item" onClick={() => patchContent({ customFields: [...(content.customFields || []), { id: `custom-${Date.now()}`, label: 'New detail', value: '' }] })}><Plus size={15} />Add custom field</button>
      </details>
    </div>
  )
}

function ElementControls({ active, selectedSection, onDesignChange }) {
  const { design } = active
  const sectionName = sectionCatalog.find((section) => section.id === selectedSection)?.label || 'Invoice page'
  const layout = design.sectionLayout?.[selectedSection] || {}
  const patchLayout = (patch) => onDesignChange({ sectionLayout: { ...design.sectionLayout, [selectedSection]: { ...layout, ...patch } } })
  return (
    <div className="invoice-control-scroll">
      <div className="invoice-panel-title"><span>ELEMENT SETTINGS</span><h2>{sectionName}</h2><p>Select any section in the preview to focus its layout.</p></div>
      <details className="invoice-accordion" open>
        <summary>Position &amp; size<ChevronDown size={15} /></summary>
        <label className="invoice-field"><span>Alignment</span><select value={layout.align || 'left'} onChange={(event) => patchLayout({ align: event.target.value })}><option value="left">Left</option><option value="center">Center</option><option value="right">Right</option></select></label>
        <label className="invoice-range-field"><span>Section width <strong>{layout.width || 100}%</strong></span><input type="range" min="50" max="100" step="5" value={layout.width || 100} onChange={(event) => patchLayout({ width: Number(event.target.value) })} /></label>
        <p className="invoice-control-hint">Section alignment and width update the live document preview.</p>
      </details>
      {selectedSection === 'header' && <div className="invoice-style-callout"><AlignLeft size={17} /><div><strong>Header styling</strong><span>Set the header structure from the Design panel. Your logo and business details are in Content.</span></div></div>}
      {selectedSection === 'items' && <div className="invoice-style-callout"><Check size={17} /><div><strong>Table styling</strong><span>Toggle, rename and reorder table columns from the Content panel.</span></div></div>}
      {selectedSection === 'totals' && <div className="invoice-style-callout"><Check size={17} /><div><strong>Live calculations</strong><span>Subtotal, discount, tax and total recalculate from your line items.</span></div></div>}
      <button type="button" className="invoice-secondary-button" onClick={() => onDesignChange({ sectionLayout: { ...design.sectionLayout, [selectedSection]: { align: 'left', width: 100 } } })}>Reset this section</button>
    </div>
  )
}

export default function InvoiceEditor({
  active,
  selectedSection,
  onChange,
  onTemplateChange,
  onSectionSelect,
  onSave,
  onSaveAs,
  onPreview,
  onGallery,
  onPrint,
  hasSaved,
  isDirty,
  saveState,
}) {
  const [rightTab, setRightTab] = useState('content')
  const [mobileTab, setMobileTab] = useState('preview')
  const patchDesign = (patch) => onChange({ ...active, design: { ...active.design, ...patch }, updatedAt: new Date().toISOString() })
  const patchContent = (content) => onChange({ ...active, content, updatedAt: new Date().toISOString() })
  const selectSection = (section) => {
    onSectionSelect(section)
    setRightTab('element')
  }

  return (
    <div className="invoice-editor-page">
      <header className="invoice-editor-toolbar">
        <button type="button" className="invoice-back-button" onClick={onGallery} title="Back to invoice designs"><ArrowLeft size={18} /><span>Designs</span></button>
        <div className="invoice-document-name"><input aria-label="Design name" value={active.name} onChange={(event) => onChange({ ...active, name: event.target.value, updatedAt: new Date().toISOString() })} /><span className={`invoice-save-indicator ${saveState === 'Saving' ? 'saving' : ''}`}>{saveState === 'Saving' ? 'Saving draft…' : hasSaved && isDirty ? 'Unsaved changes' : hasSaved ? 'Saved' : 'Draft saved locally'}</span></div>
        <div className="invoice-toolbar-actions">
          {hasSaved && isDirty && <button type="button" className="invoice-secondary-button" onClick={onSave}><Save size={16} />Save changes</button>}
          <button type="button" className="invoice-secondary-button" onClick={onSaveAs}><Save size={16} />{hasSaved ? 'Save as…' : 'Save design'}</button>
          <button type="button" className="invoice-secondary-button invoice-preview-action" onClick={onPreview}><Eye size={16} />Preview</button>
          <button type="button" className="invoice-primary-button" title="Choose Save as PDF in the print dialog" onClick={onPrint}><Download size={16} />Download PDF</button>
        </div>
      </header>
      <nav className="invoice-mobile-tabs" aria-label="Editor panels">
        <button type="button" className={mobileTab === 'design' ? 'active' : ''} onClick={() => setMobileTab('design')}>Design</button>
        <button type="button" className={mobileTab === 'preview' ? 'active' : ''} onClick={() => setMobileTab('preview')}>Preview</button>
        <button type="button" className={mobileTab === 'content' ? 'active' : ''} onClick={() => setMobileTab('content')}>Content</button>
      </nav>
      <div className={`invoice-editor-grid invoice-mobile-show-${mobileTab}`}>
        <aside className="invoice-editor-panel invoice-design-panel"><DesignControls active={active} onDesignChange={patchDesign} onTemplateChange={onTemplateChange} /></aside>
        <main className="invoice-preview-workspace">
          <div className="invoice-preview-caption"><div><span className="invoice-live-dot" />Live preview</div><span>Click a section to adjust its layout</span></div>
          <div className="invoice-document-stage"><InvoicePreview invoice={active.content} design={active.design} selectedSection={selectedSection} onSelect={selectSection} /></div>
          <div className="invoice-stage-footer"><span>Changes are saved to this browser as you work.</span><button type="button" onClick={onPrint}><Printer size={15} />Print or save as PDF</button></div>
        </main>
        <aside className="invoice-editor-panel invoice-content-panel">
          <div className="invoice-right-tabs" role="tablist" aria-label="Document settings">
            <button type="button" role="tab" aria-selected={rightTab === 'content'} className={rightTab === 'content' ? 'active' : ''} onClick={() => setRightTab('content')}>Content</button>
            <button type="button" role="tab" aria-selected={rightTab === 'element'} className={rightTab === 'element' ? 'active' : ''} onClick={() => setRightTab('element')}>Element</button>
          </div>
          {rightTab === 'content'
            ? <ContentControls active={active} onContentChange={patchContent} onDesignChange={patchDesign} />
            : <ElementControls active={active} selectedSection={selectedSection} onDesignChange={patchDesign} />}
        </aside>
      </div>
    </div>
  )
}
