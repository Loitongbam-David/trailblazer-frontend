import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import StudyGuide from '../components/StudyGuide'
import TutorChat from '../components/TutorChat'
import { fetchRoadmap } from '../lib/api'

export default function LearnPage({ user }) {
  const [selectedTopic, setSelectedTopic] = useState(null)
  const [availableTopics, setAvailableTopics] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    if (!user) return
    fetchRoadmap(user.id)
      .then(data => {
        const active = (data.roadmap || []).filter(t => t.status !== 'locked')
        setAvailableTopics(active)
        if (active.length > 0 && !selectedTopic) setSelectedTopic(active[0])
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [user])

  return (
    <Layout
      title="Learn"
      subtitle={selectedTopic ? `Studying: ${selectedTopic.title}` : 'Select a topic to begin'}
      user={user}>

      <div style={{ display: 'flex', gap: '20px', height: 'calc(100vh - 160px)' }}>

        {/* Topic picker sidebar */}
        <div style={{
          width: '220px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '6px',
          overflowY: 'auto',
        }}>
          <p style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px', paddingLeft: '4px' }}>
            Available Topics
          </p>

          {loading && (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '40px 0' }}>
              <div style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2px solid #6366f1', borderTopColor: 'transparent', animation: 'spin 0.8s linear infinite' }} />
            </div>
          )}

          {!loading && availableTopics.length === 0 && (
            <div style={{ textAlign: 'center', padding: '24px 12px' }}>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                No unlocked topics yet.
              </p>
              <button
                onClick={() => navigate('/roadmap')}
                style={{
                  marginTop: '12px', fontSize: '12px', color: '#818cf8',
                  background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline',
                }}>
                View Roadmap →
              </button>
            </div>
          )}

          {availableTopics.map(topic => {
            const isSelected = selectedTopic?.id === topic.id
            const statusColors = {
              completed: '#10b981', in_progress: '#6366f1', unlocked: '#f59e0b'
            }
            const color = statusColors[topic.status] || '#6366f1'

            return (
              <button key={topic.id} onClick={() => setSelectedTopic(topic)}
                style={{
                  padding: '12px 14px', borderRadius: '14px', textAlign: 'left',
                  background: isSelected ? `${color}12` : 'rgba(255,255,255,0.02)',
                  border: `1px solid ${isSelected ? `${color}40` : 'rgba(255,255,255,0.05)'}`,
                  cursor: 'pointer', transition: 'all 0.2s', width: '100%',
                  boxShadow: isSelected ? `0 4px 16px ${color}15` : 'none',
                }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: color, flexShrink: 0, boxShadow: `0 0 6px ${color}` }} />
                  <span style={{ fontSize: '12px', fontWeight: 700, color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)', fontFamily: 'Syne, sans-serif', lineHeight: 1.3 }}>
                    {topic.title}
                  </span>
                </div>
                <p style={{ fontSize: '10px', color: 'var(--text-muted)', paddingLeft: '14px', fontFamily: 'JetBrains Mono, monospace' }}>
                  {topic.estimated_hours}h · D{topic.difficulty}
                </p>
              </button>
            )
          })}
        </div>

        {/* Study guide */}
        <div className="card" style={{
          flex: 1, padding: '28px', overflowY: 'auto',
        }}>
          {!selectedTopic ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center' }}>
              <div style={{
                width: '64px', height: '64px', borderRadius: '20px', marginBottom: '16px',
                background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px',
              }}>◎</div>
              <p style={{ color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '8px' }}>No topic selected</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Choose a topic from the left panel to load your AI-generated study guide.</p>
            </div>
          ) : (
            <StudyGuide topic={selectedTopic} />
          )}
        </div>

        {/* AI Tutor */}
        <div className="card" style={{
          width: '320px', flexShrink: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden',
        }}>
          <TutorChat user={user} topic={selectedTopic} />
        </div>
      </div>
    </Layout>
  )
}