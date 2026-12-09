export const businessCategories = [
  'Logistics', 'Retail & E-commerce', 'Manufacturing', 'Food & Beverage',
  'Agriculture', 'Technology', 'Healthcare', 'Wholesale & Distribution',
  'Fashion', 'Construction',
]

export const interestOptions = [
  { id: 'cricket', label: 'Cricket', group: 'Sports' },
  { id: 'football', label: 'Football', group: 'Sports' },
  { id: 'technology', label: 'Technology & AI', group: 'Ideas' },
  { id: 'religion', label: 'Religion & spirituality', group: 'Ideas' },
  { id: 'education', label: 'Education & discovery', group: 'Ideas' },
  { id: 'finance', label: 'Finance & economy', group: 'Ideas' },
  { id: 'entertainment', label: 'Entertainment', group: 'Ideas' },
  { id: 'travel', label: 'Travel & culture', group: 'Ideas' },
  { id: 'science', label: 'Science & discovery', group: 'Ideas' },
]

export const defaultPreferences = {
  businessCategory: 'Logistics',
  interests: ['business', 'cricket', 'technology'],
  priorities: { business: 1, cricket: 2, technology: 3 },
  contentFrequency: { business: 40, personal: 40, knowledge: 20 },
  enabledCategories: { business: true, sports: true, technology: true, religion: false, education: true, personal: true },
  religions: [],
}

export const transactions = [
  { id: 'TX-101', date: '2026-12-03', customer: 'Nahar Traders', product: 'Thermal labels', revenue: 86000, cost: 52100, status: 'completed' },
  { id: 'TX-102', date: '2026-12-06', customer: 'Bengal Supply Co.', product: 'Packaging materials', revenue: 124000, cost: 78500, status: 'completed' },
  { id: 'TX-103', date: '2026-12-08', customer: 'Mitali Mart', product: 'Barcode scanners', revenue: 63500, cost: 41800, status: 'completed' },
  { id: 'TX-104', date: '2026-12-09', customer: 'Eastern Express', product: 'Warehouse bins', revenue: 74200, cost: 46900, status: 'completed' },
  { id: 'TX-105', date: '2026-12-10', customer: 'Rahman Enterprise', product: 'Packaging materials', revenue: 92800, cost: 60400, status: 'completed' },
  { id: 'TX-106', date: '2026-12-09', customer: 'City Cargo', product: 'Thermal labels', revenue: 48700, cost: 29800, status: 'pending' },
  { id: 'TX-107', date: '2026-12-15', customer: 'Nahar Traders', product: 'Barcode scanners', revenue: 103000, cost: 67600, status: 'completed' },
  { id: 'TX-108', date: '2026-12-18', customer: 'Bengal Supply Co.', product: 'Packaging materials', revenue: 118500, cost: 76100, status: 'completed' },
  { id: 'TX-109', date: '2026-11-02', customer: 'Mitali Mart', product: 'Thermal labels', revenue: 71200, cost: 46100, status: 'completed' },
  { id: 'TX-110', date: '2026-11-07', customer: 'Eastern Express', product: 'Packaging materials', revenue: 98500, cost: 63700, status: 'completed' },
  { id: 'TX-111', date: '2026-11-11', customer: 'Rahman Enterprise', product: 'Warehouse bins', revenue: 68300, cost: 42800, status: 'completed' },
  { id: 'TX-112', date: '2026-11-19', customer: 'City Cargo', product: 'Barcode scanners', revenue: 82700, cost: 55400, status: 'completed' },
  { id: 'TX-113', date: '2026-10-04', customer: 'Nahar Traders', product: 'Packaging materials', revenue: 79400, cost: 52300, status: 'completed' },
  { id: 'TX-114', date: '2026-10-12', customer: 'Bengal Supply Co.', product: 'Warehouse bins', revenue: 68200, cost: 43200, status: 'completed' },
  { id: 'TX-115', date: '2026-10-23', customer: 'Mitali Mart', product: 'Thermal labels', revenue: 73500, cost: 47800, status: 'completed' },
  { id: 'TX-116', date: '2026-09-05', customer: 'Eastern Express', product: 'Barcode scanners', revenue: 62600, cost: 41600, status: 'completed' },
  { id: 'TX-117', date: '2026-09-14', customer: 'Rahman Enterprise', product: 'Packaging materials', revenue: 58900, cost: 38200, status: 'completed' },
  { id: 'TX-118', date: '2026-09-27', customer: 'City Cargo', product: 'Warehouse bins', revenue: 64200, cost: 41600, status: 'completed' },
]

