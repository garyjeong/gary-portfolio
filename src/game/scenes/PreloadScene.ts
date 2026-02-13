import Phaser from 'phaser'

export default class PreloadScene extends Phaser.Scene {
  constructor() {
    super('PreloadScene')
  }

  preload() {
    const width = this.cameras.main.width
    const height = this.cameras.main.height

    // 프로그레스바 UI
    const progressBar = this.add.graphics()
    const progressBox = this.add.graphics()
    progressBox.fillStyle(0x222222, 0.8)
    progressBox.fillRect(width / 2 - 160, height / 2 - 15, 320, 30)

    const loadingText = this.add.text(width / 2, height / 2 - 40, '로딩 중...', {
      fontSize: '16px',
      color: '#ffffff',
      fontFamily: 'monospace',
    })
    loadingText.setOrigin(0.5, 0.5)

    const percentText = this.add.text(width / 2, height / 2, '0%', {
      fontSize: '14px',
      color: '#ffffff',
      fontFamily: 'monospace',
    })
    percentText.setOrigin(0.5, 0.5)

    this.load.on('progress', (value: number) => {
      percentText.setText(Math.round(value * 100) + '%')
      progressBar.clear()
      progressBar.fillStyle(0x4ade80, 1)
      progressBar.fillRect(width / 2 - 155, height / 2 - 10, 310 * value, 20)
    })

    this.load.on('complete', () => {
      progressBar.destroy()
      progressBox.destroy()
      loadingText.destroy()
      percentText.destroy()
    })

    // === 에셋 로딩 ===
    this.createPlayerSpritesheet()
    this.createNPCSpritesheet()
  }

  create() {
    this.createAnimations()
    this.scene.start('ForestScene')
  }

  private createPlayerSpritesheet() {
    // 프로시저럴 플레이어 스프라이트 생성 (16x16, 4방향 x 4프레임)
    const canvas = document.createElement('canvas')
    canvas.width = 64 // 4 frames
    canvas.height = 64 // 4 directions
    const ctx = canvas.getContext('2d')!

    const directions = [
      { row: 0, color: '#4ade80' }, // down
      { row: 1, color: '#4ade80' }, // left
      { row: 2, color: '#4ade80' }, // right
      { row: 3, color: '#4ade80' }, // up
    ]

    directions.forEach(({ row }) => {
      for (let frame = 0; frame < 4; frame++) {
        const x = frame * 16
        const y = row * 16
        this.drawPixelCharacter(ctx, x, y, '#4ade80', '#1a1a2e', row, frame)
      }
    })

    this.textures.addSpriteSheet('player', canvas as unknown as HTMLImageElement, {
      frameWidth: 16,
      frameHeight: 16,
    })
  }

  private createNPCSpritesheet() {
    // NPC 색상 팔레트
    const npcColors = [
      '#f472b6', // pink - about
      '#60a5fa', // blue - career
      '#fbbf24', // yellow - project
      '#a78bfa', // purple - live
      '#fb923c', // orange - contact
      '#34d399', // emerald
      '#f87171', // red
      '#38bdf8', // sky
      '#c084fc', // violet
      '#facc15', // amber
      '#2dd4bf', // teal
      '#fb7185', // rose
      '#818cf8', // indigo
      '#a3e635', // lime
      '#e879f9', // fuchsia
    ]

    npcColors.forEach((color, i) => {
      const canvas = document.createElement('canvas')
      canvas.width = 32 // 2 frames (idle anim)
      canvas.height = 16
      const ctx = canvas.getContext('2d')!

      for (let frame = 0; frame < 2; frame++) {
        this.drawPixelCharacter(ctx, frame * 16, 0, color, '#1a1a2e', 0, frame)
      }

      this.textures.addSpriteSheet(`npc-${i}`, canvas as unknown as HTMLImageElement, {
        frameWidth: 16,
        frameHeight: 16,
      })
    })
  }

