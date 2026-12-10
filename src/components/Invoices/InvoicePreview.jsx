import { calculateInvoice, formatMoney } from './invoiceData'

const columnWeights = { description: 46, quantity: 12, unitPrice: 20, amount: 22 }

function makeSectionProps(design, selectedSection, onSelect, readOnly, id) {
  const layout = design.sectionLayout?.[id] || {}
  const align = layout.align || 'left'
  return {
    className: `invoice-doc-section ${selectedSection === id && !readOnly ? 'is-selected' : ''}`,
    role: readOnly ? undefined : 'button',
    tabIndex: readOnly ? undefined : 0,
    'aria-label': readOnly ? undefined : `Select ${id} section`,
    onClick: readOnly ? undefined : (event) => {
      event.stopPropagation()
      onSelect(id)
    },
    onKeyDown: readOnly ? undefined : (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        onSelect(id)
      }
    },
    style: {
      textAlign: align,
      width: `${Math.min(100, Math.max(35, Number(layout.width) || 100))}%`,
      marginLeft: align === 'right' || align === 'center' ? 'auto' : 0,
      marginRight: align === 'left' || align === 'center' ? 'auto' : 0,
    },
  }
}

function MetaLine({ label, value }) {
  return <div className="invoice-meta-line"><span>{label}</span><strong>{value || '—'}</strong></div>
}

function InvoiceHeader({ content, design, props }) {
  const invoice = (
    <div className="invoice-header-copy">
      <span className="invoice-doc-kicker">INVOICE</span>
      <h1>{content.invoiceTitle || 'INVOICE'}</h1>
      <div className="invoice-header-number">{content.invoiceNumber}</div>
      <div className="invoice-header-dates">
        <MetaLine label="Issued" value={content.issueDate} />
        <MetaLine label="Due" value={content.dueDate} />
      </div>
    </div>
  )
  const company = (
    <div className="invoice-seller">
      {content.seller.logo
        ? <img className="invoice-logo" src={content.seller.logo} alt={`${content.seller.name} logo`} />
        : <div className="invoice-logo-placeholder">{(content.seller.name || 'B').slice(0, 1)}</div>}
      <div>
        <h2>{content.seller.name}</h2>
        {content.seller.address && <p>{content.seller.address}</p>}
        <p>{[content.seller.email, content.seller.phone].filter(Boolean).join(' · ')}</p>
        {content.seller.taxId && <p>{content.seller.taxId}</p>}
      </div>
    </div>
  )
  return (
    <section {...props} className={`${props.className} invoice-doc-header invoice-header--${design.headerStyle}`}>
      {design.headerStyle === 'center' ? <>{company}{invoice}</> : <>{company}{invoice}</>}
    </section>
  )
}

