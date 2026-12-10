import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft, ArrowRight, BarChart3, CalendarDays, Check, ChevronDown, ChevronUp,
  Clock3, Copy, Download, Edit3, ExternalLink, Eye, FileText, GripVertical,
  Mail, Plus, Send, Trash2, Type, Upload, Users, X,
} from 'lucide-react'
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import {
  createBlankForm, exportResponsesCsv, FORMS_KEY, makeId, readForms, readResponses, RESPONSES_KEY,
  UPDATE_EVENT,
  writeForms, writeResponses,
} from './formStorage'
import './forms.css'

const questionTypes = [
  ['short-answer', 'Short answer', Type],
  ['paragraph', 'Paragraph', FileText],
  ['multiple-choice', 'Multiple choice', Check],
  ['checkboxes', 'Checkboxes', Check],
  ['dropdown', 'Dropdown', ChevronDown],
  ['date', 'Date', CalendarDays],
  ['time', 'Time', Clock3],
  ['number', 'Number', BarChart3],
  ['email', 'Email', Mail],
  ['phone', 'Phone number', FileText],
  ['rating', 'Linear scale', BarChart3],
]

function formatDate(value) {
  if (!value) return 'Not saved'
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? 'Not saved' : date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}

function formatTimestamp(value) {
  if (!value) return 'Not saved'
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? 'Not saved' : date.toLocaleString()
}

function makeQuestion(type = 'short-answer') {
  const optionTypes = ['multiple-choice', 'checkboxes', 'dropdown']
  return {
    id: makeId('question'),
    type,
    title: type === 'short-answer' ? 'Untitled question' : 'Untitled question',
    description: '',
    required: false,
    options: optionTypes.includes(type) ? ['Option 1', 'Option 2'] : [],
    min: 1,
    max: 5,
  }
}

function useFormsState() {
  const [forms, setFormsState] = useState(readForms)
  const [responses, setResponsesState] = useState(readResponses)
  useEffect(() => {
    const refresh = (key) => {
      if (!key || key === FORMS_KEY) setFormsState(readForms())
      if (!key || key === RESPONSES_KEY) setResponsesState(readResponses())
    }
    const handleStorage = (event) => refresh(event.key)
    const handleLocalUpdate = (event) => refresh(event.detail?.key)
    window.addEventListener('storage', handleStorage)
    window.addEventListener(UPDATE_EVENT, handleLocalUpdate)
    return () => {
      window.removeEventListener('storage', handleStorage)
      window.removeEventListener(UPDATE_EVENT, handleLocalUpdate)
    }
  }, [])
  const setForms = (next) => {
    const value = typeof next === 'function' ? next(readForms()) : next
    writeForms(value)
    setFormsState(value)
  }
  const setResponses = (next) => {
    const value = typeof next === 'function' ? next(readResponses()) : next
    writeResponses(value)
    setResponsesState(value)
  }
  return { forms, setForms, responses, setResponses }
}

function StatusPill({ status }) {
  return <span className={`form-status ${status}`}>{status === 'published' ? 'Published' : 'Draft'}</span>
}

function QuestionField({ question, value, onChange }) {
  const common = { id: `answer-${question.id}`, name: question.id, required: question.required }
  if (question.type === 'short-answer') return <input {...common} className="respondent-input" value={value || ''} onChange={(event) => onChange(event.target.value)} placeholder="Your answer" />
  if (question.type === 'paragraph') return <textarea {...common} className="respondent-input respondent-textarea" value={value || ''} onChange={(event) => onChange(event.target.value)} placeholder="Your answer" />
  if (question.type === 'multiple-choice') return <div className="radio-list">{question.options.map((option) => <label key={option}><input type="radio" name={question.id} value={option} checked={value === option} onChange={() => onChange(option)} />{option}</label>)}</div>
  if (question.type === 'checkboxes') return <div className="radio-list">{question.options.map((option) => <label key={option}><input type="checkbox" checked={(value || []).includes(option)} onChange={(event) => onChange(event.target.checked ? [...(value || []), option] : (value || []).filter((item) => item !== option))} />{option}</label>)}</div>
  if (question.type === 'dropdown') return <select {...common} className="respondent-input" value={value || ''} onChange={(event) => onChange(event.target.value)}><option value="">Choose</option>{question.options.map((option) => <option key={option}>{option}</option>)}</select>
  if (question.type === 'date') return <input {...common} type="date" className="respondent-input" value={value || ''} onChange={(event) => onChange(event.target.value)} />
  if (question.type === 'time') return <input {...common} type="time" className="respondent-input" value={value || ''} onChange={(event) => onChange(event.target.value)} />
  if (question.type === 'number') return <input {...common} type="number" className="respondent-input" value={value || ''} onChange={(event) => onChange(event.target.value)} />
  if (question.type === 'email') return <input {...common} type="email" className="respondent-input" value={value || ''} onChange={(event) => onChange(event.target.value)} placeholder="name@example.com" />
  if (question.type === 'phone') return <input {...common} type="tel" className="respondent-input" value={value || ''} onChange={(event) => onChange(event.target.value)} placeholder="+880" />
  if (question.type === 'rating') return <div className="rating-row"><span>{question.min}</span>{Array.from({ length: question.max - question.min + 1 }, (_, index) => question.min + index).map((rating) => <label key={rating}><input type="radio" name={question.id} checked={Number(value) === rating} onChange={() => onChange(rating)} /><span>{rating}</span></label>)}<span>{question.max}</span></div>
  return null
}

