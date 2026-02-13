export type Direction = 'up' | 'down' | 'left' | 'right'

export interface Position {
  x: number
  y: number
}

export interface GameEvents {
  'scene-ready': (scene: Phaser.Scene) => void
  'npc-interact': (data: { npcId: string; npcType: string }) => void
  'npc-nearby': (data: { npcId: string; nearby: boolean }) => void
  'dialogue-end': (data: { npcId: string }) => void
  'close-dialogue': () => void
  'close-window': () => void
  'player-frozen': (frozen: boolean) => void
}
