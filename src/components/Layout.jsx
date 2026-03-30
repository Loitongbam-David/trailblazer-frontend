import Sidebar from './Sidebar'
import Header from './Header'

export default function Layout({ children, title, subtitle, user }) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-base)' }}>
      <Sidebar user={user} />
      <main style={{ flex: 1, marginLeft: '72px', display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Header title={title} subtitle={subtitle} user={user} />
        <div style={{ flex: 1, padding: '28px 32px', overflowAuto: 'auto' }}>
          {children}
        </div>
      </main>
    </div>
  )
}