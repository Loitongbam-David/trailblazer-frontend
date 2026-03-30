import { useEffect, useState, useRef } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { supabase } from './lib/supabase'
import AuthPage from './pages/AuthPage'
import OnboardingPage from './pages/OnboardingPage'
import AssessmentPage from './pages/AssessmentPage'
import Dashboard from './pages/Dashboard'
import RoadmapPage from './pages/RoadmapPage'
import LearnPage from './pages/LearnPage'
import SchedulePage from './pages/SchedulePage'

function App() {
  const [user, setUser]           = useState(null)
  const [loading, setLoading]     = useState(true)
  const [flowStep, setFlowStep]   = useState('onboarding') // 'onboarding' | 'assessment' | 'done'
  const [careerGoal, setCareerGoal] = useState('')
  const profileFetched            = useRef(false)

  const loadProfile = async (u) => {
    if (!u || profileFetched.current) return
    profileFetched.current = true
    try {
      const { data } = await supabase
        .from('profiles')
        .select('onboarded, career_goal, flow_step')
        .eq('id', u.id)
        .limit(1)
      const profile = data?.[0]
      setCareerGoal(profile?.career_goal ?? '')
      if (profile?.onboarded) {
        setFlowStep('done')
      } else if (profile?.flow_step === 'assessment') {
        setFlowStep('assessment')
      } else {
        setFlowStep('onboarding')
      }
    } catch (err) {
      console.error('Profile load error:', err)
      setFlowStep('onboarding')
    }
  }

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 4000)

    supabase.auth.getSession().then(async ({ data: { session } }) => {
      clearTimeout(timeout)
      const u = session?.user ?? null
      setUser(u)
      if (u) await loadProfile(u)
      setLoading(false)
    }).catch(() => {
      clearTimeout(timeout)
      setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        const u = session?.user ?? null
        setUser(u)
        if (event === 'SIGNED_IN' && u) {
          profileFetched.current = false
          await loadProfile(u)
        }
        if (event === 'SIGNED_OUT') {
          profileFetched.current = false
          setFlowStep('onboarding')
          setCareerGoal('')
        }
      }
    )

    return () => { clearTimeout(timeout); subscription.unsubscribe() }
  }, [])

  if (loading) return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', background: '#060612', gap: '16px'
    }}>
      <div style={{
        width: '40px', height: '40px', borderRadius: '50%',
        border: '2px solid #6366f1', borderTopColor: 'transparent',
        animation: 'spin 0.8s linear infinite'
      }} />
      <p style={{ color: '#4a4a6a', fontSize: '13px', fontFamily: 'Space Grotesk, sans-serif' }}>
        Loading Trailblazer...
      </p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )

  return (
    <BrowserRouter>
      <Routes>
        {!user ? (
          <>
            <Route path="/auth" element={<AuthPage />} />
            <Route path="*"     element={<Navigate to="/auth" replace />} />
          </>
        ) : flowStep === 'onboarding' ? (
          <Route path="*" element={
            <OnboardingPage
              user={user}
              onComplete={async (goal) => {
                setCareerGoal(goal)
                // Save flow_step so assessment persists on refresh
                await supabase.from('profiles')
                  .update({ flow_step: 'assessment', career_goal: goal })
                  .eq('id', user.id)
                setFlowStep('assessment')
              }}
            />
          } />
        ) : flowStep === 'assessment' ? (
          <Route path="*" element={
            <AssessmentPage
              user={user}
              careerGoal={careerGoal}
              onComplete={async () => {
                await supabase.from('profiles')
                  .update({ onboarded: true, flow_step: 'done' })
                  .eq('id', user.id)
                setFlowStep('done')
              }}
            />
          } />
        ) : (
          <>
            <Route path="/dashboard" element={<Dashboard user={user} />} />
            <Route path="/roadmap"   element={<RoadmapPage user={user} />} />
            <Route path="/learn"     element={<LearnPage user={user} />} />
            <Route path="/schedule"  element={<SchedulePage user={user} />} />
            <Route path="*"          element={<Navigate to="/dashboard" replace />} />
          </>
        )}
      </Routes>
    </BrowserRouter>
  )
}

export default App