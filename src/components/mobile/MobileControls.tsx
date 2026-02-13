import { useRef, useCallback, useEffect } from 'react'
import { useGameStore } from '@/stores/gameStore'
import EventBus from '@/game/EventBus'

export default function MobileControls() {
  const isMobile = useGameStore((s) => s.isMobile)
  const isDialogueOpen = useGameStore((s) => s.isDialogueOpen)
  const joystickRef = useRef<HTMLDivElement>(null)
  const thumbRef = useRef<HTMLDivElement>(null)
  const activeTouch = useRef<number | null>(null)
  const centerRef = useRef({ x: 0, y: 0 })

  // 조이스틱 이벤트를 Phaser로 전달
  const emitJoystick = useCallback((dx: number, dy: number) => {
    EventBus.emit('mobile-joystick', { dx, dy })
  }, [])

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (activeTouch.current !== null) return
    const touch = e.touches[0]
    const rect = joystickRef.current?.getBoundingClientRect()
    if (!rect) return

    activeTouch.current = touch.identifier
    centerRef.current = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    }
  }, [])

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    for (let i = 0; i < e.touches.length; i++) {
      const touch = e.touches[i]
      if (touch.identifier === activeTouch.current) {
        const dx = touch.clientX - centerRef.current.x
        const dy = touch.clientY - centerRef.current.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        const maxDist = 40

        const clampedDx = dist > 0 ? (dx / dist) * Math.min(dist, maxDist) : 0
        const clampedDy = dist > 0 ? (dy / dist) * Math.min(dist, maxDist) : 0

        if (thumbRef.current) {
          thumbRef.current.style.transform = `translate(${clampedDx}px, ${clampedDy}px)`
        }

        // 정규화된 방향
        const nx = dist > 10 ? dx / dist : 0
        const ny = dist > 10 ? dy / dist : 0
        emitJoystick(nx, ny)
        break
      }
    }
  }, [emitJoystick])

  const handleTouchEnd = useCallback(() => {
    activeTouch.current = null
    if (thumbRef.current) {
      thumbRef.current.style.transform = 'translate(0, 0)'
    }
    emitJoystick(0, 0)
  }, [emitJoystick])

  // A 버튼 (상호작용)
  const handleAction = useCallback(() => {
    EventBus.emit('mobile-action')
  }, [])

  // ForestScene에서 모바일 입력 처리
  useEffect(() => {
    const handleMobileJoystick = (data: { dx: number; dy: number }) => {
      EventBus.emit('mobile-move', data)
    }
    EventBus.on('mobile-joystick', handleMobileJoystick)
    return () => {
      EventBus.off('mobile-joystick', handleMobileJoystick)
    }
  }, [])

  if (!isMobile) return null

  return (
    <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 30, pointerEvents: 'none' }}>
      {/* 조이스틱 (좌하단) */}
      {!isDialogueOpen && (
        <div
          ref={joystickRef}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          style={{
            position: 'absolute',
            bottom: '30px',
            left: '30px',
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.15)',
            border: '2px solid rgba(255,255,255,0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'auto',
            touchAction: 'none',
          }}
        >
          <div
            ref={thumbRef}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.4)',
              border: '2px solid rgba(255,255,255,0.6)',
              transition: 'transform 0.05s',
            }}
          />
        </div>
      )}

      {/* A 버튼 (우하단) */}
      <button
        onTouchStart={(e) => {
          e.preventDefault()
          handleAction()
        }}
        style={{
          position: 'absolute',
          bottom: '40px',
          right: '30px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'rgba(74, 222, 128, 0.3)',
          border: '3px solid rgba(74, 222, 128, 0.6)',
          color: '#4ade80',
          fontSize: '20px',
          fontFamily: "'Galmuri11', monospace",
          fontWeight: 'bold',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'auto',
          touchAction: 'none',
          cursor: 'pointer',
        }}
      >
        A
      </button>
    </div>
  )
}
