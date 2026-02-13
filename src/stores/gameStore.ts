import { create } from 'zustand'
import type { DialogueLine } from '@/types/npc'

type WindowType = 'project' | 'portfolio' | 'live-service' | 'career' | 'contact' | 'about' | null

interface GameState {
  // 대화 상태
  isDialogueOpen: boolean
  currentNpcId: string | null
  currentDialogue: DialogueLine[]
  currentLineIndex: number

  // 윈도우 상태
  activeWindow: WindowType
  activeProjectId: string | null
  activeLiveServiceUrl: string | null
  activeLiveServiceTitle: string | null

  // 디바이스
  isMobile: boolean

  // 액션
  openDialogue: (npcId: string, lines: DialogueLine[]) => void
  advanceDialogue: () => DialogueLine | null
  closeDialogue: () => void
  openWindow: (type: WindowType, data?: { projectId?: string; liveUrl?: string; liveTitle?: string }) => void
  closeWindow: () => void
  setMobile: (isMobile: boolean) => void
}

export const useGameStore = create<GameState>((set, get) => ({
  isDialogueOpen: false,
  currentNpcId: null,
  currentDialogue: [],
  currentLineIndex: 0,

  activeWindow: null,
  activeProjectId: null,
  activeLiveServiceUrl: null,
  activeLiveServiceTitle: null,

  isMobile: false,

  openDialogue: (npcId, lines) =>
    set({
      isDialogueOpen: true,
      currentNpcId: npcId,
      currentDialogue: lines,
      currentLineIndex: 0,
    }),

  advanceDialogue: () => {
    const { currentDialogue, currentLineIndex } = get()
    const nextIndex = currentLineIndex + 1
    if (nextIndex < currentDialogue.length) {
      set({ currentLineIndex: nextIndex })
      return currentDialogue[nextIndex]
    }
    return null
  },

  closeDialogue: () =>
    set({
      isDialogueOpen: false,
      currentNpcId: null,
      currentDialogue: [],
      currentLineIndex: 0,
    }),

  openWindow: (type, data) =>
    set({
      activeWindow: type,
      activeProjectId: data?.projectId ?? null,
      activeLiveServiceUrl: data?.liveUrl ?? null,
      activeLiveServiceTitle: data?.liveTitle ?? null,
    }),

  closeWindow: () =>
    set({
      activeWindow: null,
      activeProjectId: null,
      activeLiveServiceUrl: null,
      activeLiveServiceTitle: null,
    }),

  setMobile: (isMobile) => set({ isMobile }),
}))