export const expenses = [
  { date: '2026-12-01', amount: 72000, label: 'Operations & payroll' },
  { date: '2026-12-09', amount: 18500, label: 'Facility & utilities' },
  { date: '2026-11-01', amount: 68100, label: 'Operations & payroll' },
  { date: '2026-11-15', amount: 19200, label: 'Facility & utilities' },
  { date: '2026-10-01', amount: 65900, label: 'Operations & payroll' },
  { date: '2026-10-15', amount: 17600, label: 'Facility & utilities' },
  { date: '2026-09-01', amount: 63800, label: 'Operations & payroll' },
  { date: '2026-09-15', amount: 16900, label: 'Facility & utilities' },
]

const productsByCategory = {
  logistics: [
    ['Reusable packaging', 82, '+12%', 'Rising interest'],
    ['Thermal label printers', 76, '+8%', 'Rising interest'],
    ['Warehouse storage bins', 69, '0%', 'Stable interest'],
    ['Barcode scanners', 63, '+4%', 'Rising interest'],
  ],
  retail: [
    ['Personal care products', 84, '+11%', 'Rising interest'],
    ['Home organization', 77, '+7%', 'Rising interest'],
    ['Everyday electronics', 71, '+3%', 'Stable interest'],
    ['Modest fashion', 66, '+5%', 'Rising interest'],
  ],
  fashion: [
    ['Ready-made garments', 83, '+9%', 'Rising interest'],
    ['Natural-fiber textiles', 76, '+6%', 'Rising interest'],
    ['Workwear essentials', 70, '+2%', 'Stable interest'],
    ['Footwear & accessories', 64, '+4%', 'Rising interest'],
  ],
  agriculture: [
    ['Irrigation equipment', 79, '+8%', 'Rising interest'],
    ['Quality seeds', 74, '+4%', 'Stable interest'],
    ['Small farm machinery', 70, '+6%', 'Rising interest'],
    ['Organic soil inputs', 61, '—', 'Insufficient data'],
  ],
  manufacturing: [
    ['Packaging equipment', 81, '+8%', 'Rising interest'],
    ['Industrial components', 74, '+5%', 'Rising interest'],
    ['Safety equipment', 68, '+2%', 'Stable interest'],
    ['Recycled materials', 62, '—', 'Insufficient data'],
  ],
  food: [
    ['Food-grade packaging', 82, '+8%', 'Rising interest'],
    ['Cold-chain equipment', 76, '+6%', 'Rising interest'],
    ['Commercial kitchen tools', 69, '+3%', 'Stable interest'],
    ['Dairy processing supplies', 63, '—', 'Insufficient data'],
  ],
  technology: [
    ['Business software tools', 83, '+10%', 'Rising interest'],
    ['Network equipment', 77, '+7%', 'Rising interest'],
    ['Power backup devices', 71, '+3%', 'Stable interest'],
    ['Data security services', 65, '+5%', 'Rising interest'],
  ],
  healthcare: [
    ['Clinic supplies', 82, '+8%', 'Rising interest'],
    ['Diagnostic equipment', 76, '+6%', 'Rising interest'],
    ['Patient-care essentials', 71, '+3%', 'Stable interest'],
    ['Medical cold storage', 64, '—', 'Insufficient data'],
  ],
  wholesale: [
    ['Inventory management tools', 81, '+8%', 'Rising interest'],
    ['Reusable shipping cartons', 75, '+6%', 'Rising interest'],
    ['Point-of-sale devices', 69, '+3%', 'Stable interest'],
    ['Storage shelving', 64, '+4%', 'Rising interest'],
  ],
  construction: [
    ['Worksite safety gear', 82, '+9%', 'Rising interest'],
    ['Energy-efficient lighting', 76, '+6%', 'Rising interest'],
    ['Construction fasteners', 70, '+3%', 'Stable interest'],
    ['Waterproofing materials', 65, '+4%', 'Rising interest'],
  ],
}

