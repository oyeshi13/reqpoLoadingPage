import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import {
  ArrowDown, ArrowDownRight, ArrowUp, ArrowUpRight, BarChart3, Bell, BookOpen,
  BriefcaseBusiness, Check, ChevronDown, ChevronRight, CircleHelp,
  Clock3, Compass, CreditCard, ExternalLink, Gift, Globe2, LayoutDashboard,
  Lightbulb, Menu, PackageCheck, Play, Receipt, Search, Settings2, ShieldCheck, ClipboardList,
  Sparkles, TrendingUp, Wallet, X,
} from 'lucide-react'
import {
  businessCategories, contentLibrary, demoNews, expenses,
  getDemandProducts, getIndustryInsight, getPersonalizedContent, interestOptions,
  readPreferences, transactions,
} from './data'
import FormsFeature, { PublicFormPage } from './components/Forms/FormsFeature.jsx'
import InvoiceDesigner from './components/Invoices/InvoiceDesigner.jsx'
import './App.css'

const AnalyticsCharts = lazy(() => import('./AnalyticsCharts.jsx'))

const navigation = [
  { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'invoices', label: 'Invoices', icon: Receipt },
  { id: 'insights', label: 'Market insights', icon: Compass },
  { id: 'forms', label: 'Forms', icon: ClipboardList },
  { id: 'preferences', label: 'Your interests', icon: Sparkles },
]
const money = new Intl.NumberFormat('en-BD', { maximumFractionDigits: 0 })
const taka = (value) => `৳${money.format(Math.round(value || 0))}`
const monthLabels = ['Sep', 'Oct', 'Nov', 'Dec']

function monthStart(date, offset = 0) {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + offset, 1))
}

function isoDate(date) {
  return date.toISOString().slice(0, 10)
}

function periodBounds(monthCount) {
  const today = new Date()
  const end = new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()))
  const start = monthStart(end, -(monthCount - 1))
  const previousStart = monthStart(start, -monthCount)
  const previousEnd = new Date(end)
  previousEnd.setUTCMonth(previousEnd.getUTCMonth() - monthCount)
  return { start: isoDate(start), end: isoDate(end), previousStart: isoDate(previousStart), previousEnd: isoDate(previousEnd) }
}

function totalsForPeriod(start, end) {
  const completed = transactions.filter((item) => item.status === 'completed' && item.date >= start && item.date <= end)
  const recognizedRevenue = completed.reduce((sum, item) => sum + item.revenue, 0)
  const productCosts = completed.reduce((sum, item) => sum + item.cost, 0)
  const operatingExpenses = expenses.filter((item) => item.date >= start && item.date <= end).reduce((sum, item) => sum + item.amount, 0)
  const profit = recognizedRevenue - productCosts - operatingExpenses
  const productRevenue = completed.reduce((acc, item) => {
    acc[item.product] = (acc[item.product] || 0) + item.revenue
    return acc
  }, {})
  const bestProduct = Object.entries(productRevenue).sort((a, b) => b[1] - a[1])[0]
  return {
    revenue: recognizedRevenue,
    expenses: productCosts + operatingExpenses,
    profit,
    margin: recognizedRevenue ? (profit / recognizedRevenue) * 100 : 0,
    transactions: completed.length,
    customers: new Set(completed.map((item) => item.customer)).size,
    pending: transactions.filter((item) => item.status === 'pending' && item.date >= start && item.date <= end).length,
    bestProduct: bestProduct ? { name: bestProduct[0], revenue: bestProduct[1] } : null,
  }
}

