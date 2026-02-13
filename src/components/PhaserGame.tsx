import { useEffect, useRef } from 'react'
import Phaser from 'phaser'
import createGameConfig from '@/game/main'

interface PhaserGameProps {
  onGameReady?: (game: Phaser.Game) => void
}

export default function PhaserGame({ onGameReady }: PhaserGameProps) {
  const gameRef = useRef<Phaser.Game | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (gameRef.current || !containerRef.current) return

    const config = createGameConfig('game-container')
    const game = new Phaser.Game(config)
    gameRef.current = game

    if (onGameReady) {
      onGameReady(game)
    }

    return () => {
      if (gameRef.current) {
        gameRef.current.destroy(true)
        gameRef.current = null
      }
    }
  }, [])

  return (
    <div
      id="game-container"
      ref={containerRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
      }}
    />
  )
}
