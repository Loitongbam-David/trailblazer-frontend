import { useState, useRef, useEffect } from 'react'
import { sendTutorMessage } from '../lib/api'

function Message({ msg, index }) {
  const isUser = msg.role === 'user'
  return (
    <div style={{
      display: 'flex', gap: '8px', marginBottom: '16px',
      flexDirection: isUser ? 'row-reverse' : 'row',
      animation: `fadeUp 0.3s ease ${index * 0.03}s both`,
    }}>
      <div style={{
        width: '28px', height: '28px', borderRadius: '8px', flexShrink: 0, marginTop: '2px',
        background: isUser ? 'linear-gradient(135deg, #4f46e5, #6366f1)' : 'rgba(255,255,255,0.06)',
        border: isUser ? 'none' : '1px solid rgba(255,255,255,0.08)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '10px', fontWeight: 700, color: 'white',
        fontFamily: 'JetBrains Mono, monospace',
      }}>{isUser ? 'U' : 'AI'}</div>

      <div style={{
        maxWidth: '80%', padding: '10px 14px', fontSize: '13px', lineHeight: 1.65,
        color: 'var(--text-primary)',
        background: isUser ? 'linear-gradient(135deg, #4f46e5, #5b54e8)' : 'rgba(255,255,255,0.04)',
        border: isUser ? 'none' : '1px solid rgba(255,255,255,0.06)',
        borderRadius: isUser ? '14px 4px 14px 14px' : '4px 14px 14px 14px',
        boxShadow: isUser ? '0 4px 16px rgba(99,102,241,0.25)' : 'none',
        whiteSpace: 'pre-wrap', wordBreak: 'break-word',
      }}>{msg.content}</div>
    </div>
  )
}

function Typing() {
  return (
    <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
      <div style={{
        width: '28px', height: '28px', borderRadius: '8px',
        background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '10px', fontWeight: 700, color: 'white', fontFamily: 'JetBrains Mono, monospace',
      }}>AI</div>
      <div style={{
        padding: '12px 16px', borderRadius: '4px 14px 14px 14px',
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
        display: 'flex', gap: '5px', alignItems: 'center',
      }}>
        {[0, 1, 2].map(i => (
          <div key={i} style={{
            width: '5px', height: '5px', borderRadius: '50%', background: '#6366f1',
            animation: `bounce 1.2s ease-in-out ${i * 0.18}s infinite`,
          }} />
        ))}
      </div>
    </div>
  )
}

export default function TutorChat({ user, topic }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    if (topic) {
      setMessages([{
        role: 'assistant',
        content: `Hi! I'm your dedicated tutor for ${topic.title}. Ask me anything and I'll help you master it! 🚀`
      }])
      setInput('')
    }
  }, [topic?.id])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const send = async () => {
    if (!input.trim() || loading || !topic) return
    const userMsg = { role: 'user', content: input.trim() }
    setMessages(p => [...p, userMsg])
    setInput('')
    setLoading(true)
    try {
      const history = messages.map(m => ({ role: m.role, content: m.content }))
      const data = await sendTutorMessage(user.id, topic.id, userMsg.content, history)
      setMessages(p => [...p, { role: 'assistant', content: data.reply }])
    } catch {
      setMessages(p => [...p, { role: 'assistant', content: 'Sorry, something went wrong. Please try again!' }])
    } finally {
      setLoading(false)
    }
  }

  if (!topic) return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '24px', textAlign: 'center' }}>
      <div style={{
        width: '48px', height: '48px', borderRadius: '16px', marginBottom: '12px',
        background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px',
      }}>◎</div>
      <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
        Select a topic to start chatting with your AI tutor
      </p>
    </div>
  )

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>

      {/* Header */}
      <div style={{
        padding: '14px 18px', flexShrink: 0,
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        background: 'rgba(99,102,241,0.05)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 6px #10b981' }} />
          <p style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'Syne, sans-serif' }}>
            AI Tutor
          </p>
        </div>
        <p style={{ fontSize: '11px', color: '#818cf8', marginTop: '3px', paddingLeft: '14px' }}>
          {topic.title}
        </p>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px', minHeight: 0 }}>
        {messages.map((m, i) => <Message key={i} msg={m} index={i} />)}
        {loading && <Typing />}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{ padding: '12px', borderTop: '1px solid rgba(255,255,255,0.05)', flexShrink: 0 }}>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-end' }}>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }}
            placeholder="Ask your tutor..."
            rows={1}
            style={{
              flex: 1, padding: '10px 14px', borderRadius: '12px',
              background: 'rgba(255,255,255,0.04)', color: 'var(--text-primary)',
              border: '1px solid rgba(255,255,255,0.08)', outline: 'none',
              fontFamily: 'Space Grotesk, sans-serif', fontSize: '13px',
              resize: 'none', maxHeight: '100px',
            }}
          />
          <button onClick={send} disabled={loading || !input.trim()}
            className="btn-primary"
            style={{
              width: '38px', height: '38px', padding: 0, borderRadius: '12px',
              flexShrink: 0, fontSize: '16px',
              opacity: loading || !input.trim() ? 0.4 : 1,
            }}>↑</button>
        </div>
        <p style={{ fontSize: '10px', color: 'var(--text-muted)', textAlign: 'center', marginTop: '8px' }}>
          Enter to send · Shift+Enter for new line
        </p>
      </div>

      <style>{`
        @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
      `}</style>
    </div>
  )
}