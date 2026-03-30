import { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { synthesizeContent } from '../lib/api'

export default function StudyGuide({ topic }) {
  const [markdown, setMarkdown] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!topic) return
    setLoading(true)
    setError('')
    setMarkdown('')
    synthesizeContent(topic.id)
      .then(data => setMarkdown(data.markdown))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [topic?.id])

  if (loading) return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '300px', gap: '16px' }}>
      <div style={{ width: '36px', height: '36px', borderRadius: '50%', border: '2px solid #6366f1', borderTopColor: 'transparent', animation: 'spin 0.8s linear infinite' }} />
      <div style={{ textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', fontWeight: 600 }}>Generating study guide...</p>
        <p style={{ color: 'var(--text-muted)', fontSize: '12px', marginTop: '4px' }}>Llama is crafting your personalized content</p>
      </div>
    </div>
  )

  if (error) return (
    <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(239,68,68,0.08)', color: '#f87171', border: '1px solid rgba(239,68,68,0.2)', fontSize: '13px' }}>
      Error: {error}
    </div>
  )

  if (!markdown) return null

  return (
    <div style={{ animation: 'fadeIn 0.5s ease both' }}>
      <style>{`
        .study h1 { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1.7rem; color: #f0f0ff; letter-spacing: -0.02em; margin-bottom: 0.5rem; }
        .study h2 { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 1.15rem; color: #a5b4fc; margin-top: 2rem; margin-bottom: 0.75rem; padding-bottom: 0.5rem; border-bottom: 1px solid rgba(165,180,252,0.15); }
        .study h3 { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 1rem; color: #c7d2fe; margin-top: 1.5rem; margin-bottom: 0.5rem; }
        .study p { color: #a0a0c0; line-height: 1.85; margin-bottom: 1rem; font-size: 14px; }
        .study ul, .study ol { color: #a0a0c0; padding-left: 1.5rem; margin-bottom: 1rem; }
        .study li { margin-bottom: 0.5rem; line-height: 1.75; font-size: 14px; }
        .study strong { color: #e0e0ff; font-weight: 600; }
        .study code { font-family: 'JetBrains Mono', monospace; background: rgba(99,102,241,0.15); color: #a5b4fc; padding: 2px 7px; border-radius: 5px; font-size: 0.82em; border: 1px solid rgba(99,102,241,0.2); }
        .study pre { background: rgba(0,0,0,0.5); border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 20px; overflow-x: auto; margin: 1.25rem 0; }
        .study pre code { background: none; color: #e2e8f0; padding: 0; font-size: 13px; border: none; }
        .study blockquote { border-left: 3px solid #6366f1; padding: 12px 16px; color: #8b8bae; font-style: italic; margin: 1.25rem 0; background: rgba(99,102,241,0.05); border-radius: 0 10px 10px 0; }
        .study table { width: 100%; border-collapse: collapse; margin: 1rem 0; font-size: 13px; }
        .study th { background: rgba(99,102,241,0.12); color: #a5b4fc; padding: 10px 14px; text-align: left; border: 1px solid rgba(99,102,241,0.2); font-weight: 600; }
        .study td { padding: 10px 14px; border: 1px solid rgba(255,255,255,0.06); color: #a0a0c0; }
        .study tr:nth-child(even) td { background: rgba(255,255,255,0.02); }
        .study a { color: #818cf8; text-decoration: none; border-bottom: 1px solid rgba(129,140,248,0.3); }
        .study hr { border: none; border-top: 1px solid rgba(255,255,255,0.07); margin: 2rem 0; }
      `}</style>
      <div className="study">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
      </div>
    </div>
  )
}