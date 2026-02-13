import { useGameStore } from '@/stores/gameStore'
import EventBus from '@/game/EventBus'
import BrowserWindow from './BrowserWindow'

const contacts = [
  { label: 'GitHub', value: 'github.com/gary-jeong', url: 'https://github.com/gary-jeong' },
  { label: 'Email', value: 'gary@example.com', url: 'mailto:gary@example.com' },
]

export default function ContactCard() {
  const { activeWindow, closeWindow } = useGameStore()

  if (activeWindow !== 'contact') return null

  const handleClose = () => {
    closeWindow()
    EventBus.emit('close-window')
  }

  return (
    <BrowserWindow title="연락처" url="gary-world.app/contact" onClose={handleClose}>
      <h2 style={{ color: '#4ade80', fontSize: '20px', fontFamily: "'Galmuri11', monospace", margin: '0 0 4px 0' }}>
        연락처
      </h2>
      <p style={{ color: '#888', fontSize: '11px', fontFamily: "'Galmuri9', monospace", margin: '0 0 20px 0' }}>
        아래 채널로 연락해 주세요
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {contacts.map((c) => (
          <a
            key={c.label}
            href={c.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: '#252540',
              border: '1px solid #333',
              borderRadius: '6px',
              padding: '14px 16px',
              textDecoration: 'none',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              transition: 'all 0.15s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#4ade80'
              e.currentTarget.style.background = '#2a2a50'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#333'
              e.currentTarget.style.background = '#252540'
            }}
          >
            <span style={{ color: '#60a5fa', fontSize: '13px', fontFamily: "'Galmuri11', monospace" }}>
              {c.label}
            </span>
            <span style={{ color: '#4ade80', fontSize: '12px', fontFamily: "'Galmuri9', monospace" }}>
              {c.value}
            </span>
          </a>
        ))}
      </div>

      <div style={{ borderTop: '1px solid #333', paddingTop: '12px', marginTop: '20px', textAlign: 'center' }}>
        <p style={{ color: '#888', fontSize: '12px', fontFamily: "'Galmuri11', monospace", margin: 0 }}>
          * 실제 연락처로 업데이트해 주세요
        </p>
      </div>
    </BrowserWindow>
  )
}
