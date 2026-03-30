import { useState } from 'react'
import { supabase } from '../lib/supabase'

const CAREER_PATHS = [
  { id: 'frontend',      label: 'Frontend Developer',    icon: '◱', desc: 'React, CSS, UI/UX, TypeScript' },
  { id: 'backend',       label: 'Backend Developer',     icon: '◈', desc: 'Node.js, APIs, Databases, Auth' },
  { id: 'fullstack',     label: 'Full Stack Developer',  icon: '◉', desc: 'Frontend + Backend + DevOps basics' },
  { id: 'data',          label: 'Data Scientist',        icon: '◎', desc: 'Python, ML, Statistics, Pandas' },
  { id: 'mobile',        label: 'Mobile Developer',      icon: '▣', desc: 'React Native, iOS, Android' },
  { id: 'devops',        label: 'DevOps Engineer',       icon: '⊞', desc: 'CI/CD, Docker, Kubernetes, Cloud' },
  { id: 'ai',            label: 'AI/ML Engineer',        icon: '✦', desc: 'Deep Learning, LLMs, PyTorch' },
  { id: 'cybersecurity', label: 'Cybersecurity Analyst', icon: '⊛', desc: 'Networking, Ethical Hacking, Security' },
  { id: 'blockchain',    label: 'Blockchain Developer',  icon: '◬', desc: 'Solidity, Web3, DeFi, NFTs' },
  { id: 'cloud',         label: 'Cloud Architect',       icon: '⬡', desc: 'AWS, Terraform, Serverless, IaC' },
]

const EXPERIENCE_LEVELS = [
  { id: 'beginner',     label: 'Beginner',     desc: 'Just starting out' },
  { id: 'intermediate', label: 'Intermediate', desc: '1-2 years experience' },
  { id: 'advanced',     label: 'Advanced',     desc: '3+ years experience' },
]

const WEEKLY_HOURS = [5, 10, 15, 20, 30]