export const demandWeights = { searchInterest: 0.4, procurement: 0.25, priceTrend: 0.2, industryReport: 0.15 }

export function calculateDemandScore(signals) {
  const keys = Object.keys(demandWeights)
  if (!signals || keys.some((key) => !Number.isFinite(signals[key]) || signals[key] < 0 || signals[key] > 100)) return null
  const weightedScore = keys.reduce((sum, key) => sum + signals[key] * demandWeights[key], 0)
  return Math.round(weightedScore)
}

export function getDemandProducts(category) {
  const key = category.toLowerCase().split(/[ &]/)[0]
  const products = productsByCategory[key] || productsByCategory.retail
  return products.map(([name, sampleScore, change, trend], index) => {
    const signals = {
      searchInterest: Math.min(100, sampleScore + 8),
      procurement: Math.max(0, sampleScore - 6),
      priceTrend: Math.max(0, sampleScore - 10),
      industryReport: Math.min(100, sampleScore + 2),
    }
    return {
      name,
      score: calculateDemandScore(signals),
      change,
      trend,
      signals,
      rank: index + 1,
      evidence: `Simulated normalized inputs — search ${signals.searchInterest}, procurement ${signals.procurement}, price ${signals.priceTrend}, industry report ${signals.industryReport}.`,
      source: 'Simulated demo signal',
      sourceUrl: 'https://trends.google.com/trends/',
      observedAt: 'Dec 09, 2026',
      confidence: calculateDemandScore(signals) == null ? 'Low' : 'Medium',
    }
  })
}

const industryByCategory = {
  logistics: ['Smarter routes are reshaping last-mile delivery', 'Bangladesh logistics operators are testing digital tools to reduce idle fleet time. A useful signal for teams reviewing route planning.', 'The Business Standard', 'https://www.tbsnews.net/'],
  retail: ['Retailers rethink the everyday shopping experience', 'Local retailers are investing in convenient digital ordering and customer service as shopping habits continue to evolve.', 'The Daily Star', 'https://www.thedailystar.net/business'],
  fashion: ['Apparel makers explore higher-value product lines', 'Industry conversations are turning toward product diversification, improved traceability and more resilient sourcing.', 'The Business Standard', 'https://www.tbsnews.net/'],
  agriculture: ['Digital tools bring new visibility to farm supply chains', 'Public programs and industry groups continue to explore ways to improve access to timely agricultural information.', 'The Daily Star', 'https://www.thedailystar.net/business'],
  manufacturing: ['Manufacturers focus on efficient, resilient operations', 'New investment discussions highlight energy efficiency and dependable sourcing across local production networks.', 'The Business Standard', 'https://www.tbsnews.net/'],
  food: ['Food businesses look at safer, smarter supply chains', 'Cold-chain planning, food-safe packaging and dependable supplier relationships are recurring themes for food businesses.', 'The Daily Star', 'https://www.thedailystar.net/business'],
  technology: ['Digital businesses invest in dependable infrastructure', 'Local technology companies are considering reliable connectivity, cybersecurity and practical tools for growing teams.', 'The Business Standard', 'https://www.tbsnews.net/'],
  healthcare: ['Healthcare providers focus on accessible services', 'Public conversations continue around service access, quality and responsible adoption of health technology.', 'The Daily Star', 'https://www.thedailystar.net/health'],
  wholesale: ['Distribution networks explore more connected operations', 'Inventory visibility and dependable last-mile relationships are important themes for wholesale operators.', 'The Business Standard', 'https://www.tbsnews.net/'],
  construction: ['Construction firms explore efficiency and safety', 'Industry discussions highlight safer worksites, responsible sourcing and energy-conscious building practices.', 'The Daily Star', 'https://www.thedailystar.net/business'],
}