  private drawPixelCharacter(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    mainColor: string,
    bgColor: string,
    direction: number,
    frame: number,
  ) {
    // 픽셀 캐릭터 그리기 (16x16)
    const px = (px_x: number, px_y: number, color: string) => {
      ctx.fillStyle = color
      ctx.fillRect(x + px_x, y + px_y, 1, 1)
    }

    // 머리 (상단)
    const skinColor = '#fcd5b4'
    const hairColor = mainColor

    // 머리카락
    for (let i = 5; i <= 10; i++) px(i, 1, hairColor)
    for (let i = 4; i <= 11; i++) px(i, 2, hairColor)
    for (let i = 4; i <= 11; i++) px(i, 3, hairColor)

    // 얼굴
    for (let i = 5; i <= 10; i++) px(i, 4, skinColor)
    for (let i = 5; i <= 10; i++) px(i, 5, skinColor)
    for (let i = 5; i <= 10; i++) px(i, 6, skinColor)

    // 눈
    if (direction === 0) {
      // down - 정면
      px(6, 5, '#1a1a2e')
      px(9, 5, '#1a1a2e')
    } else if (direction === 3) {
      // up - 뒷모습
      for (let i = 5; i <= 10; i++) px(i, 4, hairColor)
      for (let i = 5; i <= 10; i++) px(i, 5, hairColor)
    } else if (direction === 1) {
      // left
      px(6, 5, '#1a1a2e')
    } else {
      // right
      px(9, 5, '#1a1a2e')
    }

    // 몸통 (셔츠)
    for (let i = 5; i <= 10; i++) px(i, 7, mainColor)
    for (let i = 5; i <= 10; i++) px(i, 8, mainColor)
    for (let i = 5; i <= 10; i++) px(i, 9, mainColor)
    for (let i = 5; i <= 10; i++) px(i, 10, mainColor)

    // 팔
    px(4, 8, skinColor)
    px(4, 9, skinColor)
    px(11, 8, skinColor)
    px(11, 9, skinColor)

    // 바지
    const pantsColor = '#3b5998'
    for (let i = 5; i <= 10; i++) px(i, 11, pantsColor)
    for (let i = 5; i <= 10; i++) px(i, 12, pantsColor)

    // 다리/발 (걷기 애니메이션)
    const shoeColor = '#8B4513'
    if (frame === 0 || frame === 2) {
      // 정지/기본
      for (let i = 5; i <= 7; i++) px(i, 13, shoeColor)
      for (let i = 8; i <= 10; i++) px(i, 13, shoeColor)
    } else if (frame === 1) {
      // 왼발 앞으로
      for (let i = 4; i <= 6; i++) px(i, 13, shoeColor)
      for (let i = 8; i <= 10; i++) px(i, 13, shoeColor)
    } else {
      // 오른발 앞으로
      for (let i = 5; i <= 7; i++) px(i, 13, shoeColor)
      for (let i = 9; i <= 11; i++) px(i, 13, shoeColor)
    }
  }

  private createAnimations() {
    // 플레이어 애니메이션
    const directions = ['down', 'left', 'right', 'up']
    directions.forEach((dir, row) => {
      this.anims.create({
        key: `walk-${dir}`,
        frames: this.anims.generateFrameNumbers('player', {
          start: row * 4,
          end: row * 4 + 3,
        }),
        frameRate: 8,
        repeat: -1,
      })
      this.anims.create({
        key: `idle-${dir}`,
        frames: [{ key: 'player', frame: row * 4 }],
        frameRate: 1,
      })
    })

    // NPC idle 애니메이션
    for (let i = 0; i < 15; i++) {
      this.anims.create({
        key: `npc-${i}-idle`,
        frames: this.anims.generateFrameNumbers(`npc-${i}`, {
          start: 0,
          end: 1,
        }),
        frameRate: 2,
        repeat: -1,
      })
    }
  }
}
