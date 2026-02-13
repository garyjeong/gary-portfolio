import { useState } from 'react'
import { useGameStore } from '@/stores/gameStore'
import EventBus from '@/game/EventBus'
import BrowserWindow from './BrowserWindow'

export default function LiveServiceWindow() {
  const { activeWindow, activeLiveServiceUrl, activeLiveServiceTitle, closeWindow } = useGameStore()
  const [iframeError, setIframeError] = useState(false)

  if (activeWindow !== 'live-service' || !activeLiveServiceUrl) return null

  const handleClose = () => {
    closeWindow()
    EventBus.emit('close-window')
  }

  return (
    <BrowserWindow
      title={activeLiveServiceTitle || 'Live Service'}
      url={activeLiveServiceUrl}
      onClose={handleClose}
    >
      {!iframeError ? (
        <iframe
          src={activeLiveServiceUrl}
          title={activeLiveServiceTitle || ''}
          style={{
            width: '100%',
            height: '60vh',
            border: '1px solid #333',
            borderRadius: '4px',
            background: '#0a0a1a',
          }}
          sandbox="allow-scripts allow-same-origin allow-popups"
          onError={() => setIframeError(true)}
        />
      ) : (
        <div
          style={{
            height: '200px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid #333',
            borderRadius: '4px',
            background: '#0a0a1a',
          }}
        >
          <p style={{ color: '#888', fontSize: '13px', fontFamily: "'Galmuri11', monospace", margin: '0 0 12px' }}>
            iframe으로 표시할 수 없습니다
          </p>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '12px' }}>
        <a
          href={activeLiveServiceUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-block',
            background: '#4ade80',
            color: '#1a1a2e',
            padding: '8px 16px',
            borderRadius: '4px',
            fontSize: '12px',
            fontFamily: "'Galmuri11', monospace",
            textDecoration: 'none',
            fontWeight: 'bold',
          }}
        >
          새 탭에서 열기 →
        </a>
      </div>
    </BrowserWindow>
  )
}
