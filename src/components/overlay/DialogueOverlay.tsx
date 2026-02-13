import { useState, useEffect, useCallback } from 'react'
import { useGameStore } from '@/stores/gameStore'
import EventBus from '@/game/EventBus'
import { soundSystem } from '@/game/systems/SoundSystem'
import type { DialogueOption } from '@/types/npc'

export default function DialogueOverlay() {
  const {
    isDialogueOpen,
    currentNpcId,
    currentDialogue,
    currentLineIndex,
    advanceDialogue,
    closeDialogue,
    openWindow,
  } = useGameStore()

  const [displayedText, setDisplayedText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [showOptions, setShowOptions] = useState(false)

  const currentLine = currentDialogue[currentLineIndex]

  // 타이프라이터 효과
  useEffect(() => {
    if (!currentLine) return

    setDisplayedText('')
    setIsTyping(true)
    setShowOptions(false)

    let index = 0
    const text = currentLine.text
    let blipCounter = 0
    const timer = setInterval(() => {
      index++
      setDisplayedText(text.slice(0, index))
      // 3글자마다 블립음
      blipCounter++
      if (blipCounter % 3 === 0) {
        soundSystem.playTextBlip()
      }
      if (index >= text.length) {
        clearInterval(timer)
        setIsTyping(false)
        if (currentLine.options) {
          setShowOptions(true)
        }
      }
    }, 30)

    return () => clearInterval(timer)
  }, [currentLine])

  const handleAdvance = useCallback(() => {
    if (isTyping) {
      // 타이핑 중이면 전체 텍스트 표시
      if (currentLine) {
        setDisplayedText(currentLine.text)
        setIsTyping(false)
        if (currentLine.options) {
          setShowOptions(true)
        }
      }
      return
    }

    if (showOptions) return // 선택지가 있으면 클릭으로 진행 불가

    const nextLine = advanceDialogue()
    if (!nextLine) {
      closeDialogue()
      EventBus.emit('close-dialogue')
    }
  }, [isTyping, showOptions, currentLine, advanceDialogue, closeDialogue])

  const handleOption = useCallback(
    (option: DialogueOption) => {
      soundSystem.playSelect()
      closeDialogue()
      EventBus.emit('close-dialogue')

      switch (option.action) {
        case 'show-project':
          soundSystem.playWindowOpen()
          openWindow('project', { projectId: option.projectId })
          break
        case 'show-portfolio':
          soundSystem.playWindowOpen()
          openWindow('portfolio')
          break
        case 'show-live':
          soundSystem.playWindowOpen()
          openWindow('live-service', { liveUrl: option.liveUrl, liveTitle: option.liveTitle })
          break
        case 'show-career':
          soundSystem.playWindowOpen()
          openWindow('career')
          break
        case 'show-contact':
          soundSystem.playWindowOpen()
          openWindow('contact')
          break
        case 'show-about':
          soundSystem.playWindowOpen()
          openWindow('about')
          break
        case 'close':
        default:
          break
      }
    },
    [closeDialogue, openWindow],
  )

  // 키보드 이벤트
  useEffect(() => {
    if (!isDialogueOpen) return

    const handleKey = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault()
        handleAdvance()
      }
      if (e.code === 'Escape') {
        closeDialogue()
        EventBus.emit('close-dialogue')
      }
    }

    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isDialogueOpen, handleAdvance, closeDialogue])

  if (!isDialogueOpen || !currentLine) return null

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '10%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '85%',
        maxWidth: '600px',
        zIndex: 10,
      }}
      onClick={handleAdvance}
    >
      <div
        style={{
          background: '#1a1a2e',
          border: '3px solid #ffffff',
          borderRadius: '4px',
          padding: '16px 20px',
          boxShadow: '4px 4px 0px #000000, inset 2px 2px 0px #2a2a4e',
          imageRendering: 'pixelated',
        }}
      >
        {/* 화자 이름 */}
        <div
          style={{
            position: 'absolute',
            top: '-14px',
            left: '16px',
            background: '#1a1a2e',
            border: '2px solid #ffffff',
            borderRadius: '2px',
            padding: '2px 10px',
            fontSize: '13px',
            color: '#4ade80',
            fontFamily: "'Galmuri11', monospace",
            letterSpacing: '1px',
          }}
        >
          {currentLine.speaker}
        </div>

        {/* 대화 텍스트 */}
        <p
          style={{
            color: '#ffffff',
            fontSize: '16px',
            lineHeight: '1.8',
            fontFamily: "'Galmuri11', monospace",
            minHeight: '48px',
            letterSpacing: '0.5px',
            margin: 0,
          }}
        >
          {displayedText}
          {isTyping && (
            <span style={{ animation: 'blink 0.5s infinite', color: '#4ade80' }}>
              _
            </span>
          )}
        </p>

        {/* 진행 인디케이터 */}
        {!isTyping && !showOptions && (
          <div
            style={{
              textAlign: 'right',
              marginTop: '4px',
              animation: 'bounce 0.8s infinite',
            }}
          >
            <span style={{ color: '#4ade80', fontSize: '12px', fontFamily: "'Galmuri11', monospace" }}>
              ▼
            </span>
          </div>
        )}

        {/* 선택지 */}
        {showOptions && currentLine.options && (
          <div
            style={{
              display: 'flex',
              gap: '8px',
              marginTop: '12px',
              flexWrap: 'wrap',
            }}
          >
            {currentLine.options.map((option, i) => (
              <button
                key={i}
                onClick={(e) => {
                  e.stopPropagation()
                  handleOption(option)
                }}
                style={{
                  background: 'transparent',
                  border: '2px solid #4ade80',
                  color: '#4ade80',
                  padding: '6px 14px',
                  fontSize: '14px',
                  fontFamily: "'Galmuri11', monospace",
                  cursor: 'pointer',
                  borderRadius: '2px',
                  transition: 'all 0.1s',
                  letterSpacing: '0.5px',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#4ade80'
                  e.currentTarget.style.color = '#1a1a2e'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.color = '#4ade80'
                }}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
