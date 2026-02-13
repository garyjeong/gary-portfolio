import { useGameStore } from '@/stores/gameStore'
import { projects } from '@/data/projects'
import EventBus from '@/game/EventBus'
import { soundSystem } from '@/game/systems/SoundSystem'

export default function ProjectWindow() {
  const { activeWindow, activeProjectId, closeWindow } = useGameStore()

  if (activeWindow !== 'project' || !activeProjectId) return null

  const project = projects.find((p) => p.id === activeProjectId)
  if (!project) return null

  const handleClose = () => {
    soundSystem.playWindowClose()
    closeWindow()
    EventBus.emit('close-window')
  }

  return (
    <div style={overlayStyle} onClick={handleClose}>
      <div style={windowStyle} onClick={(e) => e.stopPropagation()}>
        {/* 헤더 */}
        <div style={headerStyle}>
          <h2 style={{ margin: 0, fontSize: '16px', color: '#4ade80' }}>
            {project.nameKo}
          </h2>
          <button onClick={handleClose} style={closeButtonStyle}>
            X
          </button>
        </div>

        <div style={dividerStyle} />

        {/* 메타 정보 */}
        <div style={{ marginBottom: '12px' }}>
          <MetaRow label="카테고리" value={project.category} />
          <MetaRow label="기술" value={project.techStack.join(', ')} />
          {project.deployment && <MetaRow label="배포" value={project.deployment} />}
        </div>

        {/* 설명 */}
        <p style={{ color: '#e0e0e0', fontSize: '12px', lineHeight: '1.6', fontFamily: "'Galmuri11', monospace", margin: '0 0 12px' }}>
          {project.description}
        </p>

        <div style={dividerStyle} />

        {/* 주요 기능 */}
        <div style={{ marginBottom: '12px' }}>
          <h3 style={{ color: '#fbbf24', fontSize: '12px', fontFamily: "'Galmuri11', monospace", margin: '0 0 8px' }}>
            주요 기능
          </h3>
          {project.highlights.map((h, i) => (
            <p
              key={i}
              style={{
                color: '#d0d0d0',
                fontSize: '11px',
                fontFamily: "'Galmuri11', monospace",
                margin: '0 0 4px',
                paddingLeft: '12px',
              }}
            >
              {'> '}{h}
            </p>
          ))}
        </div>

        <div style={dividerStyle} />

        {/* 액션 버튼 */}
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={linkButtonStyle}
            >
              라이브 보기
            </a>
          )}
          <button onClick={handleClose} style={actionButtonStyle}>
            닫기
          </button>
        </div>
      </div>
    </div>
  )
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: 'flex', gap: '8px', marginBottom: '4px' }}>
      <span style={{ color: '#60a5fa', fontSize: '11px', fontFamily: "'Galmuri11', monospace", minWidth: '60px' }}>
        {label}
      </span>
      <span style={{ color: '#e0e0e0', fontSize: '11px', fontFamily: "'Galmuri11', monospace" }}>
        {value}
      </span>
    </div>
  )
}

const overlayStyle: React.CSSProperties = {
  position: 'fixed',
  inset: 0,
  background: 'rgba(0,0,0,0.6)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 20,
}

const windowStyle: React.CSSProperties = {
  background: '#1a1a2e',
  border: '3px solid #ffffff',
  borderRadius: '4px',
  padding: '20px',
  width: '90%',
  maxWidth: '480px',
  maxHeight: '80vh',
  overflowY: 'auto',
  boxShadow: '6px 6px 0px #000000',
}

const headerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  fontFamily: "'Galmuri11', monospace",
}

const closeButtonStyle: React.CSSProperties = {
  background: 'transparent',
  border: '2px solid #f87171',
  color: '#f87171',
  width: '28px',
  height: '28px',
  fontSize: '12px',
  fontFamily: "'Galmuri11', monospace",
  cursor: 'pointer',
  borderRadius: '2px',
}

const dividerStyle: React.CSSProperties = {
  borderBottom: '1px solid #333366',
  margin: '10px 0',
}

const actionButtonStyle: React.CSSProperties = {
  background: 'transparent',
  border: '2px solid #60a5fa',
  color: '#60a5fa',
  padding: '6px 16px',
  fontSize: '11px',
  fontFamily: "'Galmuri11', monospace",
  cursor: 'pointer',
  borderRadius: '2px',
}

const linkButtonStyle: React.CSSProperties = {
  ...actionButtonStyle,
  borderColor: '#4ade80',
  color: '#4ade80',
  textDecoration: 'none',
  display: 'inline-flex',
  alignItems: 'center',
}
