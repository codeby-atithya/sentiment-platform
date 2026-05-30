import { useEffect, useState } from 'react'
import { getHistory } from '../api'

export default function History() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    getHistory(100).then(r => {
      setItems(r.data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const filtered = filter === 'All' ? items : items.filter(i => i.label === filter)

  return (
    <div>
      <div className="page-title">Analysis history</div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {['All', 'Positive', 'Negative', 'Neutral'].map(f => (
          <button key={f} className="btn" style={{ fontSize: 13, padding: '6px 14px', fontWeight: filter === f ? 600 : 400 }}
            onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      <div className="card">
        {loading ? (
          <div className="empty-state"><i className="ti ti-loader" />Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <i className="ti ti-history" />
            No analyses yet. Start by analyzing some text!
          </div>
        ) : (
          <table>
            <thead>
              <tr><th>Text</th><th>Sentiment</th><th>Polarity</th><th>Time</th></tr>
            </thead>
            <tbody>
              {filtered.map(item => (
                <tr key={item.id}>
                  <td className="text-cell" style={{ maxWidth: 300 }}>{item.text}</td>
                  <td><span className={`badge ${item.label.toLowerCase()}`}>{item.label}</span></td>
                  <td style={{ fontWeight: 500 }}>{item.polarity}</td>
                  <td style={{ color: 'var(--text3)', fontSize: 12 }}>
                    {new Date(item.created_at).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