export const demoNews = [
  { title: 'Bangladesh’s SME sector looks to digital trade', summary: 'Businesses are exploring simpler digital tools to manage orders, payments and customer relationships.', publisher: 'The Daily Star', date: 'Dec 08, 2026', url: 'https://www.thedailystar.net/business' },
  { title: 'Local firms strengthen regional supply networks', summary: 'Industry observers point to growing interest in more resilient sourcing and distribution partnerships.', publisher: 'The Business Standard', date: 'Dec 05, 2026', url: 'https://www.tbsnews.net/' },
]

export function getIndustryInsight(category) {
  const key = category.toLowerCase().split(/[ &]/)[0]
  const [title, summary, publisher, url] = industryByCategory[key] || industryByCategory.retail
  return { title, summary, publisher, url, date: 'Dec 09, 2026' }
}

export const contentLibrary = [
  { id: 'growth', category: 'business', title: 'A steady month for your business', description: 'Your completed orders are contributing to a healthy month. See how revenue and costs compare in Analytics.', source: 'Your demo workspace', sourceUrl: '#analytics', contentType: 'insight', demo: true, mascot: 'growth' },
  { id: 'logistics', category: 'industry', title: 'Smarter routes are reshaping delivery', description: 'Route planning and real-time visibility remain important themes for logistics teams in Bangladesh.', source: 'The Business Standard', sourceUrl: 'https://www.tbsnews.net/', contentType: 'industry', demo: true, mascot: 'package' },
  { id: 'fashion', category: 'industry', title: 'Fashion makers explore new product lines', description: 'Diversification and more resilient sourcing are prominent themes in the apparel sector.', source: 'The Daily Star', sourceUrl: 'https://www.thedailystar.net/business', contentType: 'industry', demo: true, mascot: 'package' },
  { id: 'cricket', category: 'sports', title: 'Cricket: the next over is yours', description: 'A quick cricket moment while your workspace gets everything ready. No live score is shown in this demo.', source: 'Demo sports card', sourceUrl: 'https://www.espncricinfo.com/', contentType: 'interest', demo: true, mascot: 'cricket' },
  { id: 'football', category: 'sports', title: 'Football: take a quick match-day pause', description: 'Your football interests are in the lineup. Fixture and score data is not connected in this demo.', source: 'Demo sports card', sourceUrl: 'https://www.fifa.com/', contentType: 'interest', demo: true, mascot: 'football' },
  { id: 'tech', category: 'technology', interestId: 'technology', title: 'Small AI tools, practical business gains', description: 'Automation can help teams spend less time on repetitive admin and more time serving customers.', source: 'Demo knowledge card', sourceUrl: 'https://www.weforum.org/agenda/technology/', contentType: 'knowledge', demo: true, mascot: 'tech' },
  { id: 'education', category: 'education', title: 'A little curiosity goes a long way', description: 'Taking a moment to learn something new can spark a fresh perspective at work and beyond.', source: 'Demo knowledge card', sourceUrl: 'https://www.khanacademy.org/', contentType: 'knowledge', demo: true, mascot: 'book' },
  { id: 'finance', category: 'personal', interestId: 'finance', title: 'A small habit for clearer cash flow', description: 'A weekly check-in on expected payments can help small teams plan upcoming expenses with more confidence.', source: 'Demo finance card', sourceUrl: 'https://www.bb.org.bd/', contentType: 'interest', demo: true, mascot: 'growth' },
  { id: 'entertainment', category: 'personal', interestId: 'entertainment', title: 'A creative reset for a busy day', description: 'A short break with a favorite story, song or film can be a welcome reset between tasks.', source: 'Demo culture card', sourceUrl: 'https://www.bfi.org.uk/', contentType: 'interest', demo: true, mascot: 'book' },
  { id: 'travel', category: 'personal', interestId: 'travel', title: 'Discover a new corner of Bangladesh', description: 'From river landscapes to historic neighborhoods, there is always more local culture to explore.', source: 'Demo travel card', sourceUrl: 'https://beautifulbangladesh.gov.bd/', contentType: 'interest', demo: true, mascot: 'package' },
  { id: 'science', category: 'education', title: 'Science changes how we see the everyday', description: 'Curious questions about the world around us can lead to useful discoveries, in work and life.', source: 'Demo knowledge card', sourceUrl: 'https://www.science.org/', contentType: 'knowledge', demo: true, mascot: 'tech' },
  { id: 'religion-islam', category: 'religion', interestId: 'religion', religion: 'Islam', title: 'A reflection on ease after hardship', description: 'A short paraphrase of a passage about hope and perseverance. Translation wording varies by edition.', source: 'Quran, 94:5–6 · Quran.com', sourceUrl: 'https://quran.com/94/5-6', contentType: 'reflection', demo: true, mascot: 'book' },
  { id: 'religion-hinduism', category: 'religion', interestId: 'religion', religion: 'Hinduism', title: 'A reflection on action and intention', description: 'A brief, non-doctrinal reflection on the teaching commonly associated with Bhagavad Gita 2:47.', source: 'Bhagavad Gita, 2:47 · Gita Supersite', sourceUrl: 'https://www.gitasupersite.iitk.ac.in/srimad?language=dv&field_chapter_value=2&field_nsutra_value=47', contentType: 'reflection', demo: true, mascot: 'book' },
  { id: 'religion-christianity', category: 'religion', interestId: 'religion', religion: 'Christianity', title: 'A reflection on purpose and plans', description: 'A gentle paraphrase of a verse often read as encouragement to act with care and intention.', source: 'Proverbs 16:3 · Bible Gateway', sourceUrl: 'https://www.biblegateway.com/passage/?search=Proverbs%2016%3A3', contentType: 'reflection', demo: true, mascot: 'book' },
  { id: 'religion-buddhism', category: 'religion', interestId: 'religion', religion: 'Buddhism', title: 'A reflection on patience and kindness', description: 'A brief paraphrase of a teaching on avoiding harm and cultivating wholesome actions.', source: 'Dhammapada, verse 183 · SuttaCentral', sourceUrl: 'https://suttacentral.net/dhp183/en/sujato', contentType: 'reflection', demo: true, mascot: 'book' },
]

