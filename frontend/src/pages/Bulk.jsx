import { useState, useRef } from 'react'
import { analyzeBulk } from '../api'

const SAMPLE_CSV = `text
I absolutely love this product! Amazing quality.
Terrible experience, completely broken and useless.
The item arrived on time as expected.
Best purchase I have ever made, highly recommend!
Very disappointing quality for the price.
Works okay, nothing special about it.
Fantastic customer support, will buy again!
Would not buy again, total waste of money.
Decent product, does exactly what it says.
Exceeded my expectations in every single way!`

export default function Bulk() {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const fileRef = useRef()

  const handleFile = async (file) => {
    setLoading(true)
    setError('')
    try {
      const res = await analyzeBulk(file)
      setResults(res.data.results)
    } catch {
      setError('Could not connect to backend. Make sure the server is running.')
    } finally {
      setLoading(false)
    }
  }

  const loadSample = () => {
    const blob = new Blob([SAMPLE_CSV], { type: 'text/csv' })
    const file = new File([blob], 'sample.csv', { type: 'text/csv' })
    handleFile(file)
  }

  const pos = results.filter(r => r.label === 'Positive').length
  const neg = results.filter(r => r.label === 'Negative').length
  const neu = results.filter(r => r.label === 'Neutral').length

  return (
    <div>
      <div className="page-title">Bulk CSV analysis</div>
      <div className="card">
        <div className="card-title">Upload a CSV with a "text" column</div>
        <div className="upload-zone" onClick={() => fileRef.current.click()}>
          <i className="ti ti-file-upload" />
          Click to upload your CSV file
          <span style={{ fontSize: 12, display: 'block', marginTop: 4 }}>
            File must have a column named "text"
          </span>
        </div>
        <input ref={fileRef} type="file" accept=".csv" style={{ display: 'none' }}
          onChange={e => e.target.files[0] && handleFile(e.target.files[0])} />
        {error && <p style={{ color: 'var(--neg)', fontSize: 13, marginTop: 8 }}>{error}</p>}
        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <button className="btn" onClick={loadSample} disabled={loading}>
            <i className="ti ti-table" /> {loading ? 'Analyzing...' : 'Load sample data'}
          </button>
        </div>
      </div>

      {results.length > 0 && (
        <>
          <div className="metrics" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
            <div className="metric-card"><div className="metric-label">Total rows</div><div className="metric-value">{results.length}</div></div>
            <div className="metric-card"><div className="metric-label">Positive</div><div className="metric-value pos">{pos}</div></div>
            <div className="metric-card"><div className="metric-label">Negative</div><div className="metric-value neg">{neg}</div></div>
            <div className="metric-card"><div className="metric-label">Neutral</div><div className="metric-value neu">{neu}</div></div>
          </div>
          <div className="card">
            <div className="card-title">{results.length} rows analyzed</div>
            <div style={{ overflowX: 'auto' }}>
              <table>
                <thead>
                  <tr><th>#</th><th>Text</th><th>Sentiment</th><th>Polarity</th><th>Subjectivity</th></tr>
                </thead>
                <tbody>
                  {results.map((r, i) => (
                    <tr key={i}>
                      <td style={{ color: 'var(--text3)' }}>{i + 1}</td>
                      <td className="text-cell">{r.text}</td>
                      <td><span className={`badge ${r.label.toLowerCase()}`}>{r.label}</span></td>
                      <td style={{ fontWeight: 500 }}>{r.polarity}</td>
                      <td style={{ color: 'var(--text2)' }}>{r.subjectivity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
