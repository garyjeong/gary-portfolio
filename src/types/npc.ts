export type NPCType = 'about' | 'career' | 'project' | 'live-service' | 'contact'

export interface DialogueOption {
  label: string
  action: 'next' | 'show-project' | 'show-live' | 'show-career' | 'show-contact' | 'show-about' | 'close'
  targetLine?: number
  projectId?: string
  liveUrl?: string
  liveTitle?: string
}

export interface DialogueLine {
  speaker: string
  text: string
  options?: DialogueOption[]
}

export interface NPCData {
  id: string
  name: string
  type: NPCType
  spriteKey: string
  tint?: number
  position: { x: number; y: number }
  interactionRadius: number
  dialogue: DialogueLine[]
  projectId?: string
  liveUrl?: string
}
