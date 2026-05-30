import { useState } from 'react'
import { analyzeText } from '../api'

const SAMPLE_POSTS = {
  iphone: [
    { user: '@techguy99', init: 'TG', color: '#E6F1FB', text: 'Just switched to iPhone and wow the camera quality is incredible! Best smartphone I have ever owned.' },
    { user: '@dailyreviews', init: 'DR', color: '#FAECE7', text: 'The battery life on the new iPhone is honestly terrible compared to last year. Very disappointed.' },
    { user: '@mobilenews', init: 'MN', color: '#F1EFE8', text: 'Apple released new software updates for iPhone devices this week.' },
    { user: '@sarahj', init: 'SJ', color: '#EAF3DE', text: 'Absolutely love my new iPhone, the display is gorgeous and everything is so smooth!' },
  ],
  tesla: [
    { user: '@evdriver', init: 'ED', color: '#EAF3DE', text: 'Tesla Autopilot just drove me 400 miles without issues. Mind blowing technology, truly the future.' },
    { user: '@carcritic', init: 'CC', color: '#FAECE7', text: 'Delivery took 3 months and the paint quality is awful for this price. Very disappointing experience.' },
    { user: '@teslafan', init: 'TF', color: '#E6F1FB', text: 'Just ordered the Model Y. So excited to finally make the switch to electric!' },
    { user: '@newsbot', init: 'NB', color: '#F1EFE8', text: 'Tesla reported record quarterly deliveries in their latest earnings report.' },
  ],
  chatgpt: [
    { user: '@airesearcher', init: 'AR', color: '#EAF3DE', text: 'ChatGPT helped me debug a tricky issue in 2 minutes that I had been stuck on for hours. Amazing tool!' },
    { user: '@skeptic99', init: 'SK', color: '#FAECE7', text: 'ChatGPT keeps making up facts with full confidence. Unreliable for serious research work.' },
    { user: '@techwriter', init: 'TW', color: '#E6F1FB', text: 'Using ChatGPT for writing assistance has transformed my workflow completely.' },
    { user: '@newsai', init: 'NA', color: '#F1EFE8', text: 'OpenAI updated ChatGPT with new features this month.' },
  ],
}

export default function Social() {
  const [topic, setTopic] = useState('')
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(false)

  const handleAnalyze = async () => {
    const key = topic.trim().toLowerCase()
    setLoading(true)
    const source = SAMPLE_POSTS[key] || SAMPLE_POSTS.iphone.map(p => ({
      ...p, text: p.text.replace(/iphone|apple/gi, topic || 'this product')
    }))
    const analyzed = await Promise.all(
      source.map(async p => {
        try {
          const res = await analyzeText(p.text)
          return { ...p, result: res.data }
        } catch {
          return { ...p, result: null }
        }
      })
    )
    setPosts(analyzed)
    setLoading(false)
  }

  const topics = ['iphone', 'tesla', 'chatgpt']

  return (
    <div>
      <div className="page-title">Social feed analysis</div>
      <div className="card">
        <div className="card-title">Enter a topic to analyze sample social posts</div>
        <div style={{ display: 'flex', gap: 8 }}>
          <input type="text" value={topic} onChange={e => setTopic(e.target.value)}
            placeholder="e.g. iPhone, Tesla, ChatGPT..."
            onKeyDown={e => e.key === 'Enter' && handleAnalyze()}
            style={{ flex: 1 }} />
          <button className="btn primary" onClick={handleAnalyze} disabled={loading}>
            <i className="ti ti-search" /> {loading ? 'Analyzing...' : 'Analyze'}
          </button>
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
          {topics.map(t => (
            <button key={t} className="btn" style={{ fontSize: 12, padding: '5px 12px' }}
              onClick={() => { setTopic(t); }}>
              #{t}
            </button>
          ))}
        </div>
      </div>

      {posts.length > 0 && (
        <div className="card">
          <div className="card-title">Sample posts about "{topic || 'iPhone'}"</div>
          {posts.map((p, i) => (
            <div key={i} className="tweet-card">
              <div className="tweet-avatar" style={{ background: p.color }}>{p.init}</div>
              <div style={{ flex: 1 }}>
                <div className="tweet-user">{p.user}</div>
                <div className="tweet-text">{p.text}</div>
                {p.result && (
                  <div className="tweet-footer">
                    <span className={`badge ${p.result.label.toLowerCase()}`}>{p.result.label}</span>
                    <span style={{ fontSize: 12, color: 'var(--text3)' }}>polarity: {p.result.polarity}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {posts.length === 0 && (
        <div className="empty-state">
          <i className="ti ti-brand-twitter" />
          Enter a topic above and click Analyze to see social sentiment
        </div>
      )}
    </div>
  )
}
