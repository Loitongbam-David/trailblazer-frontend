import { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import { fetchSchedule } from '../lib/api'

export default function SchedulePage({ user }) {
  const [schedule, setSchedule] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user) return
    fetchSchedule(user.id)
      .then(setSchedule)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [user])

  return (
    <Layout title="Schedule" subtitle="Optimized weekly study plan" user={user}>

      {loading && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '300px' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', border: '2px solid #6366f1', borderTopColor: 'transparent', animation: 'spin 0.8s linear infinite' }} />
        </div>
      )}

      {error && (
        <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(239,68,68,0.08)', color: '#f87171', border: '1px solid rgba(239,68,68,0.2)', fontSize: '13px' }}>
          {error}
        </div>
      )}

      {schedule && (
        <div style={{ maxWidth: '720px' }}>

          {/* Budget card */}
          <div className="card card-glow" style={{ padding: '28px', marginBottom: '20px', animation: 'fadeUp 0.4s ease both' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '20px' }}>
              <div>
                <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '18px', color: 'var(--text-primary)', marginBottom: '4px' }}>
                  Weekly Budget
                </h2>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                  Optimized for your goals and availability
                </p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '32px', fontWeight: 800, fontFamily: 'Syne, sans-serif', color: '#818cf8', lineHeight: 1 }}>
                  {schedule.utilization_pct}%
                </p>
                <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>utilized</p>
              </div>
            </div>

            {/* Progress bar */}
            <div style={{ height: '6px', borderRadius: '3px', background: 'rgba(255,255,255,0.06)', marginBottom: '12px', overflow: 'hidden' }}>
              <div style={{
                height: '100%', borderRadius: '3px',
                width: `${schedule.utilization_pct}%`,
                background: 'linear-gradient(90deg, #4f46e5, #06b6d4)',
                boxShadow: '0 0 12px rgba(99,102,241,0.5)',
                transition: 'width 1s ease',
              }} />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
                {schedule.total_hours}h planned
              </span>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
                {schedule.weekly_budget_hours}h budget
              </span>
            </div>

            {/* Stats row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginTop: '20px' }}>
              {[
                { label: 'Topics', value: schedule.selected_topics?.length || 0 },
                { label: 'Total Hours', value: `${schedule.total_hours}h` },
                { label: 'Priority Score', value: schedule.total_priority },
              ].map(s => (
                <div key={s.label} style={{
                  padding: '14px', borderRadius: '12px', textAlign: 'center',
                  background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.15)',
                }}>
                  <p style={{ fontSize: '22px', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'Syne, sans-serif' }}>{s.value}</p>
                  <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Topic list */}
          <div style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '16px', color: 'var(--text-primary)' }}>
              This Week's Topics
            </h2>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
              {schedule.selected_topics?.length} topics selected
            </span>
          </div>

          {schedule.selected_topics?.length === 0 ? (
            <div className="card" style={{ padding: '32px', textAlign: 'center' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
                No topics scheduled yet. Complete the roadmap assessment first.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {schedule.selected_topics?.map((topic, i) => (
                <div key={topic.id} className="card"
                  style={{ padding: '18px 20px', display: 'flex', alignItems: 'center', gap: '16px', animation: `fadeUp 0.4s ease ${i * 0.06}s both` }}>

                  {/* Index */}
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '10px', flexShrink: 0,
                    background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '12px', fontWeight: 700, color: '#818cf8',
                    fontFamily: 'JetBrains Mono, monospace',
                  }}>{String(i + 1).padStart(2, '0')}</div>

                  {/* Info */}
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'Syne, sans-serif', marginBottom: '4px' }}>
                      {topic.title}
                    </p>
                    <div style={{ display: 'flex', gap: '12px' }}>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
                        {topic.estimated_hours}h
                      </span>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
                        Priority {topic.priority}/10
                      </span>
                    </div>
                  </div>

                  {/* Difficulty badge */}
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <span className="tag" style={{
                      background: 'rgba(6,182,212,0.08)', color: '#06b6d4',
                      border: '1px solid rgba(6,182,212,0.2)',
                    }}>D{topic.difficulty}</span>
                    <span className="tag" style={{
                      background: 'rgba(99,102,241,0.08)', color: '#818cf8',
                      border: '1px solid rgba(99,102,241,0.2)',
                    }}>P{topic.priority}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </Layout>
  )
}