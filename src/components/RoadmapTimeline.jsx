import { useEffect, useState } from 'react'
import { fetchRoadmap } from '../lib/api'

const STATUS = {
  completed:   { color: '#10b981', glow: 'rgba(16,185,129,0.3)',  label: 'Done',        symbol: '✓' },
  in_progress: { color: '#6366f1', glow: 'rgba(99,102,241,0.4)',  label: 'Active',      symbol: '◎' },
  unlocked:    { color: '#f59e0b', glow: 'rgba(245,158,11,0.3)',  label: 'Unlocked',    symbol: '○' },
  locked:      { color: '#2d2d4e', glow: 'transparent',           label: 'Locked',      symbol: '⊘' },
}

function Node({ topic, index, isLast, onSelect, isSelected }) {
  const s = STATUS[topic.status] || STATUS.locked
  const locked = topic.status === 'locked'
  const [hovered, setHovered] = useState(false)

  return (
    <div style={{ display: 'flex', gap: '16px', animationDelay: `${index * 0.05}s` }}
      className="animate-fade-up">
      {/* Spine */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '40px', flexShrink: 0 }}>
        <div style={{
          width: '36px', height: '36px', borderRadius: '50%',
          background: locked ? 'rgba(45,45,78,0.5)' : `${s.color}18`,
          border: `2px solid ${isSelected ? s.color : locked ? '#2d2d4e' : `${s.color}50`}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: locked ? '#2d2d4e' : s.color,
          fontSize: topic.status === 'completed' ? '13px' : '11px',
          fontWeight: 700, flexShrink: 0,
          boxShadow: isSelected ? `0 0 16px ${s.glow}` : 'none',
          transition: 'all 0.3s',
          animation: topic.status === 'in_progress' ? 'pulseGlow 2s infinite' : 'none',
        }}>{s.symbol}</div>
        {!isLast && (
          <div style={{
            width: '1px', flex: 1, minHeight: '24px', margin: '4px 0',
            background: locked
              ? 'rgba(45,45,78,0.4)'
              : `linear-gradient(to bottom, ${s.color}40, transparent)`,
          }} />
        )}
      </div>

      {/* Card */}
      <div style={{
        flex: 1, marginBottom: '12px', padding: '16px 20px', borderRadius: '16px',
        background: isSelected
          ? `${s.color}0a`
          : hovered && !locked ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.02)',
        border: `1px solid ${isSelected ? `${s.color}40` : hovered && !locked ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.04)'}`,
        cursor: locked ? 'not-allowed' : 'pointer',
        opacity: locked ? 0.4 : 1,
        transform: isSelected ? 'translateX(4px)' : 'none',
        transition: 'all 0.25s',
        boxShadow: isSelected ? `0 4px 24px ${s.color}15` : 'none',
      }}
        onClick={() => !locked && onSelect(topic)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="tag" style={{
              background: `${s.color}12`, color: s.color,
              border: `1px solid ${s.color}30`,
            }}>{s.label}</span>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
              {topic.estimated_hours}h · D{topic.difficulty}
            </span>
          </div>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
            #{String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <h3 style={{ fontSize: '15px', fontWeight: 700, color: locked ? '#2d2d4e' : 'var(--text-primary)', marginBottom: '4px', fontFamily: 'Syne, sans-serif' }}>
          {topic.title}
        </h3>
        {topic.description && (
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.6,
            overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
            {topic.description}
          </p>
        )}

        {topic.status === 'in_progress' && (
          <div style={{ marginTop: '12px', height: '2px', borderRadius: '1px', background: 'rgba(255,255,255,0.06)' }}>
            <div style={{
              height: '100%', borderRadius: '1px',
              width: `${topic.mastery_score || 0}%`,
              background: `linear-gradient(90deg, ${s.color}, ${s.color}aa)`,
              boxShadow: `0 0 8px ${s.glow}`,
              transition: 'width 0.8s ease',
            }} />
          </div>
        )}
      </div>
    </div>
  )
}

export default function RoadmapTimeline({ user, onTopicSelect, selectedTopic }) {
  const [roadmap, setRoadmap] = useState([])
  const [stats, setStats] = useState({ total: 0, completed: 0, progress_pct: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user) return
    fetchRoadmap(user.id)
      .then(data => {
        setRoadmap(data.roadmap || [])
        setStats({ total: data.total_topics, completed: data.completed, progress_pct: data.progress_pct })
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [user])

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '240px' }}>
      <div style={{ width: '32px', height: '32px', borderRadius: '50%', border: '2px solid #6366f1', borderTopColor: 'transparent', animation: 'spin 0.8s linear infinite' }} />
    </div>
  )

  if (error) return (
    <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(239,68,68,0.08)', color: '#f87171', border: '1px solid rgba(239,68,68,0.2)', fontSize: '13px' }}>{error}</div>
  )

  if (roadmap.length === 0) return (
    <div style={{ textAlign: 'center', padding: '60px 20px' }}>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '8px' }}>No topics found</p>
      <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Add topics in Supabase to get started.</p>
    </div>
  )

  return (
    <div>
      {/* Progress header */}
      <div style={{ marginBottom: '28px', padding: '20px', borderRadius: '16px', background: 'rgba(99,102,241,0.05)', border: '1px solid rgba(99,102,241,0.15)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
          <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Path Progress</span>
          <span style={{ fontSize: '13px', color: '#818cf8', fontFamily: 'JetBrains Mono, monospace', fontWeight: 600 }}>{stats.progress_pct}%</span>
        </div>
        <div style={{ height: '4px', borderRadius: '2px', background: 'rgba(255,255,255,0.06)' }}>
          <div style={{
            height: '100%', borderRadius: '2px', transition: 'width 1s ease',
            width: `${stats.progress_pct}%`,
            background: 'linear-gradient(90deg, #4f46e5, #06b6d4)',
            boxShadow: '0 0 10px rgba(99,102,241,0.5)',
          }} />
        </div>
        <div style={{ display: 'flex', gap: '16px', marginTop: '14px' }}>
          {Object.entries(STATUS).map(([k, v]) => (
            <div key={k} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: v.color, boxShadow: k !== 'locked' ? `0 0 6px ${v.color}` : 'none' }} />
              <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{v.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Nodes */}
      {roadmap.map((topic, i) => (
        <Node key={topic.id} topic={topic} index={i} isLast={i === roadmap.length - 1}
          onSelect={onTopicSelect} isSelected={selectedTopic?.id === topic.id} />
      ))}
    </div>
  )
}