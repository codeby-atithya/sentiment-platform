import { useState } from 'react'
import { analyzeText } from '../api'

const ICON = { Positive: 'ti-mood-happy', Negative: 'ti-mood-sad', Neutral: 'ti-mood-neutral' }

export default function Analyze() {
  const [text, setText] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleAnalyze = async () => {
    if (!text.trim()) return
    setLoading(true)
    setError('')
    try {
      const res = await analyzeText(text)
      setResult(res.data)
    } catch {
      setError('Could not connect to backend. Make sure the server is running.')
    } finally {
      setLoading(false)
    }
  }

  const cls = result?.label?.toLowerCase()
  const polPct = result ? ((result.polarity + 1) / 2 * 100).toFixed(0) : 0
  const polColor = cls === 'positive' ? '#1D9E75' : cls === 'negative' ? '#D85A30' : '#888780'

  return (
    <div>
      <div className="page-title">Analyze text</div>
      <div className="card">
        <div className="card-title">Enter any text — tweet, review, or comment</div>
        <textarea
          rows={5}
          placeholder="e.g. The product is absolutely amazing, I love it!"
          value={text}
          onChange={e => setText(e.target.value)}
        />
        {error && <p style={{ color: 'var(--neg)', fontSize: 13, marginTop: 8 }}>{error}</p>}
        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <button className="btn primary" onClick={handleAnalyze} disabled={loading}>
            <i className="ti ti-sparkles" />
            {loading ? 'Analyzing...' : 'Analyze'}
          </button>
          <button className="btn" onClick={() => { setText(''); setResult(null); setError('') }}>
            <i className="ti ti-x" /> Clear
          </button>
        </div>

        {result && (
          <div className="result-box">
            <div className="result-row">
              <span className="result-label">Sentiment</span>
              <span className={`badge ${cls}`}>
                <i className={`ti ${ICON[result.label]}`} /> {result.label}
              </span>
            </div>
            <div className="result-row">
              <span className="result-label">Polarity</span>
              <div style={{ display: 'flex', alignItems: 'center', flex: 1, marginLeft: 12 }}>
                <div className="progress-wrap">
                  <div className="progress-fill" style={{ width: polPct + '%', background: polColor }} />
                </div>
                <span style={{ fontSize: 13, fontWeight: 500, minWidth: 36, textAlign: 'right' }}>{result.polarity}</span>
              </div>
            </div>
            <div className="result-row">
              <span className="result-label">Subjectivity</span>
              <div style={{ display: 'flex', alignItems: 'center', flex: 1, marginLeft: 12 }}>
                <div className="progress-wrap">
                  <div className="progress-fill" style={{ width: (result.subjectivity * 100).toFixed(0) + '%', background: '#3266ad' }} />
                </div>
                <span style={{ fontSize: 13, fontWeight: 500, minWidth: 36, textAlign: 'right' }}>{result.subjectivity}</span>
              </div>
            </div>
            <p style={{ fontSize: 13, color: 'var(--text2)', marginTop: 8 }}>{result.summary}</p>
          </div>
        )}
      </div>

      <div className="card">
        <div className="card-title">Try these examples</div>
        {[
          'The movie was absolutely breathtaking! Best film of the year.',
          'Terrible customer service. Waited 2 hours and no one helped.',
          'The package arrived on Tuesday as expected.',
        ].map(ex => (
          <button key={ex} className="btn" style={{ marginRight: 8, marginBottom: 8, fontSize: 13 }}
            onClick={() => { setText(ex); setResult(null) }}>
            {ex.slice(0, 50)}...
          </button>
        ))}
      </div>
    </div>
  )
}