export function getPersonalizedContent(preferences, library = contentLibrary, context = {}) {
  const options = []
  const metrics = context.metrics
  const businessContent = library.find((item) => item.category === 'business')
  if (businessContent && metrics) {
    const formatTaka = (value) => `৳${new Intl.NumberFormat('en-BD', { maximumFractionDigits: 0 }).format(Math.round(value || 0))}`
    options.push({
      ...businessContent,
      title: metrics.transactions
        ? `You completed ${metrics.transactions} orders this period`
        : 'Your business insights are ready',
      description: metrics.transactions
        ? `Completed demo orders generated ${formatTaka(metrics.revenue)} in revenue and ${formatTaka(metrics.profit)} in net profit.`
        : 'Your workspace will show business insights as completed demo transactions become available.',
    })
  } else {
    options.push(...library.filter((item) => item.category === 'business'))
  }
  const industry = getIndustryInsight(preferences.businessCategory)
  options.push({
    id: `industry-${preferences.businessCategory}`,
    category: 'industry',
    title: industry.title,
    description: industry.summary,
    source: `${industry.publisher} · Demo summary`,
    sourceUrl: industry.url,
    contentType: 'industry',
    demo: true,
    mascot: 'package',
  })
  const selectedSports = (preferences.interests || []).filter((id) => ['cricket', 'football'].includes(id))
  if (preferences.enabledCategories?.sports !== false) {
    options.push(...library.filter((item) => selectedSports.includes(item.id)))
  }
  if (preferences.enabledCategories?.technology !== false && preferences.interests?.includes('technology')) {
    options.push(...library.filter((item) => item.category === 'technology'))
  }
  if (preferences.enabledCategories?.education !== false && preferences.interests?.includes('education')) {
    options.push(...library.filter((item) => item.category === 'education' && (!item.interestId || preferences.interests?.includes(item.interestId))))
  }
  if (preferences.enabledCategories?.personal !== false) {
    options.push(...library.filter((item) => item.category === 'personal' && preferences.interests?.includes(item.interestId)))
  }
  if (preferences.enabledCategories?.religion && preferences.interests?.includes('religion')) {
    const selectedReligions = preferences.religions || []
    options.push(...library.filter((item) => item.category === 'religion' && selectedReligions.includes(item.religion)))
  }
  const deduped = options.filter((item, index, list) => list.findIndex((other) => other.id === item.id) === index)
  const recentlyShown = context.recentlyShown || []
  const available = deduped.filter((item) => !recentlyShown.includes(item.id))
  const candidates = available.length ? available : deduped
  const groups = {
    business: candidates.filter((item) => ['business', 'industry'].includes(item.category)),
    personal: candidates.filter((item) => ['sports', 'technology', 'personal'].includes(item.category)),
    knowledge: candidates.filter((item) => ['education', 'religion'].includes(item.category)),
  }
  const interestOrder = preferences.interests || []
  const priorityFor = (item) => {
    if (['business', 'industry'].includes(item.category)) return 0
    const preferenceId = item.interestId || item.id
    const index = interestOrder.indexOf(preferenceId)
    return index < 0 ? Number.MAX_SAFE_INTEGER : index + 1
  }
  for (const items of Object.values(groups)) {
    items.sort((a, b) => priorityFor(a) - priorityFor(b))
  }
  const weights = { ...defaultPreferences.contentFrequency, ...(preferences.contentFrequency || {}) }
  const deficits = { business: 0, personal: 0, knowledge: 0 }
  const cursors = { business: 0, personal: 0, knowledge: 0 }
  const sequence = []
  while (sequence.length < candidates.length) {
    const active = Object.keys(groups).filter((key) => cursors[key] < groups[key].length)
    if (!active.length) break
    active.forEach((key) => { deficits[key] += Math.max(0, weights[key] || 0) })
    const totalWeight = active.reduce((sum, key) => sum + Math.max(0, weights[key] || 0), 0)
    const selected = active.reduce((best, key) => deficits[key] > deficits[best] ? key : best, active[0])
    deficits[selected] -= totalWeight
    sequence.push(groups[selected][cursors[selected]])
    cursors[selected] += 1
  }
  return sequence
}

