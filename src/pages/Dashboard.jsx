import { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import { fetchRoadmap, fetchSchedule } from '../lib/api'

function StatCard({ label, value, sub, color, icon, delay }) {
  return (
    <div className="card card-glow" style={{
      padding: '24px', animation: `fadeUp 0.5s ease ${delay}s both`,
      borderTop: `1px solid ${color}30`,
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
        <p style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{label}</p>
        <div style={{
          width: '32px', height: '32px', borderRadius: '10px',
          background: `${color}15`, border: `1px solid ${color}30`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '15px',
        }}>{icon}</div>
      </div>
      <p style={{ fontSize: '36px', fontWeight: 800, fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)', letterSpacing: '-0.03em', lineHeight: 1 }}>{value}</p>
      <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '8px' }}>{sub}</p>
    </div>
  )
}

export default function Dashboard({ user }) {
  const [roadmap, setRoadmap] = useState(null)
  const [schedule, setSchedule] = useState(null)

  useEffect(() => {
    if (!user) return
    fetchRoadmap(user.id).then(setRoadmap).catch(() => {})
    fetchSchedule(user.id).then(setSchedule).catch(() => {})
  }, [user])

  const completed = roadmap?.completed || 0
  const total = roadmap?.total_topics || 0
  const progress = roadmap?.progress_pct || 0

  return (
    <Layout title="Dashboard" subtitle={`Welcome back, ${user?.user_metadata?.display_name || 'Learner'}`} user={user}>
      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '28px' }}>
        <StatCard label="Overall Progress" value={`${progress}%`} sub={`${completed} of ${total} topics`} color="#6366f1" icon="◈" delay={0} />
        <StatCard label="Weekly Goal" value={`${schedule?.total_hours || 0}h`} sub={`${schedule?.weekly_budget_hours || 0}h budget · ${schedule?.utilization_pct || 0}% used`} color="#06b6d4" icon="◷" delay={0.08} />
        <StatCard label="Topics Scheduled" value={schedule?.selected_topics?.length || 0} sub={`Priority score: ${schedule?.total_priority || 0}`} color="#10b981" icon="✦" delay={0.16} />
      </div>

      {/* Progress bar */}
      <div className="card" style={{ padding: '24px', marginBottom: '20px', animation: 'fadeUp 0.5s ease 0.24s both' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
          <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>Learning Progress</span>
          <span style={{ fontSize: '14px', color: '#818cf8', fontFamily: 'JetBrains Mono, monospace' }}>{progress}%</span>
        </div>
        <div style={{ height: '6px', borderRadius: '3px', background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
          <div style={{
            height: '100%', borderRadius: '3px', transition: 'width 1s ease',
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #4f46e5, #06b6d4)',
            boxShadow: '0 0 12px rgba(99,102,241,0.5)',
          }} />
        </div>
      </div>

      {/* This week */}
      {schedule?.selected_topics?.length > 0 && (
        <div className="card" style={{ padding: '24px', animation: 'fadeUp 0.5s ease 0.32s both' }}>
          <h2 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '16px', fontFamily: 'Syne, sans-serif' }}>
            This Week's Plan
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {schedule.selected_topics.slice(0, 4).map((topic, i) => (
              <div key={topic.id} style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                padding: '12px 14px', borderRadius: '12px',
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.05)',
              }}>
                <div style={{
                  width: '28px', height: '28px', borderRadius: '8px', flexShrink: 0,
                  background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.25)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '11px', fontWeight: 700, color: '#818cf8',
                  fontFamily: 'JetBrains Mono, monospace',
                }}>{String(i + 1).padStart(2, '0')}</div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>{topic.title}</p>
                  <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>{topic.estimated_hours}h · Priority {topic.priority}</p>
                </div>
                <div style={{
                  fontSize: '11px', fontFamily: 'JetBrains Mono, monospace',
                  color: '#06b6d4', background: 'rgba(6,182,212,0.08)',
                  padding: '3px 8px', borderRadius: '6px', border: '1px solid rgba(6,182,212,0.2)',
                }}>D{topic.difficulty}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Layout>
  )
}