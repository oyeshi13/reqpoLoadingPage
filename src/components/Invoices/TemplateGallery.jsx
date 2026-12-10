import { useState } from 'react'
import { ArrowUpRight, Copy, FilePlus2, FileText, Plus, Trash2 } from 'lucide-react'
import { invoiceTemplates, templateCategories } from './invoiceData'

function MiniInvoice({ design }) {
  const accent = design.accent || '#3e8170'
  const headerStyle = design.headerStyle || 'line'
  const tableStyle = design.tableStyle || 'rules'
  return (
    <div className={`invoice-mini invoice-mini--${headerStyle} invoice-mini-table--${tableStyle}`} style={{ '--mini-accent': accent }}>
      <div className="invoice-mini-top">
        <div className="invoice-mini-brand"><i /> <span /><b /><b /></div>
        <div className="invoice-mini-word">INVOICE</div>
      </div>
      <div className="invoice-mini-meta"><i /><i /><i /></div>
      <div className="invoice-mini-parties"><span><i /><i /><i /></span><span><i /><i /><i /></span></div>
      <div className="invoice-mini-table">
        <div /><div /><div /><div />
        <i /><i /><i /><i />
        <i /><i /><i /><i />
        <i /><i /><i /><i />
      </div>
      <div className="invoice-mini-bottom"><span /><span /></div>
    </div>
  )
}

function TemplateCard({ template, onChoose }) {
  return (
    <button className="invoice-template-card" type="button" onClick={() => onChoose(template.id)}>
      <div className="invoice-template-art"><MiniInvoice design={template} /><span className="invoice-template-open">Use template <ArrowUpRight size={15} /></span></div>
      <div className="invoice-template-meta"><span className="invoice-category">{template.category}</span><strong>{template.name}</strong><p>{template.description}</p></div>
    </button>
  )
}

function SavedCard({ design, onOpen, onDuplicate, onDelete }) {
  return (
    <article className="invoice-saved-card">
      <button type="button" className="invoice-saved-open" onClick={() => onOpen(design)}>
        <div className="invoice-template-art"><MiniInvoice design={design.design} /></div>
        <div className="invoice-template-meta"><span className="invoice-category">Saved design</span><strong>{design.name}</strong><p>Edited {new Date(design.updatedAt).toLocaleDateString()}</p></div>
      </button>
      <div className="invoice-saved-actions">
        <button type="button" onClick={() => onOpen(design)}><FileText size={15} />Open design</button>
        <button type="button" title={`Duplicate ${design.name}`} aria-label={`Duplicate ${design.name}`} onClick={() => onDuplicate(design)}><Copy size={15} /></button>
        <button type="button" title={`Delete ${design.name}`} aria-label={`Delete ${design.name}`} onClick={() => onDelete(design.id)}><Trash2 size={15} /></button>
      </div>
    </article>
  )
}

export default function TemplateGallery({ savedDesigns, onChoose, onOpen, onDuplicate, onDelete }) {
  const [category, setCategory] = useState('All styles')
  const [view, setView] = useState('templates')
  const visibleTemplates = category === 'All styles'
    ? invoiceTemplates
    : invoiceTemplates.filter((template) => template.category === category)

  return (
    <div className="invoice-gallery">
      <header className="invoice-gallery-heading">
        <div>
          <span className="invoice-eyebrow">YOUR NEXT GREAT DOCUMENT</span>
          <h1>Invoice designer</h1>
          <p>Make every detail feel like your business. Pick a starting point or create your own.</p>
        </div>
        <div className="invoice-gallery-tabs" role="tablist" aria-label="Invoice designs">
          <button type="button" role="tab" aria-selected={view === 'templates'} className={view === 'templates' ? 'active' : ''} onClick={() => setView('templates')}>Explore templates</button>
          <button type="button" role="tab" aria-selected={view === 'saved'} className={view === 'saved' ? 'active' : ''} onClick={() => setView('saved')}>Saved designs <span>{savedDesigns.length}</span></button>
        </div>
      </header>

      {view === 'templates' ? (
        <>
          <section className="invoice-gallery-feature">
            <div className="invoice-feature-copy">
              <span className="invoice-eyebrow">DESIGNED FOR YOUR DETAILS</span>
              <h2>More than a template.<br />A style that’s yours.</h2>
              <p>Change the layout, move sections, tune the colors and make the invoice work for the way you do business.</p>
              <button type="button" className="invoice-primary-button" onClick={() => onChoose('blank')}><FilePlus2 size={17} />Start with a blank invoice</button>
            </div>
            <div className="invoice-feature-stack" aria-hidden="true">
              <div className="invoice-feature-paper feature-paper-back"><i /><i /><i /><b /></div>
              <div className="invoice-feature-paper feature-paper-front"><i /><span>INVOICE</span><b /></div>
            </div>
          </section>
          <div className="invoice-gallery-subhead">
            <div><h2>Find your look</h2><p>Every design stays fully editable.</p></div>
            <span className="invoice-template-count">{invoiceTemplates.length} original templates</span>
          </div>
          <div className="invoice-category-list" aria-label="Filter by template category">
            {['All styles', ...templateCategories].map((item) => <button key={item} type="button" className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
          <div className="invoice-template-grid">
            {visibleTemplates.map((template) => <TemplateCard key={template.id} template={template} onChoose={onChoose} />)}
            {category === 'All styles' && <button className="invoice-blank-card" type="button" onClick={() => onChoose('blank')}><span><Plus size={23} /></span><strong>Blank canvas</strong><small>Build a layout from the ground up</small></button>}
          </div>
        </>
      ) : (
        <section className="invoice-saved-section">
          <div className="invoice-gallery-subhead"><div><h2>Your saved designs</h2><p>Pick up right where you left off.</p></div></div>
          {savedDesigns.length ? (
            <div className="invoice-template-grid saved-grid">{savedDesigns.map((design) => <SavedCard key={design.id} design={design} onOpen={onOpen} onDuplicate={onDuplicate} onDelete={onDelete} />)}</div>
          ) : (
            <div className="invoice-empty-saved"><span><FileText size={25} /></span><h3>No saved designs yet</h3><p>Choose a template, make it yours, then save it here for later.</p><button className="invoice-primary-button" type="button" onClick={() => setView('templates')}>Explore templates</button></div>
          )}
        </section>
      )}
    </div>
  )
}
