import { type ReactNode, useEffect } from 'react'
import { soundSystem } from '@/game/systems/SoundSystem'

interface BrowserWindowProps {
  title: string
  url: string
  children: ReactNode
  onClose: () => void
}

export default function BrowserWindow({ title, url, children, onClose }: BrowserWindowProps) {
  const handleClose = () => {
    soundSystem.playWindowClose()
    onClose()
  }

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.code === 'Escape') {
        handleClose()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'rgba(0,0,0,0.6)',
        zIndex: 20,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        animation: 'fadeIn 0.2s ease',
      }}
      onClick={handleClose}
    >
      <div
        style={{
          width: '90%',
          maxWidth: '720px',
          maxHeight: '85vh',
          background: '#1e1e2e',
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
          display: 'flex',
          flexDirection: 'column',
          border: '1px solid #333',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 타이틀 바 (macOS 스타일) */}
        <div
          style={{
            background: '#2a2a3e',
            padding: '10px 14px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            borderBottom: '1px solid #333',
            flexShrink: 0,
          }}
        >
          {/* 트래픽 라이트 */}
          <div style={{ display: 'flex', gap: '6px' }}>
            <div
              onClick={handleClose}
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                background: '#ff5f57',
                cursor: 'pointer',
              }}
            />
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#febc2e' }} />
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#28c840' }} />
          </div>
          {/* 타이틀 */}
          <div
            style={{
              flex: 1,
              textAlign: 'center',
              fontSize: '12px',
              color: '#999',
              fontFamily: "'Galmuri11', monospace",
            }}
          >
            {title}
          </div>
          <div style={{ width: '48px' }} />
        </div>

        {/* URL 바 */}
        <div
          style={{
            background: '#252536',
            padding: '6px 12px',
            borderBottom: '1px solid #333',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              background: '#1a1a2e',
              borderRadius: '4px',
              padding: '5px 10px',
              fontSize: '11px',
              color: '#666',
              fontFamily: "'Galmuri9', monospace",
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <span style={{ color: '#4ade80' }}>🔒</span>
            <span style={{ color: '#888' }}>{url}</span>
          </div>
        </div>

        {/* 콘텐츠 */}
        <div
          style={{
            flex: 1,
            overflow: 'auto',
            padding: '20px',
          }}
        >
          {children}
        </div>
      </div>
    </div>
  )
}
