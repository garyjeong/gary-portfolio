// Web Audio API 기반 프로시저럴 효과음 시스템
export class SoundSystem {
  private ctx: AudioContext | null = null
  private enabled = true

  private getCtx(): AudioContext {
    if (!this.ctx) {
      this.ctx = new AudioContext()
    }
    return this.ctx
  }

  toggle() {
    this.enabled = !this.enabled
    return this.enabled
  }

  // 대화 텍스트 블립음 (포켓몬 스타일)
  playTextBlip() {
    if (!this.enabled) return
    const ctx = this.getCtx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.type = 'square'
    osc.frequency.value = 600 + Math.random() * 200
    gain.gain.value = 0.06

    osc.start(ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06)
    osc.stop(ctx.currentTime + 0.06)
  }

  // NPC 상호작용 시작음
  playInteract() {
    if (!this.enabled) return
    const ctx = this.getCtx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.type = 'square'
    gain.gain.value = 0.08

    // 상승 톤
    osc.frequency.setValueAtTime(400, ctx.currentTime)
    osc.frequency.linearRampToValueAtTime(800, ctx.currentTime + 0.1)

    osc.start(ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15)
    osc.stop(ctx.currentTime + 0.15)
  }

  // 윈도우 열기음
  playWindowOpen() {
    if (!this.enabled) return
    const ctx = this.getCtx()

    const notes = [523, 659, 784] // C5, E5, G5
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.type = 'square'
      osc.frequency.value = freq
      gain.gain.value = 0.05

      const start = ctx.currentTime + i * 0.06
      osc.start(start)
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.1)
      osc.stop(start + 0.1)
    })
  }

  // 윈도우 닫기음
  playWindowClose() {
    if (!this.enabled) return
    const ctx = this.getCtx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.type = 'square'
    gain.gain.value = 0.06

    osc.frequency.setValueAtTime(600, ctx.currentTime)
    osc.frequency.linearRampToValueAtTime(300, ctx.currentTime + 0.1)

    osc.start(ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12)
    osc.stop(ctx.currentTime + 0.12)
  }

  // 선택지 선택음
  playSelect() {
    if (!this.enabled) return
    const ctx = this.getCtx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.type = 'square'
    osc.frequency.value = 880
    gain.gain.value = 0.06

    osc.start(ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08)
    osc.stop(ctx.currentTime + 0.08)
  }

  // 걸음 소리
  playFootstep() {
    if (!this.enabled) return
    const ctx = this.getCtx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.type = 'triangle'
    osc.frequency.value = 100 + Math.random() * 50
    gain.gain.value = 0.03

    osc.start(ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04)
    osc.stop(ctx.currentTime + 0.04)
  }
}

export const soundSystem = new SoundSystem()
