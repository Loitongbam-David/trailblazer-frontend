import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import RoadmapTimeline from '../components/RoadmapTimeline'
import { markTopicComplete, markTopicInProgress } from '../lib/api'

export default function RoadmapPage({ user }) {
  const [selected, setSelected] = useState(null)
  const [updating, setUpdating] = useState(false)
  const [roadmapKey, setRoadmapKey] = useState(0)
  const navigate = useNavigate()

  const statusColor = {
    completed: '#10b981', in_progress: '#6366f1',
    unlocked: '#f59e0b', locked: '#2d2d4e'
  }

  const handleMarkComplete = async () => {
    if (!selected || updating) return
    setUpdating(true)
    try {
      await markTopicComplete(user.id, selected.id, 100)
      setSelected(prev => ({ ...prev, status: 'completed' }))
      setRoadmapKey(k => k + 1)
    } catch (err) {
      console.error(err)
    } finally {
      setUpdating(false)
    }
  }

  const handleMarkInProgress = async () => {
    if (!selected || updating) return
    setUpdating(true)
    try {
      await markTopicInProgress(user.id, selected.id)
      setSelected(prev => ({ ...prev, status: 'in_progress' }))
      setRoadmapKey(k => k + 1)
    } catch (err) {
      console.error(err)
    } finally {
      setUpdating(false)
    }
  }

  return (
    <Layout title="Roadmap" subtitle="Your AI-generated learning path" user={user}>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>

        <div className="card" style={{ flex: 1, padding: '24px', maxHeight: 'calc(100vh - 160px)', overflowY: 'auto' }}>
          <RoadmapTimeline
            key={roadmapKey}
            user={user}
            onTopicSelect={setSelected}
            selectedTopic={selected}
          />
        </div>

        <div style={{ width: '280px', flexShrink: 0, position: 'sticky', top: '20px' }}>
          {selected ? (
            <div className="card card-glow" style={{ padding: '24px', animation: 'fadeUp 0.3s ease both' }}>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <div style={{
                  width: '8px', height: '8px', borderRadius: '50%',
                  background: statusColor[selected.status] || '#2d2d4e',
                  boxShadow: '0 0 8px ' + (statusColor[selected.status] || 'transparent'),
                }} />
                <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  {selected.status?.replace('_', ' ')}
                </span>
              </div>

              <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '18px', color: 'var(--text-primary)', marginBottom: '10px', lineHeight: 1.2 }}>
                {selected.title}
              </h2>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '20px' }}>
                {selected.description || 'No description available.'}
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px' }}>
                {[
                  { label: 'Hours',      value: selected.estimated_hours + 'h' },
                  { label: 'Difficulty', value: selected.difficulty + '/5' },
                  { label: 'Priority',   value: selected.priority + '/10' },
                  { label: 'Mastery',    value: (selected.mastery_score || 0) + '%' },
                ].map(item => (
                  <div key={item.label} style={{
                    padding: '12px', borderRadius: '12px', textAlign: 'center',
                    background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
                  }}>
                    <p style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'Syne, sans-serif' }}>{item.value}</p>
                    <p style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '2px' }}>{item.label}</p>
                  </div>
                ))}
              </div>

              {selected.status === 'completed' && (
                <div style={{
                  padding: '12px', borderRadius: '12px', textAlign: 'center',
                  background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)',
                }}>
                  <p style={{ fontSize: '13px', color: '#10b981', fontWeight: 600 }}>Completed</p>
                  <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>Next topics unlocked</p>
                </div>
              )}

              {selected.status === 'locked' && (
                <div style={{
                  padding: '12px', borderRadius: '12px', textAlign: 'center',
                  background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
                }}>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Complete prerequisites first</p>
                </div>
              )}

              {(selected.status === 'unlocked' || selected.status === 'in_progress') && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <button className="btn-primary"
                    style={{ width: '100%', padding: '12px', fontSize: '13px' }}
                    onClick={() => navigate('/learn')}>
                    Start Learning
                  </button>

                  {selected.status === 'unlocked' && (
                    <button onClick={handleMarkInProgress} disabled={updating}
                      style={{
                        width: '100%', padding: '11px', fontSize: '13px', borderRadius: '12px',
                        background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.25)',
                        color: '#818cf8', cursor: updating ? 'not-allowed' : 'pointer',
                        fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600, transition: 'all 0.2s',
                      }}>
                      {updating ? 'Updating...' : 'Mark In Progress'}
                    </button>
                  )}

                  <button onClick={handleMarkComplete} disabled={updating}
                    style={{
                      width: '100%', padding: '11px', fontSize: '13px', borderRadius: '12px',
                      background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.25)',
                      color: '#10b981', cursor: updating ? 'not-allowed' : 'pointer',
                      fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600, transition: 'all 0.2s',
                    }}>
                    {updating ? 'Updating...' : 'Mark as Complete'}
                  </button>
                </div>
              )}

            </div>
          ) : (
            <div className="card" style={{ padding: '24px', textAlign: 'center' }}>
              <div style={{
                width: '48px', height: '48px', borderRadius: '16px', margin: '0 auto 12px',
                background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px',
              }}>+</div>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                Click any unlocked topic to view details and track progress
              </p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  )
}