export default function InvoicePreview({ invoice, design, selectedSection, onSelect, readOnly = false }) {
  const totals = calculateInvoice(invoice)
  const visibleColumns = design.columns.filter((column) => column.visible)
  const sectionProps = (id) => makeSectionProps(design, selectedSection, onSelect, readOnly, id)
  const previewStyle = {
    '--invoice-accent': design.accent,
    '--invoice-paper': design.paper,
    '--invoice-font': design.font === 'Georgia' ? 'Georgia, serif' : design.font === 'Arial' ? 'Arial, sans-serif' : 'Inter, Arial, sans-serif',
    '--invoice-font-size': `${design.fontSize}px`,
    '--invoice-margin': `${design.margin}mm`,
    '--invoice-spacing': `${design.spacing}px`,
  }
  const itemAmount = (item) => (Number(item.quantity) || 0) * (Number(item.unitPrice) || 0)
  const pageSize = design.pageSize === 'Letter' ? 'letter' : 'A4'

  return (
    <>
      <style>{`@page invoice-export { size: ${pageSize} ${design.orientation.toLowerCase()}; margin: 10mm; }`}</style>
      <article
        className={`invoice-sheet ${design.orientation === 'Landscape' ? 'landscape' : 'portrait'} ${readOnly ? 'invoice-readonly' : ''}`}
        style={previewStyle}
        aria-label={`${invoice.invoiceTitle} ${invoice.invoiceNumber}`}
      >
        {design.sections.map((section) => {
          if (section === 'header') return <InvoiceHeader key={section} content={invoice} design={design} props={sectionProps(section)} />
          if (section === 'parties') return (
            <section key={section} {...sectionProps(section)} className={`${sectionProps(section).className} invoice-parties`}>
              <div><span className="invoice-doc-label">BILL TO</span><h3>{invoice.customer.name}</h3>{invoice.customer.company && <p className="invoice-party-strong">{invoice.customer.company}</p>}<p>{invoice.customer.address}</p><p>{invoice.customer.email}</p><p>{invoice.customer.phone}</p></div>
              <div className="invoice-party-ref"><span className="invoice-doc-label">REFERENCE</span><strong>{invoice.invoiceNumber}</strong><span>Issued {invoice.issueDate}</span><span>Due {invoice.dueDate}</span></div>
            </section>
          )
          if (section === 'items') return (
            <section key={section} {...sectionProps(section)} className={`${sectionProps(section).className} invoice-items-section`}>
              <table className={`invoice-items-table invoice-table--${design.tableStyle}`}>
                <colgroup>{visibleColumns.map((column) => <col key={column.id} style={{ width: `${columnWeights[column.id] || 18}%` }} />)}</colgroup>
                <thead><tr>{visibleColumns.map((column) => <th key={column.id} className={`column-${column.id}`}>{column.label}</th>)}</tr></thead>
                <tbody>{invoice.items.map((item) => (
                  <tr key={item.id}>{visibleColumns.map((column) => {
                    let value = ''
                    if (column.id === 'description') value = item.description
                    if (column.id === 'quantity') value = item.quantity
                    if (column.id === 'unitPrice') value = formatMoney(item.unitPrice, invoice.currency)
                    if (column.id === 'amount') value = formatMoney(itemAmount(item), invoice.currency)
                    return <td key={column.id} className={`column-${column.id}`}>{value}</td>
                  })}</tr>
                ))}</tbody>
              </table>
            </section>
          )
          if (section === 'totals') return (
            <section key={section} {...sectionProps(section)} className={`${sectionProps(section).className} invoice-totals invoice-totals--${design.totalsStyle}`}>
              <div className="invoice-total-lines">
                <MetaLine label={invoice.labels.subtotal} value={formatMoney(totals.subtotal, invoice.currency)} />
                {Number(invoice.discountValue) > 0 && <MetaLine label={`${invoice.labels.discount}${invoice.discountType === 'percent' ? ` (${invoice.discountValue}%)` : ''}`} value={`− ${formatMoney(totals.discount, invoice.currency)}`} />}
                <MetaLine label={`${invoice.labels.tax} (${Number(invoice.taxRate) || 0}%)`} value={formatMoney(totals.tax, invoice.currency)} />
                <div className="invoice-total-due"><span>{invoice.labels.total}</span><strong>{formatMoney(totals.total, invoice.currency)}</strong></div>
              </div>
            </section>
          )
          if (section === 'payment') return (
            <section key={section} {...sectionProps(section)} className={`${sectionProps(section).className} invoice-note-block invoice-payment`}>
              <span className="invoice-doc-label">PAYMENT DETAILS</span><p>{invoice.payment}</p>
            </section>
          )
          if (section === 'notes') return (
            <section key={section} {...sectionProps(section)} className={`${sectionProps(section).className} invoice-note-block`}>
              <span className="invoice-doc-label">NOTE</span><p>{invoice.notes}</p>
            </section>
          )
          if (section === 'terms') return (
            <section key={section} {...sectionProps(section)} className={`${sectionProps(section).className} invoice-note-block invoice-terms`}>
              <span className="invoice-doc-label">TERMS &amp; CONDITIONS</span><p>{invoice.terms}</p>
            </section>
          )
          if (section === 'signature') return (
            <section key={section} {...sectionProps(section)} className={`${sectionProps(section).className} invoice-signature`}>
              <span className="invoice-signature-mark">{invoice.signature || ' '}</span><span>Authorized signature</span>
            </section>
          )
          if (section === 'customFields') return (
            <section key={section} {...sectionProps(section)} className={`${sectionProps(section).className} invoice-custom-fields`}>
              {invoice.customFields.length ? invoice.customFields.map((field) => <div key={field.id}><span className="invoice-doc-label">{field.label || 'Custom field'}</span><p>{field.value || '—'}</p></div>) : <div><span className="invoice-doc-label">CUSTOM DETAILS</span><p>Add a custom field from the editor.</p></div>}
            </section>
          )
          if (section === 'footer') return <footer key={section} {...sectionProps(section)} className={`${sectionProps(section).className} invoice-doc-footer invoice-footer--${design.footerStyle}`}>{invoice.footer}</footer>
          return null
        })}
      </article>
    </>
  )
}