export function readPreferences() {
  try {
    const saved = JSON.parse(localStorage.getItem('userPreferences'))
    if (!saved || typeof saved !== 'object') return defaultPreferences
    const categories = businessCategories
    const interests = Array.isArray(saved.interests)
      ? [...new Set(['business', ...saved.interests.filter((id) => interestOptions.some((item) => item.id === id))])]
      : defaultPreferences.interests
    const enabledCategories = { ...defaultPreferences.enabledCategories }
    for (const key of Object.keys(defaultPreferences.enabledCategories)) {
      if (typeof saved.enabledCategories?.[key] === 'boolean') enabledCategories[key] = saved.enabledCategories[key]
    }
    return {
      ...defaultPreferences,
      ...saved,
      businessCategory: categories.includes(saved.businessCategory) ? saved.businessCategory : defaultPreferences.businessCategory,
      interests,
      priorities: Object.fromEntries(interests.map((id, index) => {
        const priority = Number(saved.priorities?.[id])
        return [id, Number.isFinite(priority) && priority > 0 ? priority : index + 1]
      })),
      contentFrequency: Object.fromEntries(Object.keys(defaultPreferences.contentFrequency).map((key) => {
        const value = Number(saved.contentFrequency?.[key])
        return [key, Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : defaultPreferences.contentFrequency[key]]
      })),
      enabledCategories,
      religions: Array.isArray(saved.religions) ? saved.religions.filter((item) => ['Islam', 'Hinduism', 'Christianity', 'Buddhism'].includes(item)) : [],
    }
  } catch {
    return defaultPreferences
  }
}