export default function OnboardingPage({ user, onComplete }) {
  const [step, setStep]           = useState(1)
  const [career, setCareer]       = useState('')
  const [experience, setExperience] = useState('')
  const [hours, setHours]         = useState(10)
  const [customGoal, setCustomGoal] = useState('')
  const [loading, setLoading]     = useState(false)
  const [error, setError]         = useState('')

  const handleFinish = async () => {
    setLoading(true)
    setError('')
    try {
      const goalLabel = career === 'custom'
        ? customGoal
        : CAREER_PATHS.find(c => c.id === career)?.label || career

      await supabase.from('profiles').upsert({
        id: user.id,
        career_goal: goalLabel,
        weekly_hours: hours,
        onboarded: false,
        flow_step: 'assessment',
        display_name: user.user_metadata?.display_name,
      })

      onComplete(goalLabel)
    } catch (err) {
      console.error(err)
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    width: '100%', padding: '12px 16px', borderRadius: '12px',
    background: 'rgba(255,255,255,0.04)', color: 'var(--text-primary)',
    border: '1px solid rgba(255,255,255,0.08)', outline: 'none',
    fontFamily: 'Space Grotesk, sans-serif', fontSize: '14px',
  }

  const Progress = () => (
    <div style={{ marginBottom: '32px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
        {['Career Goal', 'Experience', 'Schedule'].map((label, i) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '24px', height: '24px', borderRadius: '50%',
              background: step > i + 1 ? '#10b981' : step === i + 1 ? '#6366f1' : 'rgba(255,255,255,0.06)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '11px', fontWeight: 700, color: 'white',
              boxShadow: step === i + 1 ? '0 0 12px rgba(99,102,241,0.5)' : 'none',
              transition: 'all 0.3s',
            }}>
              {step > i + 1 ? '✓' : i + 1}
            </div>
            <span style={{ fontSize: '12px', color: step >= i + 1 ? 'var(--text-secondary)' : 'var(--text-muted)', fontWeight: step === i + 1 ? 600 : 400 }}>
              {label}
            </span>
          </div>
        ))}
      </div>
      <div style={{ height: '2px', background: 'rgba(255,255,255,0.06)', borderRadius: '1px' }}>
        <div style={{
          height: '100%', borderRadius: '1px', transition: 'width 0.5s ease',
          width: step === 1 ? '0%' : step === 2 ? '50%' : '100%',
          background: 'linear-gradient(90deg, #4f46e5, #06b6d4)',
          boxShadow: '0 0 10px rgba(99,102,241,0.5)',
        }} />
      </div>
    </div>
  )

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', background: 'var(--bg-base)', padding: '24px',
    }}>
      <div style={{ position: 'fixed', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)', top: '-100px', right: '-100px', pointerEvents: 'none' }} />
      <div style={{ position: 'fixed', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)', bottom: '-50px', left: '-50px', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: '680px', animation: 'fadeUp 0.5s ease both' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            width: '48px', height: '48px', borderRadius: '16px', margin: '0 auto 14px',
            background: 'linear-gradient(135deg, #4f46e5, #06b6d4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 30px rgba(99,102,241,0.4)',
          }}>
            <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: 'white', fontSize: '20px' }}>T</span>
          </div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '26px', color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '6px' }}>
            {step === 1 ? "What's your career goal?" : step === 2 ? "What's your experience level?" : 'How much time per week?'}
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
            {step === 1 ? "We'll build a personalized roadmap just for you" : step === 2 ? 'This helps us calibrate the difficulty' : "We'll optimize your weekly study schedule"}
          </p>
        </div>

        <div style={{
          background: 'rgba(255,255,255,0.03)', borderRadius: '28px',
          border: '1px solid rgba(255,255,255,0.08)', padding: '36px',
          boxShadow: '0 0 60px rgba(0,0,0,0.4)',
        }}>
          <Progress />

          {step === 1 && (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '12px' }}>
                {CAREER_PATHS.map(path => (
                  <button key={path.id} onClick={() => setCareer(path.id)} style={{
                    padding: '16px', borderRadius: '16px', textAlign: 'left', cursor: 'pointer',
                    background: career === path.id ? 'rgba(99,102,241,0.12)' : 'rgba(255,255,255,0.02)',
                    border: '1px solid ' + (career === path.id ? 'rgba(99,102,241,0.4)' : 'rgba(255,255,255,0.06)'),
                    transition: 'all 0.2s',
                    boxShadow: career === path.id ? '0 4px 20px rgba(99,102,241,0.15)' : 'none',
                  }}>
                    <div style={{ fontSize: '18px', marginBottom: '6px' }}>{path.icon}</div>
                    <p style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'Syne, sans-serif', marginBottom: '2px' }}>{path.label}</p>
                    <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{path.desc}</p>
                  </button>
                ))}
              </div>
              <button onClick={() => setCareer('custom')} style={{
                width: '100%', padding: '14px', borderRadius: '14px', textAlign: 'left', cursor: 'pointer',
                background: career === 'custom' ? 'rgba(6,182,212,0.08)' : 'rgba(255,255,255,0.02)',
                border: '1px solid ' + (career === 'custom' ? 'rgba(6,182,212,0.3)' : 'rgba(255,255,255,0.06)'),
                color: 'var(--text-secondary)', fontSize: '13px', fontWeight: 600, marginBottom: '12px',
              }}>
                ✎ Something else — type your own goal
              </button>
              {career === 'custom' && (
                <input value={customGoal} onChange={e => setCustomGoal(e.target.value)}
                  placeholder="e.g. Blockchain Developer, Game Developer..."
                  style={{ ...inputStyle, marginBottom: '16px', border: '1px solid rgba(6,182,212,0.3)' }} />
              )}
              <button className="btn-primary"
                style={{ width: '100%', padding: '14px', fontSize: '14px', opacity: career ? 1 : 0.4 }}
                onClick={() => career && setStep(2)}>
                Continue →
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px' }}>
                {EXPERIENCE_LEVELS.map(lvl => (
                  <button key={lvl.id} onClick={() => setExperience(lvl.id)} style={{
                    padding: '18px 20px', borderRadius: '16px', textAlign: 'left', cursor: 'pointer',
                    background: experience === lvl.id ? 'rgba(99,102,241,0.12)' : 'rgba(255,255,255,0.02)',
                    border: '1px solid ' + (experience === lvl.id ? 'rgba(99,102,241,0.4)' : 'rgba(255,255,255,0.06)'),
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    transition: 'all 0.2s',
                  }}>
                    <div>
                      <p style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'Syne, sans-serif', marginBottom: '2px' }}>{lvl.label}</p>
                      <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{lvl.desc}</p>
                    </div>
                    <div style={{
                      width: '20px', height: '20px', borderRadius: '50%',
                      border: '2px solid ' + (experience === lvl.id ? '#6366f1' : 'rgba(255,255,255,0.15)'),
                      background: experience === lvl.id ? '#6366f1' : 'transparent',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '10px', color: 'white', transition: 'all 0.2s',
                    }}>{experience === lvl.id ? '✓' : ''}</div>
                  </button>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button onClick={() => setStep(1)} style={{
                  padding: '14px 20px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)',
                  background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer',
                  fontSize: '13px', fontFamily: 'Space Grotesk, sans-serif',
                }}>← Back</button>
                <button className="btn-primary"
                  style={{ flex: 1, padding: '14px', fontSize: '14px', opacity: experience ? 1 : 0.4 }}
                  onClick={() => experience && setStep(3)}>
                  Continue →
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <div style={{ display: 'flex', gap: '10px', marginBottom: '24px', flexWrap: 'wrap' }}>
                {WEEKLY_HOURS.map(h => (
                  <button key={h} onClick={() => setHours(h)} style={{
                    flex: 1, minWidth: '80px', padding: '20px 12px', borderRadius: '16px', cursor: 'pointer',
                    background: hours === h ? 'rgba(99,102,241,0.12)' : 'rgba(255,255,255,0.02)',
                    border: '1px solid ' + (hours === h ? 'rgba(99,102,241,0.4)' : 'rgba(255,255,255,0.06)'),
                    textAlign: 'center', transition: 'all 0.2s',
                  }}>
                    <p style={{ fontSize: '22px', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'Syne, sans-serif', marginBottom: '4px' }}>{h}h</p>
                    <p style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>/ week</p>
                  </button>
                ))}
              </div>

              <div style={{ padding: '16px', borderRadius: '14px', marginBottom: '20px', background: 'rgba(6,182,212,0.06)', border: '1px solid rgba(6,182,212,0.2)' }}>
                <p style={{ fontSize: '11px', fontWeight: 600, color: '#06b6d4', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Your Plan Summary</p>
                {[
                  { label: 'Career Goal', value: CAREER_PATHS.find(c => c.id === career)?.label || customGoal },
                  { label: 'Experience',  value: EXPERIENCE_LEVELS.find(e => e.id === experience)?.label },
                  { label: 'Weekly Hours', value: hours + ' hours' },
                ].map(item => (
                  <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{item.label}</span>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-primary)' }}>{item.value}</span>
                  </div>
                ))}
              </div>

              {error && (
                <div style={{ padding: '12px', borderRadius: '10px', marginBottom: '12px', background: 'rgba(239,68,68,0.08)', color: '#f87171', fontSize: '13px', border: '1px solid rgba(239,68,68,0.2)' }}>
                  {error}
                </div>
              )}

              <div style={{ display: 'flex', gap: '10px' }}>
                <button onClick={() => setStep(2)} style={{
                  padding: '14px 20px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)',
                  background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer',
                  fontSize: '13px', fontFamily: 'Space Grotesk, sans-serif',
                }}>← Back</button>
                <button className="btn-primary"
                  style={{ flex: 1, padding: '14px', fontSize: '14px' }}
                  onClick={handleFinish} disabled={loading}>
                  {loading ? 'Saving...' : 'Next: Skill Assessment →'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
