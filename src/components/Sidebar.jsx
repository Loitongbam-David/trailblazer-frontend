import { NavLink } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const navItems = [
  {
    path: '/dashboard',
    label: 'Dashboard',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
        <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
      </svg>
    )
  },
  {
    path: '/roadmap',
    label: 'Roadmap',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3"/><path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48 2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48 2.83-2.83"/>
      </svg>
    )
  },
  {
    path: '/learn',
    label: 'Learn',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
      </svg>
    )
  },
  {
    path: '/schedule',
    label: 'Schedule',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
    )
  },
]

export default function Sidebar({ user }) {
  const handleSignOut = () => supabase.auth.signOut()

  return (
    <aside style={{
      position: 'fixed', left: 0, top: 0, height: '100%', width: '72px',
      background: 'rgba(6,6,18,0.95)',
      borderRight: '1px solid rgba(255,255,255,0.05)',
      backdropFilter: 'blur(30px)',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      padding: '20px 0', zIndex: 100,
    }}>

      {/* Logo mark */}
      <div style={{
        width: '38px', height: '38px', borderRadius: '12px', marginBottom: '32px',
        background: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 0 20px rgba(99,102,241,0.4)',
        flexShrink: 0,
      }}>
        <span style={{ color: 'white', fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '16px' }}>T</span>
      </div>

      {/* Nav */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
        {navItems.map((item, i) => (
          <NavLink key={item.path} to={item.path} title={item.label}
            style={({ isActive }) => ({
              width: '46px', height: '46px', borderRadius: '14px',
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', gap: '3px', textDecoration: 'none',
              transition: 'all 0.2s',
              background: isActive ? 'rgba(99,102,241,0.15)' : 'transparent',
              border: isActive ? '1px solid rgba(99,102,241,0.35)' : '1px solid transparent',
              color: isActive ? '#818cf8' : '#4a4a6a',
              animation: `fadeUp 0.4s ease ${i * 0.06}s both`,
            })}>
            {item.icon}
            <span style={{ fontSize: '8px', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              {item.label}
            </span>
          </NavLink>
        ))}
      </nav>

      {/* Sign out */}
      <button onClick={handleSignOut} title="Sign Out"
        style={{
          width: '46px', height: '46px', borderRadius: '14px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'transparent', border: '1px solid transparent',
          color: '#4a4a6a', cursor: 'pointer', transition: 'all 0.2s',
        }}
        onMouseEnter={e => { e.currentTarget.style.color = '#ef4444'; e.currentTarget.style.background = 'rgba(239,68,68,0.08)'; e.currentTarget.style.borderColor = 'rgba(239,68,68,0.2)'; }}
        onMouseLeave={e => { e.currentTarget.style.color = '#4a4a6a'; e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'transparent'; }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
        </svg>
      </button>
    </aside>
  )
}