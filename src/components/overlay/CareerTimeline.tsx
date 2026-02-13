import { useGameStore } from '@/stores/gameStore'
import EventBus from '@/game/EventBus'
import BrowserWindow from './BrowserWindow'

const skills = {
  'Frontend': ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'Zustand', 'React Native'],
  'Backend': ['NestJS', 'FastAPI', 'Node.js', 'Python', 'Express'],
  'Database': ['PostgreSQL', 'Redis', 'Prisma', 'TypeORM', 'SQLAlchemy'],
  'DevOps': ['Docker', 'Fly.io', 'AWS', 'GitHub Actions', 'Nginx'],
  'AI/ML': ['OpenAI GPT', 'Google Gemini', 'MCP Protocol', 'LangChain'],
  'Tools': ['Git', 'Playwright', 'Telegram Bot API', 'Firebase'],
}

export default function CareerTimeline() {
  const { activeWindow, closeWindow } = useGameStore()

  if (activeWindow !== 'career') return null

  const handleClose = () => {
    closeWindow()
    EventBus.emit('close-window')
  }

  return (
    <BrowserWindow title="이력서" url="gary-world.app/career" onClose={handleClose}>
      <h2 style={{ color: '#4ade80', fontSize: '20px', fontFamily: "'Galmuri11', monospace", margin: '0 0 4px 0' }}>
        기술 스택
      </h2>
      <p style={{ color: '#888', fontSize: '11px', fontFamily: "'Galmuri9', monospace", margin: '0 0 20px 0' }}>
        주요 기술 및 도구
      </p>

      {Object.entries(skills).map(([category, items]) => (
        <div key={category} style={{ marginBottom: '16px' }}>
          <div style={{ color: '#60a5fa', fontSize: '13px', fontFamily: "'Galmuri11', monospace", marginBottom: '8px' }}>
            {category}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {items.map((item) => (
              <span
                key={item}
                style={{
                  background: '#2a2a4e',
                  color: '#4ade80',
                  padding: '4px 10px',
                  borderRadius: '3px',
                  fontSize: '11px',
                  fontFamily: "'Galmuri9', monospace",
                  border: '1px solid #333',
                }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}

      <div style={{ borderTop: '1px solid #333', paddingTop: '12px', textAlign: 'center' }}>
        <p style={{ color: '#888', fontSize: '12px', fontFamily: "'Galmuri11', monospace", margin: 0 }}>
          * 이력서 내용은 추후 업데이트 예정입니다
        </p>
      </div>
    </BrowserWindow>
  )
}
