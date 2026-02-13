import { useGameStore } from '@/stores/gameStore'
import EventBus from '@/game/EventBus'
import BrowserWindow from './BrowserWindow'

export default function AboutMeCard() {
  const { activeWindow, closeWindow } = useGameStore()

  if (activeWindow !== 'about') return null

  const handleClose = () => {
    closeWindow()
    EventBus.emit('close-window')
  }

  return (
    <BrowserWindow title="자기소개" url="gary-world.app/about" onClose={handleClose}>
      <div style={{ textAlign: 'center', margin: '0 0 20px' }}>
        <div
          style={{
            width: '72px',
            height: '72px',
            margin: '0 auto 12px',
            background: '#4ade80',
            borderRadius: '6px',
            border: '3px solid #ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '36px',
            color: '#1a1a2e',
            fontFamily: "'Galmuri11', monospace",
            fontWeight: 'bold',
          }}
        >
          G
        </div>
        <h2 style={{ color: '#ffffff', fontSize: '20px', fontFamily: "'Galmuri11', monospace", margin: '0 0 4px' }}>
          Gary (게리)
        </h2>
        <p style={{ color: '#4ade80', fontSize: '13px', fontFamily: "'Galmuri11', monospace", margin: 0 }}>
          Full-Stack Developer
        </p>
      </div>

      <div style={{ borderTop: '1px solid #333', padding: '16px 0' }}>
        <p style={bioStyle}>
          다양한 프로젝트를 직접 기획하고 개발하는 풀스택 개발자입니다.
        </p>
        <p style={bioStyle}>
          React, Next.js, NestJS, FastAPI 등 모던 웹 기술을 활용하여
          실제 서비스를 운영하고 있습니다.
        </p>
        <p style={bioStyle}>
          AI 기술(GPT, Gemini)과 MCP 프로토콜을 활용한 개발 도구 제작에
          관심이 많습니다.
        </p>
      </div>

      <div style={{ borderTop: '1px solid #333', paddingTop: '12px', textAlign: 'center' }}>
        <p style={{ color: '#888', fontSize: '12px', fontFamily: "'Galmuri11', monospace", margin: 0 }}>
          11개 프로젝트 · 4개 라이브 서비스 운영 중
        </p>
      </div>
    </BrowserWindow>
  )
}

const bioStyle: React.CSSProperties = {
  color: '#ccc',
  fontSize: '13px',
  fontFamily: "'Galmuri11', monospace",
  lineHeight: '1.8',
  margin: '0 0 10px',
}
