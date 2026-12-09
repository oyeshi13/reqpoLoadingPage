import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Line, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from 'recharts'
import { PackageCheck } from 'lucide-react'

const taka = (value) => `৳${new Intl.NumberFormat('en-BD', { maximumFractionDigits: 0 }).format(Math.round(value || 0))}`

function SectionHeading({ eyebrow, title, action }) {
  return (
    <div className="section-heading">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h2>{title}</h2>
      </div>
      {action}
    </div>
  )
}

export default function AnalyticsCharts({ chartData, productData, bestProduct }) {
  return (
    <>
      <section className="panel chart-panel">
        <SectionHeading eyebrow="MONTHLY OVERVIEW" title="Revenue & profit trend" action={<span className="chart-legend"><i className="legend-revenue" />Revenue <i className="legend-profit" />Profit</span>} />
        <div className="chart-wrap">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 16, right: 12, left: 3, bottom: 0 }}>
              <defs><linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5cb89f" stopOpacity={.2} /><stop offset="95%" stopColor="#5cb89f" stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid stroke="#edf1ef" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#8c9995', fontSize: 12 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#8c9995', fontSize: 11 }} tickFormatter={(value) => `${Math.round(value / 1000)}k`} width={42} />
              <Tooltip formatter={(value, name) => [taka(value), name]} contentStyle={{ border: '1px solid #e8efeb', borderRadius: 12, boxShadow: '0 8px 24px #274a3915' }} />
              <Area type="monotone" dataKey="Revenue" stroke="#36a889" strokeWidth={2.5} fill="url(#revenueFill)" />
              <Line type="monotone" dataKey="Profit" stroke="#8875d9" strokeWidth={2.5} dot={{ r: 3, fill: '#8875d9', strokeWidth: 0 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="chart-caption">Monthly revenue includes completed transactions only. Values shown in Bangladeshi taka.</div>
      </section>
      <div className="analytics-bottom">
        <section className="panel mini-chart">
          <SectionHeading eyebrow="ORDER ACTIVITY" title="Completed transactions" />
          <div className="chart-wrap short">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} barSize={27}>
                <CartesianGrid stroke="#edf1ef" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#8c9995', fontSize: 12 }} />
                <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: '#8c9995', fontSize: 11 }} width={26} />
                <Tooltip />
                <Bar dataKey="Orders" fill="#81cbb6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className="panel mini-chart">
          <SectionHeading eyebrow="PRODUCT PERFORMANCE" title="Revenue by product" />
          <div className="chart-wrap short">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={productData} layout="vertical" barSize={15} margin={{ left: 3, right: 7 }}>
                <CartesianGrid stroke="#edf1ef" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="product" axisLine={false} tickLine={false} tick={{ fill: '#82938a', fontSize: 9 }} width={105} />
                <Tooltip formatter={(value) => taka(value)} />
                <Bar dataKey="revenue" fill="#9b8cdf" radius={[0, 5, 5, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className="panel best-product">
          <span className="top-product-icon"><PackageCheck size={20} /></span>
          <div className="eyebrow">TOP PRODUCT · DEMO DATA</div>
          <h3>{bestProduct?.name || 'No completed orders yet'}</h3>
          <div className="best-revenue">{taka(bestProduct?.revenue || 0)}</div>
          <p>Revenue from the best-performing product in the selected period.</p>
        </section>
      </div>
    </>
  )
}
