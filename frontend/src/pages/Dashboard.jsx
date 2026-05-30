import { useEffect, useState } from 'react'
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { getStats, getHistory } from '../api'

const COLORS = { Positive: '#1D9E75', Negative: '#D85A30', Neutral: '#888780' }

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, positive: 0, negative: 0, neutral: 0 })
  const [recent, setRecent] = useState([])
  const [trend, setTrend] = useState([])

  useEffect(() => {
    getStats().then(r => setStats(r.data)).catch(() => {})
    getHistory(20).then(r => {
      setRecent(r.data.slice(0, 6))
      setTrend(r.data.slice(0, 12).reverse().map((d, i) => ({ i: i + 1, polarity: d.polarity })))
    }).catch(() => {})
  }, [])

  const pieData = [
    { name: 'Positive', value: stats.positive },
    { name: 'Negative', value: stats.negative },
    { name: 'Neutral', value: stats.neutral },
  ]

  return (
    <div>
      <div className="page-title">Dashboard</div>

      <div className="metrics">
        <div className="metric-card"><div className="metric-label">Total Analyzed</div><div className="metric-value">{stats.total}</div></div>
        <div className="metric-card"><div className="metric-label">Positive</div><div className="metric-value pos">{stats.positive}</div></div>
        <div className="metric-card"><div className="metric-label">Negative</div><div className="metric-value neg">{stats.negative}</div></div>
        <div className="metric-card"><div className="metric-label">Neutral</div><div className="metric-value neu">{stats.neutral}</div></div>
      </div>

      <div className="grid2">
        <div className="card">
          <div className="card-title">Sentiment distribution</div>
          {stats.total === 0 ? (
            <div className="empty-state"><i className="ti ti-chart-pie" />No data yet</div>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                  {pieData.map((entry) => <Cell key={entry.name} fill={COLORS[entry.name]} />)}
                </Pie>
                <Tooltip formatter={(v, n) => [v, n]} />
              </PieChart>
            </ResponsiveContainer>
          )}
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', fontSize: 12, color: 'var(--text2)', marginTop: 8 }}>
            {Object.entries(COLORS).map(([k, c]) => (
              <span key={k} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ width: 10, height: 10, borderRadius: 2, background: c, display: 'inline-block' }} />
                {k}
              </span>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-title">Polarity trend</div>
          {trend.length === 0 ? (
            <div className="empty-state"><i className="ti ti-chart-line" />No data yet</div>
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={trend}>
                <XAxis dataKey="i" tick={{ fontSize: 11 }} />
                <YAxis domain={[-1, 1]} tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v) => v.toFixed(2)} />
                <Line type="monotone" dataKey="polarity" stroke="#3266ad" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      <div className="card">
        <div className="card-title">Recent analyses</div>
        {recent.length === 0 ? (
          <div className="empty-state"><i className="ti ti-history" />No analyses yet. Try analyzing some text!</div>
        ) : (
          recent.map(item => (
            <div key={item.id} className="history-item">
              <span className={`badge ${item.label.toLowerCase()}`}>{item.label}</span>
              <span className="history-text">{item.text}</span>
              <span className="history-time">{new Date(item.created_at).toLocaleTimeString()}</span>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