function FormsDashboard({ forms, responses, onCreate, onEdit, onPreview, onResponses, onDuplicate, onDelete, onToggleStatus, onOpenRespondent, onShare }) {
  const published = forms.filter((form) => form.status === 'published').length
  const drafts = forms.length - published
  const countFor = (form) => responses.filter((response) => response.formId === form.id).length
  return (
    <div className="forms-page">
      <div className="forms-page-heading">
        <div><div className="eyebrow">FORMS WORKSPACE</div><h1>Forms</h1><p>Create thoughtful forms and manage every response.</p></div>
        <button type="button" className="forms-primary" onClick={onCreate}><Plus size={16} />Create new form</button>
      </div>
      <div className="forms-local-demo"><span>Local Demo Mode</span> Forms and responses are stored in this browser only.</div>
      <div className="form-stat-grid">
        <article><span className="form-stat-icon mint"><FileText size={18} /></span><div><small>Total forms</small><strong>{forms.length}</strong></div></article>
        <article><span className="form-stat-icon blue"><Send size={18} /></span><div><small>Published</small><strong>{published}</strong></div></article>
        <article><span className="form-stat-icon peach"><Edit3 size={18} /></span><div><small>Drafts</small><strong>{drafts}</strong></div></article>
        <article><span className="form-stat-icon lilac"><Users size={18} /></span><div><small>Responses</small><strong>{responses.length}</strong></div></article>
      </div>
      {forms.length === 0 ? (
        <div className="forms-empty">
          <div className="forms-empty-art"><FileText size={32} /><span><Plus size={16} /></span></div>
          <h2>Create your first form</h2>
          <p>Gather registrations, feedback or partner details in a form that feels like your brand.</p>
          <button type="button" className="forms-primary" onClick={onCreate}><Plus size={16} />Create a form</button>
        </div>
      ) : (
        <div className="forms-table-card">
          <div className="forms-table-head"><span>Form</span><span>Status</span><span>Responses</span><span>Modified</span><span /></div>
          {forms.map((form) => (
            <div className="forms-table-row" key={form.id}>
              <div className="form-name-cell"><span className="form-row-icon" style={{ background: `${form.theme.primaryColor}18`, color: form.theme.primaryColor }}><FileText size={17} /></span><div><strong>{form.title || 'Untitled form'}</strong><small>{form.description || 'No description'}</small></div></div>
              <div><StatusPill status={form.status} /></div>
              <button type="button" className="response-count" onClick={() => onResponses(form)}>{countFor(form)} <small>responses</small></button>
              <span className="modified-date">{formatDate(form.updatedAt)}</span>
              <div className="form-actions">
                <button type="button" title="Edit" aria-label={`Edit ${form.title}`} onClick={() => onEdit(form)}><Edit3 size={15} /></button>
                <button type="button" title="Preview" aria-label={`Preview ${form.title}`} onClick={() => onPreview(form)}><Eye size={15} /></button>
                <button type="button" title="Responses" aria-label={`View responses for ${form.title}`} onClick={() => onResponses(form)}><BarChart3 size={15} /></button>
                {form.status === 'published' && <button type="button" title="Share form" aria-label={`Share ${form.title}`} onClick={() => onShare(form)}><ExternalLink size={15} /></button>}
                {form.status === 'published' && <button type="button" title="Open respondent view" aria-label={`Open respondent view for ${form.title}`} onClick={() => onOpenRespondent(form)}><Eye size={15} /></button>}
                <button type="button" title="Duplicate" aria-label={`Duplicate ${form.title}`} onClick={() => onDuplicate(form)}><Copy size={15} /></button>
                <button type="button" title={form.status === 'published' ? 'Unpublish' : 'Publish'} aria-label={`${form.status === 'published' ? 'Unpublish' : 'Publish'} ${form.title}`} onClick={() => onToggleStatus(form)}><Send size={15} /></button>
                <button type="button" title="Delete" aria-label={`Delete ${form.title}`} onClick={() => onDelete(form)}><Trash2 size={15} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function FormRenderer({ form, preview = false, onSubmit, onBack }) {
  const [answers, setAnswers] = useState({})
  const [respondentName, setRespondentName] = useState('')
  const [respondentEmail, setRespondentEmail] = useState('')
  const [step, setStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [review, setReview] = useState(false)
  const [errors, setErrors] = useState({})
  const questions = form.questions || []
  const stepLayout = form.settings.layout === 'step'
  const visibleQuestions = stepLayout ? (questions[step] ? [questions[step]] : []) : questions

  const validate = () => {
    const nextErrors = {}
    if (form.settings.collectName && !respondentName.trim()) nextErrors.respondentName = 'This field is required.'
    if (form.settings.collectEmail && !respondentEmail.trim()) nextErrors.respondentEmail = 'This field is required.'
    visibleQuestions.forEach((question) => {
      const value = answers[question.id]
      const empty = value == null || value === '' || (Array.isArray(value) && value.length === 0)
      if (question.required && empty) nextErrors[question.id] = 'This field is required.'
      if (empty) return
      if (question.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) nextErrors[question.id] = 'Enter a valid email address.'
      if (question.type === 'number' && !Number.isFinite(Number(value))) nextErrors[question.id] = 'Enter a valid number.'
    })
    if (form.settings.collectEmail && respondentEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(respondentEmail)) nextErrors.respondentEmail = 'Enter a valid email address.'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const submit = () => {
    if (!validate()) return
    if (form.settings.reviewBeforeSubmit && !review) {
      setReview(true)
      return
    }
    if (!preview) {
      const accepted = onSubmit({ answers, respondentName, respondentEmail })
      setSubmitted(accepted !== false)
      if (accepted === false) setErrors({ submission: 'This form may no longer be accepting responses, or another submission is not allowed.' })
    } else {
      setSubmitted(true)
    }
  }

  if (submitted) return (
    <div className="respondent-success"><div className="success-check"><Check size={26} /></div><h2>{preview ? 'Preview complete' : 'Response submitted'}</h2><p>{form.settings.confirmationMessage}</p>{onBack && <button type="button" className="forms-secondary" onClick={onBack}>Back</button>}</div>
  )

  return (
    <div className="respondent-shell" style={{ '--form-primary': form.theme.primaryColor, '--form-bg': form.theme.backgroundColor, fontFamily: form.theme.fontFamily === 'Serif' ? 'Georgia, serif' : form.theme.fontFamily === 'Modern' ? 'Manrope, sans-serif' : 'DM Sans, sans-serif' }}>
      {form.theme.headerImage && <div className="respondent-banner"><img src={form.theme.headerImage} alt="" /></div>}
      <div className="respondent-card">
        {preview && <div className="preview-mode-label"><Eye size={13} /> Respondent preview</div>}
        <h1>{form.title || 'Untitled form'}</h1>
        {form.description && <p className="respondent-description">{form.description}</p>}
        {form.settings.collectName && <label className="respondent-field"><span>Name {form.settings.collectName && <b>*</b>}</span><input className="respondent-input" required value={respondentName} onChange={(event) => setRespondentName(event.target.value)} placeholder="Your name" />{errors.respondentName && <small className="field-error">{errors.respondentName}</small>}</label>}
        {form.settings.collectEmail && <label className="respondent-field"><span>Email address {form.settings.collectEmail && <b>*</b>}</span><input type="email" className="respondent-input" required value={respondentEmail} onChange={(event) => setRespondentEmail(event.target.value)} placeholder="name@example.com" />{errors.respondentEmail && <small className="field-error">{errors.respondentEmail}</small>}</label>}
        {stepLayout && <div className="respondent-progress"><span style={{ width: `${questions.length ? ((step + 1) / questions.length) * 100 : 0}%` }} /></div>}
        {visibleQuestions.map((question) => <div className={`respondent-field ${errors[question.id] ? 'has-error' : ''}`} key={question.id}><label><span>{question.title || 'Untitled question'} {question.required && <b>*</b>}</span>{question.description && <small>{question.description}</small>}</label><QuestionField question={question} value={answers[question.id]} onChange={(value) => setAnswers((current) => ({ ...current, [question.id]: value }))} disabled={preview} />{errors[question.id] && <small className="field-error">{errors[question.id]}</small>}</div>)}
        {review ? (
          <div className="review-box"><strong>Review your answers</strong><button type="button" className="forms-secondary" onClick={() => setReview(false)}>Edit answers</button><button type="button" className="forms-primary" onClick={submit}>Confirm & submit</button></div>
        ) : (
          <div className="respondent-actions">
            {stepLayout && step > 0 && <button type="button" className="forms-secondary" onClick={() => setStep((value) => value - 1)}><ArrowLeft size={15} />Previous</button>}
            {stepLayout && step < questions.length - 1 ? <button type="button" className="forms-primary" onClick={() => { if (validate()) setStep((value) => value + 1) }}>Next<ArrowRight size={15} /></button> : <button type="button" className="forms-primary" onClick={submit}>{preview ? 'Submit preview' : 'Submit response'}<Send size={15} /></button>}
          </div>
        )}
        {errors.submission && <small className="field-error">{errors.submission}</small>}
      </div>
    </div>
  )
}

function QuestionCard({ question, index, total, onUpdate, onDuplicate, onDelete, onMove }) {
  const update = (patch) => onUpdate(question.id, { ...question, ...patch })
  const optionTypes = ['multiple-choice', 'checkboxes', 'dropdown']
  return (
    <article className="question-card">
      <div className="question-card-top"><GripVertical size={16} /><span>Question {index + 1}</span><div><button type="button" title="Move up" disabled={index === 0} onClick={() => onMove(index, -1)}><ChevronUp size={15} /></button><button type="button" title="Move down" disabled={index === total - 1} onClick={() => onMove(index, 1)}><ChevronDown size={15} /></button></div></div>
      <input autoFocus={index === total - 1} className="question-title-input" value={question.title} onChange={(event) => update({ title: event.target.value })} placeholder="Question title" aria-label={`Question ${index + 1} title`} />
      <input className="question-description-input" value={question.description} onChange={(event) => update({ description: event.target.value })} placeholder="Description (optional)" aria-label={`Question ${index + 1} description`} />
      {optionTypes.includes(question.type) && <div className="option-editor">{question.options.map((option, optionIndex) => <div key={optionIndex}><span>{question.type === 'checkboxes' ? <Check size={14} /> : question.type === 'multiple-choice' ? <i className="option-radio" /> : <ChevronDown size={13} />}</span><input value={option} onChange={(event) => update({ options: question.options.map((item, i) => i === optionIndex ? event.target.value : item) })} aria-label={`Option ${optionIndex + 1}`} /><button type="button" aria-label={`Remove option ${optionIndex + 1}`} onClick={() => update({ options: question.options.filter((_, i) => i !== optionIndex) })}><X size={13} /></button></div>)}<button type="button" className="add-option" onClick={() => update({ options: [...question.options, `Option ${question.options.length + 1}`] })}><Plus size={13} />Add option</button></div>}
      {question.type === 'rating' && <div className="rating-editor"><label>Minimum<select value={question.min} onChange={(event) => update({ min: Number(event.target.value) })}><option value="0">0</option><option value="1">1</option></select></label><label>Maximum<select value={question.max} onChange={(event) => update({ max: Number(event.target.value) })}>{[3, 4, 5, 6, 7, 8, 9, 10].map((value) => <option key={value}>{value}</option>)}</select></label></div>}
      <div className="question-card-footer"><label className="required-toggle"><input type="checkbox" checked={question.required} onChange={(event) => update({ required: event.target.checked })} /><span />Required</label><div><button type="button" title="Duplicate question" onClick={() => onDuplicate(index)}><Copy size={14} /></button><button type="button" title="Delete question" onClick={() => onDelete(index)}><Trash2 size={14} /></button></div></div>
    </article>
  )
}

function FormEditor({ form, onSave, onBack, onPreview, onPublish }) {
  const [draft, setDraft] = useState(() => JSON.parse(JSON.stringify(form)))
  const [activeType, setActiveType] = useState(false)
  const [savedLabel, setSavedLabel] = useState('Saved')

  const changeDraft = (patch) => {
    setSavedLabel('Saving…')
    setDraft((current) => ({ ...current, ...patch, updatedAt: new Date().toISOString() }))
  }
  const save = (next = draft) => {
    onSave(next)
    setSavedLabel('Saved')
  }
  const updateQuestion = (id, patch) => changeDraft({ questions: draft.questions.map((question) => question.id === id ? patch : question) })
  const addQuestion = (type) => {
    const question = makeQuestion(type)
    changeDraft({ questions: [...draft.questions, question] })
    setActiveType(false)
  }
  const duplicateQuestion = (index) => {
    const copy = { ...draft.questions[index], id: makeId('question') }
    const questions = [...draft.questions]
    questions.splice(index + 1, 0, copy)
    changeDraft({ questions })
  }
  const deleteQuestion = (index) => changeDraft({ questions: draft.questions.filter((_, i) => i !== index) })
  const moveQuestion = (index, direction) => {
    const target = index + direction
    if (target < 0 || target >= draft.questions.length) return
    const questions = [...draft.questions]
    ;[questions[index], questions[target]] = [questions[target], questions[index]]
    changeDraft({ questions })
  }
  const setTheme = (patch) => changeDraft({ theme: { ...draft.theme, ...patch } })
  const setSettings = (patch) => changeDraft({ settings: { ...draft.settings, ...patch } })
  const handleImage = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) { window.alert('Please choose an image smaller than 2 MB.'); return }
    const reader = new FileReader()
    reader.onload = () => setTheme({ headerImage: String(reader.result) })
    reader.readAsDataURL(file)
  }

  return (
    <div className="form-editor-page">
      <div className="form-editor-header"><button type="button" className="forms-icon-button" onClick={() => { save(); onBack() }}><ArrowLeft size={18} /></button><div className="editor-title-wrap"><input value={draft.title} onChange={(event) => changeDraft({ title: event.target.value })} onBlur={() => save()} aria-label="Form title" /><span>{savedLabel}</span></div><div className="editor-header-actions"><button type="button" className="forms-secondary" onClick={() => { save(); onPreview(draft) }}><Eye size={15} />Preview</button><button type="button" className="forms-primary" onClick={() => { const published = { ...draft, status: 'published' }; save(published); onPublish(published) }}><Send size={15} />Publish</button></div></div>
      <div className="form-editor-grid">
        <aside className="question-type-panel"><div className="editor-panel-heading"><strong>Add question</strong></div>{questionTypes.map(([type, label, Icon]) => <button type="button" key={type} onClick={() => addQuestion(type)}><Icon size={16} /><span>{label}</span><Plus size={13} /></button>)}</aside>
        <main className="question-builder">
          <div className="form-title-card"><input value={draft.title} onChange={(event) => changeDraft({ title: event.target.value })} onBlur={() => save()} aria-label="Form title card" /><textarea value={draft.description} onChange={(event) => changeDraft({ description: event.target.value })} onBlur={() => save()} placeholder="Form description" aria-label="Form description" /></div>
          {draft.questions.length === 0 ? <div className="question-empty"><span><Plus size={20} /></span><h3>Add your first question</h3><p>Choose a question type from the left.</p></div> : draft.questions.map((question, index) => <QuestionCard key={question.id} question={question} index={index} total={draft.questions.length} onUpdate={updateQuestion} onDuplicate={duplicateQuestion} onDelete={deleteQuestion} onMove={moveQuestion} />)}
          <button type="button" className="builder-add" onClick={() => setActiveType(!activeType)}><Plus size={15} />Add question</button>
          {activeType && <div className="mobile-type-menu">{questionTypes.map(([type, label, Icon]) => <button type="button" key={type} onClick={() => addQuestion(type)}><Icon size={15} />{label}</button>)}</div>}
        </main>
        <aside className="form-settings-panel">
          <div className="settings-tabs"><button type="button" className="active">Customize</button></div>
          <section><h3>Theme</h3><label>Primary color<input type="color" value={draft.theme.primaryColor} onChange={(event) => setTheme({ primaryColor: event.target.value })} /></label><label>Background<input type="color" value={draft.theme.backgroundColor} onChange={(event) => setTheme({ backgroundColor: event.target.value })} /></label><label>Font<select value={draft.theme.fontFamily} onChange={(event) => setTheme({ fontFamily: event.target.value })}><option>Inter</option><option>Serif</option><option>Modern</option></select></label><label className="header-upload"><span>Header image</span><input type="file" accept="image/*" onChange={handleImage} /><span><Upload size={14} />Upload image</span></label>{draft.theme.headerImage && <button type="button" className="clear-image" onClick={() => setTheme({ headerImage: '' })}>Remove header</button>}</section>
          <section><h3>Form settings</h3><label className="settings-switch"><span><strong>Collect respondent name</strong></span><input type="checkbox" checked={draft.settings.collectName} onChange={(event) => setSettings({ collectName: event.target.checked })} /></label><label className="settings-switch"><span><strong>Collect email address</strong></span><input type="checkbox" checked={draft.settings.collectEmail} onChange={(event) => setSettings({ collectEmail: event.target.checked })} /></label><label className="settings-switch"><span><strong>Allow multiple submissions</strong></span><input type="checkbox" checked={draft.settings.allowMultipleSubmissions} onChange={(event) => setSettings({ allowMultipleSubmissions: event.target.checked })} /></label><label className="settings-switch"><span><strong>Review answers before submit</strong></span><input type="checkbox" checked={draft.settings.reviewBeforeSubmit} onChange={(event) => setSettings({ reviewBeforeSubmit: event.target.checked })} /></label><label>Layout<select value={draft.settings.layout} onChange={(event) => setSettings({ layout: event.target.value })}><option value="standard">Standard — one page</option><option value="step">Step-by-step</option></select></label><label>Confirmation message<textarea value={draft.settings.confirmationMessage} onChange={(event) => setSettings({ confirmationMessage: event.target.value })} /></label></section>
        </aside>
      </div>
    </div>
  )
}

function ResponseAnalytics({ form, responses, onOpenResponse, onDeleteResponse, onClear, onExport }) {
  const [selectedId, setSelectedId] = useState(responses[0]?.id)
  const selected = responses.find((response) => response.id === selectedId) || responses[0]
  const optionQuestions = form.questions.filter((question) => ['multiple-choice', 'checkboxes', 'dropdown', 'rating'].includes(question.type))
  const textQuestions = form.questions.filter((question) => ['short-answer', 'paragraph', 'email', 'phone', 'number', 'date', 'time'].includes(question.type))
  const selectedIndex = responses.findIndex((response) => response.id === selected?.id)
  const navigateResponse = (direction) => {
    const target = responses[selectedIndex + direction]
    if (target) setSelectedId(target.id)
  }
  return (
    <div className="responses-page">
      <div className="response-heading"><button type="button" className="forms-icon-button" onClick={onOpenResponse}><ArrowLeft size={18} /></button><div><div className="eyebrow">FORM RESPONSES</div><h1>{form.title}</h1><p>{responses.length} {responses.length === 1 ? 'response' : 'responses'} collected</p></div><div className="response-heading-actions"><button type="button" className="forms-secondary" onClick={onClear} disabled={!responses.length}><Trash2 size={15} />Clear all</button><button type="button" className="forms-primary" onClick={onExport} disabled={!responses.length}><Download size={15} />Export CSV</button></div></div>
      <div className="response-stats"><article><small>Responses</small><strong>{responses.length}</strong></article><article><small>Latest submission</small><strong>{responses[0] ? formatTimestamp(responses[0].submittedAt) : '—'}</strong></article><article><small>Completion</small><strong>{responses.length ? '100%' : '—'}</strong></article></div>
      {responses.length === 0 ? <div className="forms-empty compact"><div className="forms-empty-art"><Users size={28} /><span>0</span></div><h2>No responses yet</h2><p>Publish the form and submit a response to see results here.</p></div> : (
        <>
          <div className="response-layout">
            <section className="response-table-card"><div className="response-table-title"><h2>All responses</h2><span>{responses.length} total</span></div><div className="response-table"><div className="response-table-head"><span>Submitted</span><span>Respondent</span><span>Email</span><span /></div>{responses.map((response) => <div className={`response-table-row ${selected?.id === response.id ? 'selected' : ''}`} key={response.id}><button type="button" onClick={() => setSelectedId(response.id)}><span>{formatTimestamp(response.submittedAt)}</span><strong>{response.respondentName || 'Anonymous'}</strong><span>{response.respondentEmail || '—'}</span></button><button type="button" aria-label="Delete response" onClick={() => onDeleteResponse(response.id)}><Trash2 size={14} /></button></div>)}</div></section>
            {selected && <aside className="response-detail"><div className="detail-heading"><h2>Response details</h2><div><button type="button" disabled={selectedIndex <= 0} onClick={() => navigateResponse(-1)}><ArrowLeft size={14} /></button><span>{selectedIndex + 1} / {responses.length}</span><button type="button" disabled={selectedIndex >= responses.length - 1} onClick={() => navigateResponse(1)}><ArrowRight size={14} /></button></div></div><div className="detail-meta"><span>{new Date(selected.submittedAt).toLocaleString()}</span><strong>{selected.respondentName || 'Anonymous'}</strong>{selected.respondentEmail && <small>{selected.respondentEmail}</small>}</div>{form.questions.map((question) => <div className="detail-answer" key={question.id}><small>{question.title}</small><strong>{Array.isArray(selected.answers[question.id]) ? selected.answers[question.id].join(', ') : (selected.answers[question.id] ?? 'No answer')}</strong></div>)}</aside>}
          </div>
          <div className="response-analytics-grid">
            {optionQuestions.map((question) => {
              const counts = {}
              responses.forEach((response) => {
                const value = response.answers[question.id]
                if (Array.isArray(value)) value.forEach((item) => { counts[item] = (counts[item] || 0) + 1 })
                else if (value != null) counts[value] = (counts[value] || 0) + 1
              })
              const data = Object.entries(counts).map(([name, value]) => ({ name, value }))
              const ratingCount = data.reduce((sum, item) => sum + item.value, 0)
              const average = question.type === 'rating' && ratingCount ? (data.reduce((sum, item) => sum + Number(item.name) * item.value, 0) / ratingCount).toFixed(1) : null
              const colors = ['#269C82', '#74BDA7', '#A99BD8', '#E8B681', '#7EADC6']
              return <section className="analytics-summary-card" key={question.id}><div><h3>{question.title}</h3>{average && <span>Average {average}</span>}</div>{data.length ? <div className="mini-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={data} layout="vertical" margin={{ left: 8, right: 12 }}><XAxis type="number" hide /><YAxis type="category" dataKey="name" width={105} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#52695f' }} /><Tooltip /><Bar dataKey="value" radius={[0, 5, 5, 0]}>{data.map((item, index) => <Cell key={item.name} fill={colors[index % colors.length]} />)}</Bar></BarChart></ResponsiveContainer></div> : <p>No answer data.</p>}</section>
            })}
            {textQuestions.map((question) => <section className="text-summary-card" key={question.id}><h3>{question.title}</h3><div>{responses.slice(0, 4).map((response) => <p key={response.id}>{response.answers[question.id] || 'No answer'}</p>)}</div></section>)}
          </div>
        </>
      )}
    </div>
  )
}

export default function FormsFeature() {
  const { forms, setForms, responses, setResponses } = useFormsState()
  const navigate = useNavigate()
  const location = useLocation()
  const [shareFormId, setShareFormId] = useState(null)
  const [copied, setCopied] = useState(false)
  const routeMatch = location.pathname.match(/^\/forms\/([^/]+)\/(edit|preview|responses)$/)
  const activeFormId = routeMatch?.[1]
  const mode = routeMatch?.[2] || 'dashboard'
  const activeForm = forms.find((form) => form.id === activeFormId)
  const activeResponses = useMemo(() => responses.filter((response) => response.formId === activeFormId).sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt)), [responses, activeFormId])
  const shareForm = forms.find((form) => form.id === shareFormId)
  const shareUrl = shareForm?.publicId ? `${window.location.origin}/forms/f/${shareForm.publicId}` : ''

  const saveForm = (form) => setForms((current) => {
    const next = { ...form, updatedAt: new Date().toISOString() }
    const index = current.findIndex((item) => item.id === form.id)
    return index >= 0 ? current.map((item) => item.id === form.id ? next : item) : [...current, next]
  })
  const createForm = () => {
    const form = createBlankForm()
    setForms((current) => [form, ...current])
    navigate(`/forms/${form.id}/edit`)
  }
  const duplicateForm = (form) => {
    const now = new Date().toISOString()
    setForms((current) => [{ ...JSON.parse(JSON.stringify(form)), id: makeId('form'), publicId: undefined, title: `${form.title} copy`, status: 'draft', createdAt: now, updatedAt: now, questions: form.questions.map((question) => ({ ...question, id: makeId('question') })) }, ...current])
  }
  const deleteForm = (form) => {
    if (!window.confirm(`Delete "${form.title}" and all of its responses?`)) return
    setForms((current) => current.filter((item) => item.id !== form.id))
    setResponses((current) => current.filter((response) => response.formId !== form.id))
  }
  const publishForm = (form) => {
    const published = { ...form, status: 'published', publicId: form.publicId || makeId('public') }
    saveForm(published)
    setShareFormId(published.id)
    navigate('/forms')
  }
  const toggleStatus = (form) => {
    if (form.status === 'published') {
      saveForm({ ...form, status: 'draft' })
      return
    }
    const published = { ...form, status: 'published', publicId: form.publicId || makeId('public') }
    saveForm(published)
    setShareFormId(published.id)
  }
  const openEditor = (form) => navigate(`/forms/${form.id}/edit`)
  const openPreview = (form) => navigate(`/forms/${form.id}/preview`)
  const openResponses = (form) => navigate(`/forms/${form.id}/responses`)
  const openRespondent = (form) => {
    if (form.status === 'published' && form.publicId) window.open(`/forms/f/${form.publicId}`, '_blank', 'noopener,noreferrer')
  }
  const copyShareLink = async () => {
    if (!shareUrl) return
    try {
      await navigator.clipboard.writeText(shareUrl)
    } catch {
      const field = document.createElement('textarea')
      field.value = shareUrl
      field.style.position = 'fixed'
      field.style.opacity = '0'
      document.body.appendChild(field)
      field.select()
      const copiedSuccessfully = document.execCommand('copy')
      field.remove()
      if (!copiedSuccessfully) {
        window.prompt('Copy this local demo link:', shareUrl)
        return
      }
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  if (mode === 'edit' && activeForm) return <FormEditor form={activeForm} onSave={saveForm} onBack={() => navigate('/forms')} onPreview={(form) => { saveForm(form); navigate(`/forms/${form.id}/preview`) }} onPublish={publishForm} />
  if (mode === 'preview' && activeForm) return <div className="form-preview-page"><div className="form-preview-bar"><button type="button" className="forms-icon-button" onClick={() => navigate(`/forms/${activeForm.id}/edit`)}><ArrowLeft size={17} /></button><div><strong>Respondent preview</strong><span>{activeForm.status === 'published' ? 'Published form' : 'Draft form'}</span></div></div><FormRenderer form={activeForm} preview onBack={() => navigate(`/forms/${activeForm.id}/edit`)} /></div>
  if (mode === 'responses' && activeForm) return <ResponseAnalytics form={activeForm} responses={activeResponses} onOpenResponse={() => navigate('/forms')} onDeleteResponse={(responseId) => setResponses((current) => current.filter((response) => response.id !== responseId))} onClear={() => { if (window.confirm(`Clear every response for "${activeForm.title}"?`)) setResponses((current) => current.filter((response) => response.formId !== activeForm.id)) }} onExport={() => exportResponsesCsv(activeForm, activeResponses)} />
  return (
    <>
      <FormsDashboard forms={forms} responses={responses} onCreate={createForm} onEdit={openEditor} onPreview={openPreview} onResponses={openResponses} onDuplicate={duplicateForm} onDelete={deleteForm} onToggleStatus={toggleStatus} onOpenRespondent={openRespondent} onShare={(form) => { setCopied(false); setShareFormId(form.id) }} />
      {shareForm && <div className="share-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setShareFormId(null) }}><section className="share-dialog" role="dialog" aria-modal="true" aria-labelledby="share-title"><button type="button" className="share-close" onClick={() => setShareFormId(null)} aria-label="Close sharing dialog"><X size={19} /></button><span className="share-icon"><ExternalLink size={20} /></span><h2 id="share-title">Share your form</h2><p className="share-form-title">{shareForm.title}</p><div className={`share-status ${shareForm.status !== 'published' ? 'inactive' : ''}`}><span />{shareForm.status === 'published' ? 'Published · accepting responses' : 'Unpublished · no longer accepting responses'}</div><label className="share-url-label" htmlFor="share-url">Public form link</label><div className="share-url-row"><input id="share-url" readOnly value={shareUrl} onFocus={(event) => event.target.select()} /><button type="button" className="forms-primary" onClick={copyShareLink}>{copied ? <Check size={15} /> : <Copy size={15} />}{copied ? 'Copied!' : 'Copy link'}</button></div><a className="share-open-link" href={shareUrl} target="_blank" rel="noreferrer">Open form <ExternalLink size={14} /></a><div className="share-limitation">Demo link: Forms and responses are stored in this browser. Public cross-device sharing requires a backend integration.</div></section></div>}
    </>
  )
}

export function PublicFormPage() {
  const { formId } = useParams()
  const { forms, setResponses } = useFormsState()
  const form = forms.find((item) => item.publicId === formId)
  const submitResponse = (payload) => {
    const latestForm = readForms().find((item) => item.publicId === formId)
    if (!latestForm || latestForm.status !== 'published') return false
    const currentResponses = readResponses()
    if (!latestForm.settings.allowMultipleSubmissions) {
      const duplicate = currentResponses.some((response) => response.formId === latestForm.id &&
        ((payload.respondentEmail && response.respondentEmail === payload.respondentEmail) ||
          (payload.respondentName && response.respondentName === payload.respondentName)))
      if (duplicate) return false
    }
    const response = {
      id: makeId('response'),
      formId: latestForm.id,
      submittedAt: new Date().toISOString(),
      answers: payload.answers,
      respondentName: latestForm.settings.collectName ? payload.respondentName : '',
      respondentEmail: latestForm.settings.collectEmail ? payload.respondentEmail : '',
    }
    setResponses([response, ...currentResponses])
    return true
  }

  if (!form) return <div className="public-form-state"><h1>This form isn’t available</h1><p>The link may be incorrect or this form has been removed.</p></div>
  if (form.status !== 'published') return <div className="public-form-state"><h1>This form is no longer accepting responses</h1><p>Please contact the form owner if you need more information.</p></div>
  return <FormRenderer form={form} onSubmit={submitResponse} />
}
