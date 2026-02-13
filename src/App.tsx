import { useCallback, useState } from 'react'
import PhaserGame from '@/components/PhaserGame'
import DialogueOverlay from '@/components/overlay/DialogueOverlay'
import ProjectWindow from '@/components/overlay/ProjectWindow'
import PortfolioWindow from '@/components/overlay/PortfolioWindow'
import LiveServiceWindow from '@/components/overlay/LiveServiceWindow'
import CareerTimeline from '@/components/overlay/CareerTimeline'
import ContactCard from '@/components/overlay/ContactCard'
import AboutMeCard from '@/components/overlay/AboutMeCard'
import MobileControls from '@/components/mobile/MobileControls'
import { useGameStore } from '@/stores/gameStore'
import { useDeviceDetect } from '@/hooks/useDeviceDetect'
import { useGameEvent } from '@/hooks/useGameEvent'
import { npcs } from '@/data/npcs'
import { soundSystem } from '@/game/systems/SoundSystem'

export default function App() {
  useDeviceDetect()
  const [soundEnabled, setSoundEnabled] = useState(true)

  const openDialogue = useGameStore((s) => s.openDialogue)

  // NPC 상호작용 이벤트 핸들러
  const handleNpcInteract = useCallback(
    (data: { npcId: string; npcType: string }) => {
      const npc = npcs.find((n) => n.id === data.npcId)
      if (npc) {
        openDialogue(npc.id, npc.dialogue)
      }
    },
    [openDialogue],
  )

  useGameEvent('npc-interact', handleNpcInteract as (...args: unknown[]) => void)

  const toggleSound = () => {
    const enabled = soundSystem.toggle()
    setSoundEnabled(enabled)
  }

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      {/* Phaser 게임 캔버스 */}
      <PhaserGame />

      {/* React UI 오버레이 */}
      <DialogueOverlay />
      <ProjectWindow />
      <PortfolioWindow />
      <LiveServiceWindow />
      <CareerTimeline />
      <ContactCard />
      <AboutMeCard />
      <MobileControls />

      {/* 사운드 토글 버튼 (우상단) */}
      <button
        onClick={toggleSound}
        style={{
          position: 'fixed',
          top: '8px',
          right: '8px',
          background: '#00000088',
          border: '1px solid #333',
          color: '#888',
          width: '32px',
          height: '32px',
          fontSize: '14px',
          cursor: 'pointer',
          borderRadius: '2px',
          zIndex: 5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        title={soundEnabled ? '사운드 끄기 (M)' : '사운드 켜기 (M)'}
      >
        {soundEnabled ? '♪' : '♪̶'}
      </button>

      {/* 하단 힌트 */}
      <div
        style={{
          position: 'fixed',
          bottom: '4px',
          left: '50%',
          transform: 'translateX(-50%)',
          color: '#555',
          fontSize: '11px',
          fontFamily: "'Galmuri9', monospace",
          pointerEvents: 'none',
          zIndex: 5,
          letterSpacing: '0.5px',
        }}
      >
        방향키 이동 | Space 대화 | M 사운드
      </div>
    </div>
  )
}