function productsForPeriod(start, end) {
  const revenueByProduct = transactions
    .filter((item) => item.status === 'completed' && item.date >= start && item.date <= end)
    .reduce((acc, item) => {
      acc[item.product] = (acc[item.product] || 0) + item.revenue
      return acc
    }, {})
  return Object.entries(revenueByProduct)
    .map(([product, revenue]) => ({ product, revenue }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5)
}

function growth(current, previous) {
  if (!previous) return null
  return ((current - previous) / Math.abs(previous)) * 100
}

function makeChartData() {
  const year = new Date().getFullYear()
  return monthLabels.map((label, index) => {
    const month = String(index + 9).padStart(2, '0')
    const start = `${year}-${month}-01`
    const end = `${year}-${month}-${new Date(Date.UTC(year, index + 9, 0)).getUTCDate()}`
    const totals = totalsForPeriod(start, end)
    return { month: label, Revenue: totals.revenue, Profit: totals.profit, Orders: totals.transactions }
  })
}

function Mascot({ activity = 'growth', small = false }) {
  const reduced = useReducedMotion()
  const actions = {
    cricket: '🏏', football: '⚽', tech: '✦', package: '📦', book: '📖', growth: '🌱',
  }
  return (
    <motion.div
      className={`mascot ${small ? 'mascot-small' : ''}`}
      animate={reduced ? undefined : { y: [0, -7, 0], rotate: [0, 2, -2, 0] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      aria-label={`Mascot ${activity} animation`}
      role="img"
    >
      <span className="mascot-prop" aria-hidden="true">{actions[activity] || '✦'}</span>
      <svg viewBox="0 0 116 116" aria-hidden="true">
        <ellipse cx="58" cy="104" rx="35" ry="7" fill="#cfe4dc" />
        <path d="M25 57c0-25 14-41 34-41 19 0 33 16 33 41v24c0 12-10 21-22 21H47c-12 0-22-9-22-21V57Z" fill="#42a98f" />
        <path d="M34 59c0-19 10-32 25-32s25 13 25 32v18c0 9-7 16-16 16H50c-9 0-16-7-16-16V59Z" fill="#72ceb2" />
        <ellipse cx="48" cy="62" rx="3.5" ry="5" fill="#183f3b" />
        <ellipse cx="69" cy="62" rx="3.5" ry="5" fill="#183f3b" />
        <path d="M49 75c5 6 14 6 19 0" fill="none" stroke="#183f3b" strokeWidth="3" strokeLinecap="round" />
        <path d="M35 88c-8 5-11 12-8 16 3 3 9 1 16-4M81 88c8 5 11 12 8 16-3 3-9 1-16-4" fill="none" stroke="#24866f" strokeWidth="8" strokeLinecap="round" />
        <circle cx="37" cy="48" r="3" fill="#d5fff0" />
        <path d="M47 22c3-8 8-11 13-11" fill="none" stroke="#24866f" strokeWidth="4" strokeLinecap="round" />
      </svg>
    </motion.div>
  )
}

function IconButton({ label, children, onClick, className = '' }) {
  return <button type="button" className={`icon-button ${className}`} aria-label={label} title={label} onClick={onClick}>{children}</button>
}

function DemoLabel({ children = 'Demo data' }) {
  return <span className="demo-label"><span />{children}</span>
}

function SectionHeading({ eyebrow, title, action }) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h2>{title}</h2>
      </div>
      {action}
    </div>
  )
}

function MetricCard({ label, value, change, icon: Icon, tone = 'mint', sublabel }) {
  const up = change == null || change >= 0
  return (
    <article className={`metric-card tone-${tone}`}>
      <div className="metric-top">
        <span className="metric-icon"><Icon size={18} /></span>
        <span className={`metric-change ${up ? 'positive' : 'negative'}`}>
          {change == null ? '—' : <>{up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}{Math.abs(change).toFixed(1)}%</>}
        </span>
      </div>
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
      <div className="metric-sub">{sublabel || 'vs. previous period'}</div>
    </article>
  )
}

function ContentCard({ item, compact = false }) {
  return (
    <article className={`content-card ${compact ? 'compact' : ''}`}>
      <div className="content-card-top">
        <span className="content-icon">{item.category === 'business' ? <TrendingUp size={17} /> : item.category === 'religion' ? <BookOpen size={17} /> : item.category === 'sports' ? <Gift size={17} /> : <Lightbulb size={17} />}</span>
        <DemoLabel />
      </div>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      {item.sourceUrl?.startsWith('http')
        ? <a className="source-link" href={item.sourceUrl} target="_blank" rel="noreferrer">{item.source} <ExternalLink size={13} /></a>
        : <span className="source-link">{item.source}</span>}
    </article>
  )
}

function DemandList({ products }) {
  return (
    <div className="demand-list">
      {products.slice(0, 4).map((item) => (
        <div className="demand-row" key={item.name} title={item.evidence}>
          <div className="demand-rank">{String(item.rank).padStart(2, '0')}</div>
          <div className="demand-product">
            <strong>{item.name}</strong>
            <span>{item.trend} ({item.change}) · {item.confidence} confidence · {item.observedAt}</span>
            <a className="source-link" href={item.sourceUrl} target="_blank" rel="noreferrer">{item.source} <ExternalLink size={11} /></a>
          </div>
          <div className="demand-score">
            <div className="score-track"><span style={{ width: item.score == null ? '0%' : `${item.score}%` }} /></div>
            <strong>{item.score ?? '—'}</strong>
          </div>
        </div>
      ))}
    </div>
  )
}

function LoadingExperience({ preferences, recentlyShown, metrics, quick, onClose }) {
  const [progress, setProgress] = useState(4)
  const [activeIndex, setActiveIndex] = useState(0)
  const reducedMotion = useReducedMotion()
  const items = useMemo(() => getPersonalizedContent(preferences, contentLibrary, { recentlyShown, metrics }), [preferences, recentlyShown, metrics])
  const active = items[activeIndex % Math.max(items.length, 1)]
  useEffect(() => {
    const progressTimer = setInterval(() => setProgress((value) => Math.min(97, value + (quick ? 18 : 1.8))), 150)
    const cardTimer = setInterval(() => setActiveIndex((value) => (value + 1) % Math.max(items.length, 1)), 2600)
    const finishTimer = setTimeout(() => setProgress(100), quick ? 1100 : 6700)
    return () => { clearInterval(progressTimer); clearInterval(cardTimer); clearTimeout(finishTimer) }
  }, [items.length, quick])
  useEffect(() => {
    if (progress === 100) {
      const timer = setTimeout(() => onClose(active?.id), 1100)
      return () => clearTimeout(timer)
    }
  }, [progress, active?.id, onClose])
  const skipCard = () => setActiveIndex((value) => (value + 1) % Math.max(items.length, 1))
  return (
    <motion.div className="loading-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-labelledby="loading-title">
      <div className="loading-panel">
        <div className="loading-topline"><span className="brand-mark mini">b.</span><span>Brio workspace</span><button type="button" className="close-loading" onClick={() => onClose(active?.id)} aria-label="Close preview"><X size={19} /></button></div>
        <div className="loading-content">
          <div className="loading-scene">
            <div className="scene-orbit orbit-one" /><div className="scene-orbit orbit-two" />
            <Mascot activity={active?.mascot} />
            <motion.span className="scene-sparkle sparkle-a" animate={reducedMotion ? undefined : { scale: [0.8, 1.2, 0.8], opacity: [.5, 1, .5] }} transition={{ repeat: Infinity, duration: 1.8 }}>✦</motion.span>
            <motion.span className="scene-sparkle sparkle-b" animate={reducedMotion ? undefined : { y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>✧</motion.span>
          </div>
          <div className="loading-copy">
            <div className="eyebrow"><span className="pulse-dot" />PERSONALIZED FOR YOU</div>
            <h1 id="loading-title">Getting your workspace ready<span className="loading-dots">...</span></h1>
            <p>Your business keeps growing. Here’s a little something for the journey.</p>
          </div>
          <AnimatePresence mode="wait">
            {active && <motion.div className="loading-story" key={active.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .32 }}>
              <div className="story-tag"><Sparkles size={14} /> A moment for you <span>·</span> {active.category === 'industry' ? preferences.businessCategory : active.category}</div>
              <h2>{active.title}</h2>
              <p>{active.description}</p>
              {active.sourceUrl?.startsWith('http')
                ? <a href={active.sourceUrl} target="_blank" rel="noreferrer">{active.source} <ExternalLink size={13} /></a>
                : <span className="loading-source">{active.source}</span>}
              <DemoLabel />
            </motion.div>}
          </AnimatePresence>
          <div className="progress-area">
            <div className="progress-heading"><span>{progress === 100 ? 'All set!' : 'Preparing your dashboard'}</span><span>{Math.round(progress)}%</span></div>
            <div className="progress-track"><motion.div className="progress-fill" animate={{ width: `${progress}%` }} transition={{ duration: .2 }} /></div>
            <div className="loading-actions">
              <span><ShieldCheck size={14} /> Demo preview · no live data</span>
              <div><button type="button" className="text-button" onClick={skipCard}>Skip this story <ChevronRight size={14} /></button></div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function WorkspaceApp() {
  const location = useLocation()
  const navigate = useNavigate()
  const [preferences, setPreferences] = useState(readPreferences)
  const page = location.pathname === '/analytics'
    ? 'analytics'
    : location.pathname === '/insights'
      ? 'insights'
      : location.pathname === '/preferences'
        ? 'preferences'
      : location.pathname.startsWith('/invoices')
        ? 'invoices'
        : location.pathname.startsWith('/forms')
          ? 'forms'
          : 'dashboard'
  const [period, setPeriod] = useState(1)
  const [showLoading, setShowLoading] = useState(false)
  const [quickLoading, setQuickLoading] = useState(false)
  const [notice, setNotice] = useState('')
  const [mobileNav, setMobileNav] = useState(false)
  const [recentContent, setRecentContent] = useState([])

  useEffect(() => {
    try {
      localStorage.setItem('userPreferences', JSON.stringify(preferences))
    } catch {
      // eslint-disable-next-line react/set-state-in-effect -- Report storage failures in the UI.
      setNotice('Preferences could not be saved in this browser. Your changes will last for this visit.')
    }
  }, [preferences])

  const bounds = useMemo(() => periodBounds(period), [period])
  const metrics = useMemo(() => totalsForPeriod(bounds.start, bounds.end), [bounds])
  const previous = useMemo(() => totalsForPeriod(bounds.previousStart, bounds.previousEnd), [bounds])
  const products = useMemo(() => getDemandProducts(preferences.businessCategory), [preferences.businessCategory])
  const industry = useMemo(() => getIndustryInsight(preferences.businessCategory), [preferences.businessCategory])
  const chartData = useMemo(() => makeChartData(), [])
  const productData = useMemo(() => productsForPeriod(bounds.start, bounds.end), [bounds])
  const selectedContent = useMemo(() => getPersonalizedContent(preferences, contentLibrary, { recentlyShown: recentContent, metrics }), [preferences, recentContent, metrics])

  const changePage = (nextPage, preview = false) => {
    const paths = { dashboard: '/', analytics: '/analytics', invoices: '/invoices', insights: '/insights', forms: '/forms', preferences: '/preferences' }
    navigate(paths[nextPage] || '/')
    setMobileNav(false)
    if (preview || nextPage === 'analytics' || nextPage === 'insights') {
      setQuickLoading(!preview)
      setShowLoading(true)
    }
  }

  const finishLoading = useCallback((contentId) => {
    if (contentId) setRecentContent((current) => [...current.slice(-7), contentId])
    setShowLoading(false)
  }, [])

  useEffect(() => {
    if (!showLoading || !quickLoading) return undefined
    const timer = setTimeout(() => finishLoading(selectedContent[0]?.id), 1400)
    return () => clearTimeout(timer)
  }, [showLoading, quickLoading, selectedContent, finishLoading])

  const toggleInterest = (interest) => {
    if (interest === 'business') return
    setPreferences((current) => {
      const selected = current.interests.includes(interest)
      const interests = selected ? current.interests.filter((id) => id !== interest) : [...current.interests, interest]
      const categoryFor = { cricket: 'sports', football: 'sports', technology: 'technology', religion: 'religion', education: 'education' }
      const enabledCategories = { ...current.enabledCategories }
      if (!selected && categoryFor[interest]) enabledCategories[categoryFor[interest]] = true
      if (selected && categoryFor[interest] && !interests.some((id) => ['cricket', 'football'].includes(id)) && interest !== 'religion') enabledCategories[categoryFor[interest]] = false
      return { ...current, interests, enabledCategories, religions: interest === 'religion' && selected ? [] : current.religions }
    })
  }

  const movePriority = (id, delta) => {
    if (id === 'business') return
    setPreferences((current) => {
      const order = current.interests
      const index = order.indexOf(id)
      const target = Math.max(1, Math.min(order.length - 1, index + delta))
      if (index < 0 || target === index) return current
      const reordered = [...order]
      ;[reordered[index], reordered[target]] = [reordered[target], reordered[index]]
      return { ...current, interests: reordered, priorities: Object.fromEntries(reordered.map((item, i) => [item, i + 1])) }
    })
  }

  const setCategory = (category) => setPreferences((current) => ({ ...current, businessCategory: category }))
  const setCategoryEnabled = (key, value) => setPreferences((current) => ({ ...current, enabledCategories: { ...current.enabledCategories, [key]: value } }))
  const setFrequency = (key, value) => setPreferences((current) => {
    const remaining = 100 - Number(value)
    const otherKeys = Object.keys(current.contentFrequency).filter((item) => item !== key)
    const otherTotal = otherKeys.reduce((sum, item) => sum + current.contentFrequency[item], 0)
    let remainingShare = remaining
    const contentFrequency = { ...current.contentFrequency, [key]: Number(value) }
    otherKeys.forEach((item, index) => {
      const share = index === otherKeys.length - 1
        ? remainingShare
        : otherTotal ? Math.round(remaining * current.contentFrequency[item] / otherTotal) : Math.floor(remaining / otherKeys.length)
      contentFrequency[item] = share
      remainingShare -= share
    })
    return { ...current, contentFrequency }
  })
  const selectReligion = (religion) => setPreferences((current) => ({
    ...current,
    interests: current.interests.includes('religion') ? current.interests : [...current.interests, 'religion'],
    enabledCategories: { ...current.enabledCategories, religion: true },
    religions: current.religions.includes(religion) ? current.religions.filter((item) => item !== religion) : [...current.religions, religion],
  }))

  const preview = () => {
    setQuickLoading(false)
    setShowLoading(true)
  }

  const periodOptions = [{ value: 1, label: 'This month' }, { value: 3, label: 'Last 3 months' }, { value: 4, label: 'Last 4 months' }]
  const periodSelect = <label className="select-wrap"><span className="sr-only">Reporting period</span><select value={period} onChange={(event) => setPeriod(Number(event.target.value))}>{periodOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select><ChevronDown size={15} /></label>

  return (
    <div className={`app-shell ${page === 'forms' ? 'forms-app-mode' : ''}`}>
      <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
        <a className="brand" href="#" onClick={(event) => { event.preventDefault(); changePage('dashboard') }}><span className="brand-mark">b.</span><span>brio<span className="brand-period">.</span></span></a>
        <div className="workspace-switch"><span className="workspace-avatar">N</span><span><strong>Nahar & Co.</strong><small>Business workspace</small></span><ChevronDown size={15} /></div>
        <div className="nav-caption">WORKSPACE</div>
        <nav aria-label="Main navigation">
          {navigation.map(({ id, label, icon: Icon }) => <button key={id} type="button" className={`nav-item ${page === id ? 'active' : ''}`} onClick={() => changePage(id)}><Icon size={18} /><span>{label}</span>{id === 'insights' && <span className="nav-new">3</span>}</button>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><span className="help-icon"><CircleHelp size={17} /></span><strong>Need a hand?</strong><p>We’re here to help you get the most from Brio.</p><button type="button" onClick={() => setNotice('Help center is a demo placeholder.')}>Visit help center <ArrowUpRight size={14} /></button></div>
          <button type="button" className="profile-row"><span className="profile-avatar">SA</span><span><strong>Samira Ahmed</strong><small>Workspace owner</small></span><Settings2 size={16} /></button>
        </div>
      </aside>
      {mobileNav && <button className="mobile-backdrop" aria-label="Close navigation" onClick={() => setMobileNav(false)} />}
      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left"><IconButton label="Open navigation" className="mobile-menu" onClick={() => setMobileNav(true)}><Menu size={19} /></IconButton><div className="breadcrumb">Workspace <ChevronRight size={14} /> <strong>{navigation.find((item) => item.id === page)?.label}</strong></div></div>
          <div className="topbar-actions"><div className="demo-badge"><span /> DEMO MODE</div><IconButton label="Search"><Search size={18} /></IconButton><IconButton label="Notifications"><Bell size={18} /><i className="notification-dot" /></IconButton><span className="top-divider" /><span className="top-avatar">SA</span></div>
        </header>
        <div className="page-content">
          {notice && <div className="notice" role="status">{notice}<button type="button" onClick={() => setNotice('')} aria-label="Dismiss"><X size={15} /></button></div>}
          {page === 'dashboard' && (
            <div className="page-enter">
              <section className="welcome-row">
                <div><div className="eyebrow">WEDNESDAY, DECEMBER 9, 2026 <span className="live-dot" /></div><h1>Good morning, Samira <span className="wave">✦</span></h1><p>Here’s what’s happening with your business today.</p></div>
                <button className="button-primary" type="button" onClick={preview}><Play size={16} fill="currentColor" /> Preview loading experience</button>
              </section>
              <section className="metrics-section">
                <SectionHeading eyebrow="YOUR BUSINESS AT A GLANCE" title="A healthy month so far" action={periodSelect} />
                <div className="metrics-grid">
                  <MetricCard label="Total revenue" value={taka(metrics.revenue)} change={growth(metrics.revenue, previous.revenue)} icon={Wallet} tone="mint" />
                  <MetricCard label="Net profit" value={taka(metrics.profit)} change={growth(metrics.profit, previous.profit)} icon={TrendingUp} tone="lavender" />
                  <MetricCard label="Profit margin" value={`${metrics.margin.toFixed(1)}%`} icon={BarChart3} tone="peach" sublabel={`${metrics.transactions} completed orders`} />
                  <MetricCard label="Pending payments" value={String(metrics.pending).padStart(2, '0')} icon={Clock3} tone="blue" sublabel="Awaiting settlement" />
                </div>
                <div className="metric-footnote"><DemoLabel /> Calculated from completed demo transactions and operating expenses. {metrics.transactions} completed orders from {metrics.customers} customers; pending orders are excluded.</div>
              </section>
              <div className="dashboard-grid">
                <section className="panel demand-panel">
                  <SectionHeading eyebrow="BANGLADESH · SIMULATED SIGNALS" title="What’s in demand?" action={<button className="subtle-link" type="button" onClick={() => changePage('insights')}>Explore all <ArrowUpRight size={14} /></button>} />
                  <div className="category-caption"><span className="category-dot" />Tailored for <strong>{preferences.businessCategory}</strong></div>
                  <DemandList products={products} />
                  <div className="signal-note"><Lightbulb size={15} /><span>Illustrative signals only—not proof of sales. <a href="https://trends.google.com/trends/" target="_blank" rel="noreferrer">How scores work <ExternalLink size={11} /></a></span></div>
                </section>
                <section className="panel insight-panel">
                  <SectionHeading eyebrow="FOR YOUR INDUSTRY" title="A little industry insight" action={<span className="round-illustration"><PackageCheck size={21} /></span>} />
                  <div className="industry-card">
                    <div className="industry-meta"><span>{preferences.businessCategory}</span><DemoLabel /></div>
                    <h3>{industry.title}</h3>
                    <p>{industry.summary}</p>
                    <a className="source-link" href={industry.url} target="_blank" rel="noreferrer">{industry.publisher} · Demo summary <ExternalLink size={13} /></a>
                  </div>
                  <div className="insight-bottom"><Globe2 size={15} /><span>Sample public-source summaries. Verify details with the publisher.</span><button type="button" aria-label="See market insights" onClick={() => changePage('insights')}><ChevronRight size={17} /></button></div>
                </section>
              </div>
              <section className="interest-section">
                <SectionHeading eyebrow="A LITTLE SOMETHING FOR YOU" title="Your interests, in the mix" action={<button className="subtle-link" type="button" onClick={() => changePage('preferences')}>Edit interests <ArrowUpRight size={14} /></button>} />
                <div className="interest-cards">
                  {selectedContent.filter((item) => !['business', 'industry'].includes(item.category)).slice(0, 2).map((item) => <ContentCard key={item.id} item={item} compact />)}
                  {selectedContent.filter((item) => !['business', 'industry'].includes(item.category)).length === 0 && <div className="empty-interests"><Sparkles size={18} /><span>Choose an interest to see a little more of what you love.</span><button className="subtle-link" type="button" onClick={() => changePage('preferences')}>Choose interests <ArrowUpRight size={14} /></button></div>}
                </div>
              </section>
              <section className="banner">
                <div className="banner-illustration"><Mascot activity="growth" small /></div>
                <div><span className="banner-kicker">A MORE PERSONAL WORKSPACE</span><h2>Your business keeps growing.<br />Your interests keep evolving.</h2><p>See what a more thoughtful loading moment can feel like.</p></div>
                <button className="button-light" type="button" onClick={preview}><Play size={15} fill="currentColor" /> Preview the experience</button>
              </section>
            </div>
          )}
          {page === 'analytics' && (
            <div className="page-enter">
              <section className="welcome-row analytics-welcome">
                <div><div className="eyebrow">BUSINESS PERFORMANCE</div><h1>Your numbers, made clear.</h1><p>A friendly view of the activity in your demo workspace.</p></div>{periodSelect}</section>
              <div className="analytics-alert"><ShieldCheck size={16} /><span><strong>Demo workspace.</strong> Financial figures are calculated from the sample transaction records below.</span><DemoLabel /></div>
              <div className="metrics-grid analytics-metrics">
                <MetricCard label="Revenue" value={taka(metrics.revenue)} change={growth(metrics.revenue, previous.revenue)} icon={Wallet} tone="mint" />
                <MetricCard label="Expenses" value={taka(metrics.expenses)} change={growth(metrics.expenses, previous.expenses)} icon={CreditCard} tone="peach" sublabel="Product costs + operating costs" />
                <MetricCard label="Net profit" value={taka(metrics.profit)} change={growth(metrics.profit, previous.profit)} icon={TrendingUp} tone="lavender" />
                <MetricCard label="Profit margin" value={`${metrics.margin.toFixed(1)}%`} icon={BarChart3} tone="blue" sublabel="Profit ÷ revenue" />
              </div>
              <Suspense fallback={<div className="chart-loading">Preparing demo charts…</div>}>
                <AnalyticsCharts chartData={chartData} productData={productData} bestProduct={metrics.bestProduct} />
              </Suspense>
            </div>
          )}
          {page === 'insights' && (
            <div className="page-enter">
              <section className="welcome-row"><div><div className="eyebrow">MARKET & INDUSTRY</div><h1>Ideas for what’s next.</h1><p>Public-source summaries and illustrative market signals for your category.</p></div><button className="button-secondary" type="button" onClick={() => changePage('preferences')}><Settings2 size={16} /> Change category</button></section>
              <div className="insight-controls"><label>Business category<select value={preferences.businessCategory} onChange={(event) => setCategory(event.target.value)}>{businessCategories.map((category) => <option key={category}>{category}</option>)}</select><ChevronDown size={15} /></label><DemoLabel>Simulated signals</DemoLabel></div>
              <section className="panel insights-demand"><SectionHeading eyebrow="BANGLADESH · ILLUSTRATIVE SIGNALS" title="What’s in demand?" action={<span className="score-explainer"><span className="score-dot" />Signal score / 100</span>} />
                <p className="panel-intro">Prototype score: search interest (40%), public procurement (25%), price trend (20%) and industry reports (15%). Inputs are simulated and normalized from 0–100; if any signal is missing, no score is produced. These scores do not prove demand.</p>
                <DemandList products={products} />
                <div className="demand-method"><Lightbulb size={17} /><div><strong>How to read this</strong><p>Scores are demonstration data, not economic forecasts or evidence of actual purchases. Search interest, tenders and price movements each have important limitations.</p><a href="https://trends.google.com/trends/" target="_blank" rel="noreferrer">Explore Google Trends <ExternalLink size={12} /></a></div></div>
              </section>
              <section className="news-section"><SectionHeading eyebrow="PUBLIC INDUSTRY UPDATES" title={`Stories around ${preferences.businessCategory.toLowerCase()}`} /><div className="news-grid">
                {[{ title: industry.title, summary: industry.summary, publisher: industry.publisher, date: industry.date, url: industry.url }, ...demoNews].map((story, index) => <article className="news-card" key={`${story.title}-${index}`}><div className="news-top"><span className="news-category">{index === 0 ? preferences.businessCategory : 'Bangladesh business'}</span><DemoLabel /></div><h3>{story.title}</h3><p>{story.summary}</p><div className="news-footer"><span>{story.publisher} · {story.date}</span><a href={story.url} target="_blank" rel="noreferrer" aria-label={`Open source for ${story.title}`}><ExternalLink size={15} /></a></div></article>)}
              </div><p className="source-disclaimer"><ShieldCheck size={14} />Demo summaries link to publisher sites. Headlines and summaries are illustrative and are not represented as current reporting.</p></section>
            </div>
          )}
          {page === 'forms' && (
            <div className="page-enter">
              <FormsFeature />
            </div>
          )}
          {page === 'invoices' && (
            <div className="page-enter invoice-page-shell">
              <InvoiceDesigner />
            </div>
          )}
          {page === 'preferences' && (
            <div className="page-enter">
              <section className="welcome-row"><div><div className="eyebrow">MAKE IT YOURS</div><h1>A workspace that gets you.</h1><p>Choose what matters. Your preferences save automatically on this device.</p></div><button className="button-primary" type="button" onClick={preview}><Play size={16} fill="currentColor" /> Preview my experience</button></section>
              <div className="preferences-layout">
                <div className="preferences-main">
                  <section className="panel preference-panel"><div className="panel-heading"><span className="preference-icon mint"><BriefcaseBusiness size={19} /></span><div><h2>Your business</h2><p>We’ll use this to find more relevant market signals.</p></div></div><label className="field-label" htmlFor="business-category">Business category</label><div className="category-select"><select id="business-category" value={preferences.businessCategory} onChange={(event) => setCategory(event.target.value)}>{businessCategories.map((category) => <option key={category}>{category}</option>)}</select><ChevronDown size={16} /></div><div className="auto-interest"><Check size={14} /> Business insights are always included for your workspace.</div></section>
                  <section className="panel preference-panel"><div className="panel-heading"><span className="preference-icon lilac"><Sparkles size={19} /></span><div><h2>Your interests</h2><p>Pick a few things you’d enjoy seeing between tasks.</p></div></div><div className="interest-option-grid">{interestOptions.map((item) => {
                    const selected = preferences.interests.includes(item.id)
                    return <button className={`interest-option ${selected ? 'selected' : ''}`} type="button" key={item.id} onClick={() => toggleInterest(item.id)} aria-pressed={selected}><span className="interest-check">{selected && <Check size={13} />}</span><span>{item.label}</span><span className="interest-group">{item.group}</span></button>
                  })}</div>
                    {preferences.interests.includes('religion') && <div className="religion-select"><div><strong>Which traditions would you like?</strong><small>Optional—choose only what you want to see.</small></div><div className="religion-chips">{['Islam', 'Hinduism', 'Christianity', 'Buddhism'].map((religion) => <button type="button" key={religion} className={preferences.religions.includes(religion) ? 'selected' : ''} onClick={() => selectReligion(religion)} aria-pressed={preferences.religions.includes(religion)}>{preferences.religions.includes(religion) && <Check size={12} />}{religion}</button>)}</div></div>}
                  </section>
                  <section className="panel preference-panel"><div className="panel-heading"><span className="preference-icon peach"><Settings2 size={19} /></span><div><h2>Fine-tune your feed</h2><p>Turn categories on or off. Business updates stay available.</p></div></div>
                    {[['sports', 'Sports'], ['technology', 'Technology & AI'], ['education', 'Education & discovery'], ['personal', 'Other personal interests'], ['religion', 'Religion & spirituality']].map(([key, label]) => <div className="toggle-row" key={key}><div><strong>{label}</strong><small>{key === 'religion' ? 'Only show traditions you select' : `Show ${label.toLowerCase()} cards in your experience`}</small></div><button role="switch" aria-checked={Boolean(preferences.enabledCategories[key])} aria-label={`Enable ${label}`} className={`switch ${preferences.enabledCategories[key] ? 'on' : ''}`} type="button" onClick={() => setCategoryEnabled(key, !preferences.enabledCategories[key])}><span /></button></div>)}
                  </section>
                  <section className="panel preference-panel frequency-panel"><div className="panel-heading"><span className="preference-icon mint"><Clock3 size={19} /></span><div><h2>How often should it show up?</h2><p>Set the balance of business, personal and learning moments.</p></div></div>
                    {[['business', 'Business insights'], ['personal', 'Personal interests'], ['knowledge', 'Learning & reflection']].map(([key, label]) => <label className="frequency-row" key={key}><span>{label}</span><input type="range" min="0" max="100" step="5" value={preferences.contentFrequency[key]} onChange={(event) => setFrequency(key, event.target.value)} aria-label={`${label} frequency`} /><strong>{preferences.contentFrequency[key]}%</strong></label>)}
                  </section>
                </div>
                <aside className="preferences-aside"><div className="preference-preview"><div className="preview-top"><span className="preview-kicker">YOUR PREVIEW</span><span className="preview-orbit"><Sparkles size={16} /></span></div><Mascot activity={preferences.interests.includes('cricket') ? 'cricket' : preferences.interests.includes('football') ? 'football' : 'growth'} small /><h3>Your moments,<br />your way.</h3><p>We’ll bring in a little business, a little curiosity, and what you love.</p><button className="button-primary full-width" type="button" onClick={preview}><Play size={15} fill="currentColor" /> Preview experience</button><div className="preview-safe"><ShieldCheck size={14} /> You’re in control of what appears.</div></div>
                  <div className="priority-card"><div className="priority-heading"><h3>Your order</h3><span>Top shows first</span></div><p>Use the arrows to change the order for personal topics.</p><div className="priority-list">{preferences.interests.map((id, index) => {
                    const label = id === 'business' ? 'Business insights' : interestOptions.find((item) => item.id === id)?.label || id
                    return <div className="priority-item" key={id}><span className="priority-number">{index + 1}</span><span>{label}</span><div>{id !== 'business' && <><IconButton label={`Move ${label} up`} onClick={() => movePriority(id, -1)}><ArrowUp size={14} /></IconButton><IconButton label={`Move ${label} down`} onClick={() => movePriority(id, 1)}><ArrowDown size={14} /></IconButton></>}</div></div>
                  })}</div></div>
                </aside>
              </div>
            </div>
          )}
          <footer className="page-footer"><span>© 2026 Brio workspace</span><span><DemoLabel /> All metrics and market signals are simulated for this prototype.</span><a href="https://www.tbsnews.net/" target="_blank" rel="noreferrer">About this demo <ArrowUpRight size={12} /></a></footer>
        </div>
      </main>
      <AnimatePresence>{showLoading && <LoadingExperience key="loading" preferences={preferences} recentlyShown={recentContent} metrics={metrics} quick={quickLoading} onClose={finishLoading} />}</AnimatePresence>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/forms/f/:formId" element={<PublicFormPage />} />
        <Route path="*" element={<WorkspaceApp />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
