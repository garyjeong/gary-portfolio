import { useState } from 'react'
import { useGameStore } from '@/stores/gameStore'
import { projects } from '@/data/projects'
import BrowserWindow from './BrowserWindow'
import EventBus from '@/game/EventBus'

export default function PortfolioWindow() {
  const { activeWindow, closeWindow } = useGameStore()
  const [selectedId, setSelectedId] = useState<string | null>(null)

  if (activeWindow !== 'portfolio') return null

  const handleClose = () => {
    setSelectedId(null)
    closeWindow()
    EventBus.emit('close-window')
  }

  const selected = selectedId ? projects.find((p) => p.id === selectedId) : null

  // 프로젝트 상세 뷰
  if (selected) {
    return (
      <BrowserWindow
        title={selected.nameKo}
        url={`gary-world.app/portfolio/${selected.name}`}
        onClose={handleClose}
      >
        <button
          onClick={() => setSelectedId(null)}
          style={{
            background: 'transparent',
            border: '1px solid #555',
            color: '#aaa',
            padding: '4px 12px',
            fontSize: '11px',
            fontFamily: "'Galmuri9', monospace",
            cursor: 'pointer',
            borderRadius: '3px',
            marginBottom: '16px',
          }}
        >
          ← 목록으로
        </button>

        <h2 style={{ color: '#4ade80', fontSize: '20px', fontFamily: "'Galmuri11', monospace", margin: '0 0 4px 0' }}>
          {selected.nameKo}
        </h2>
        <div style={{ color: '#888', fontSize: '11px', fontFamily: "'Galmuri9', monospace", marginBottom: '16px' }}>
          {selected.category} · {selected.deployment || 'Local'}
        </div>

        <p style={{ color: '#ccc', fontSize: '13px', fontFamily: "'Galmuri11', monospace", lineHeight: '1.7', marginBottom: '20px' }}>
          {selected.description}
        </p>

        <div style={{ marginBottom: '16px' }}>
          <div style={{ color: '#888', fontSize: '11px', fontFamily: "'Galmuri9', monospace", marginBottom: '6px' }}>기술 스택</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {selected.techStack.map((tech) => (
              <span
                key={tech}
                style={{
                  background: '#2a2a4e',
                  color: '#60a5fa',
                  padding: '3px 8px',
                  borderRadius: '3px',
                  fontSize: '11px',
                  fontFamily: "'Galmuri9', monospace",
                  border: '1px solid #333',
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <div style={{ color: '#888', fontSize: '11px', fontFamily: "'Galmuri9', monospace", marginBottom: '6px' }}>주요 기능</div>
          <ul style={{ margin: 0, paddingLeft: '16px' }}>
            {selected.highlights.map((h, i) => (
              <li key={i} style={{ color: '#bbb', fontSize: '12px', fontFamily: "'Galmuri11', monospace", lineHeight: '1.8' }}>
                {h}
              </li>
            ))}
          </ul>
        </div>

        {selected.liveUrl && (
          <a
            href={selected.liveUrl}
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
            라이브 서비스 방문 →
          </a>
        )}
      </BrowserWindow>
    )
  }

  // 프로젝트 목록 뷰
  return (
    <BrowserWindow title="포트폴리오" url="gary-world.app/portfolio" onClose={handleClose}>
      <h2 style={{ color: '#4ade80', fontSize: '18px', fontFamily: "'Galmuri11', monospace", margin: '0 0 4px 0' }}>
        포트폴리오
      </h2>
      <p style={{ color: '#888', fontSize: '11px', fontFamily: "'Galmuri9', monospace", margin: '0 0 20px 0' }}>
        총 {projects.length}개의 프로젝트
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => setSelectedId(project.id)}
            style={{
              background: '#252540',
              border: '1px solid #333',
              borderRadius: '6px',
              padding: '14px 16px',
              cursor: 'pointer',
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
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <span style={{ color: '#ffffff', fontSize: '14px', fontFamily: "'Galmuri11', monospace" }}>
                {project.nameKo}
              </span>
              <span style={{ color: '#666', fontSize: '10px', fontFamily: "'Galmuri9', monospace" }}>
                {project.category}
              </span>
            </div>
            <p style={{ color: '#888', fontSize: '11px', fontFamily: "'Galmuri9', monospace", margin: 0, lineHeight: '1.5' }}>
              {project.description}
            </p>
            <div style={{ display: 'flex', gap: '4px', marginTop: '8px', flexWrap: 'wrap' }}>
              {project.techStack.slice(0, 3).map((tech) => (
                <span key={tech} style={{ color: '#60a5fa', fontSize: '9px', fontFamily: "'Galmuri9', monospace" }}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </BrowserWindow>
  )
}
