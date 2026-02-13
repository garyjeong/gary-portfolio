import Phaser from 'phaser'

export default class BootScene extends Phaser.Scene {
  private pressStartText!: Phaser.GameObjects.Text
  private canStart = false

  constructor() {
    super('BootScene')
  }

  create() {
    const w = this.cameras.main.width
    const h = this.cameras.main.height

    // 배경 그라데이션 효과 (밤하늘)
    this.add.rectangle(w / 2, h / 2, w, h, 0x0a0a1a)

    // 별 효과
    for (let i = 0; i < 50; i++) {
      const star = this.add.circle(
        Phaser.Math.Between(0, w),
        Phaser.Math.Between(0, h * 0.6),
        Phaser.Math.Between(1, 2),
        0xffffff,
        Phaser.Math.FloatBetween(0.3, 1),
      )
      this.tweens.add({
        targets: star,
        alpha: { from: star.alpha, to: 0.1 },
        duration: Phaser.Math.Between(1000, 3000),
        yoyo: true,
        repeat: -1,
      })
    }

    // 나무 실루엣 (하단)
    const treeColors = [0x0d1b0e, 0x0f200f, 0x112211]
    for (let i = 0; i < 20; i++) {
      const tx = Phaser.Math.Between(0, w)
      const ty = h - Phaser.Math.Between(20, 80)
      const color = treeColors[Phaser.Math.Between(0, 2)]
      this.add.circle(tx, ty - 10, Phaser.Math.Between(15, 30), color)
      this.add.rectangle(tx, ty + 5, 4, 15, 0x1a0f00)
    }

    // 잔디 바닥
    this.add.rectangle(w / 2, h - 10, w, 20, 0x1a3d1a)

    // 타이틀
    const titleText = this.add.text(w / 2, h * 0.25, "GARY'S\nPORTFOLIO", {
      fontSize: '32px',
      color: '#4ade80',
      fontFamily: 'Galmuri11, monospace',
      align: 'center',
      lineSpacing: 8,
      stroke: '#000000',
      strokeThickness: 4,
    })
    titleText.setOrigin(0.5, 0.5)

    // 부제
    const subText = this.add.text(w / 2, h * 0.45, 'Pixel RPG Adventure', {
      fontSize: '12px',
      color: '#60a5fa',
      fontFamily: 'Galmuri11, monospace',
      stroke: '#000000',
      strokeThickness: 2,
    })
    subText.setOrigin(0.5, 0.5)

    // 타이틀 플로팅 애니메이션
    this.tweens.add({
      targets: titleText,
      y: titleText.y - 5,
      duration: 2000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    })

    // 픽셀 캐릭터 미리보기 (중앙)
    this.drawTitleCharacter(w / 2, h * 0.6)

    // "Press Start" 텍스트
    this.pressStartText = this.add.text(w / 2, h * 0.78, 'SPACE 키를 눌러 시작', {
      fontSize: '11px',
      color: '#ffffff',
      fontFamily: 'Galmuri11, monospace',
      stroke: '#000000',
      strokeThickness: 2,
    })
    this.pressStartText.setOrigin(0.5, 0.5)

    // 깜빡임 효과
    this.tweens.add({
      targets: this.pressStartText,
      alpha: 0,
      duration: 600,
      yoyo: true,
      repeat: -1,
    })

    // 하단 크레딧
    this.add.text(w / 2, h * 0.92, 'Full-Stack Developer Portfolio', {
      fontSize: '8px',
      color: '#555577',
      fontFamily: 'Galmuri11, monospace',
    }).setOrigin(0.5, 0.5)

    // 1초 후 입력 활성화
    this.time.delayedCall(1000, () => {
      this.canStart = true
    })

    // 키 입력
    this.input.keyboard!.on('keydown-SPACE', () => this.startGame())
    this.input.keyboard!.on('keydown-ENTER', () => this.startGame())
    this.input.on('pointerdown', () => this.startGame())
  }

  private startGame() {
    if (!this.canStart) return
    this.canStart = false

    // 페이드 아웃 후 전환
    this.cameras.main.fadeOut(500, 0, 0, 0)
    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.scene.start('PreloadScene')
    })
  }

  private drawTitleCharacter(cx: number, cy: number) {
    // 간단한 픽셀 캐릭터 (CSS 대신 Phaser 그래픽)
    const g = this.add.graphics()
    const s = 3 // 픽셀 스케일

    const draw = (px: number, py: number, color: number) => {
      g.fillStyle(color)
      g.fillRect(cx + (px - 8) * s, cy + (py - 8) * s, s, s)
    }

    // 머리카락
    const hair = 0x4ade80
    for (let i = 5; i <= 10; i++) { draw(i, 1, hair); draw(i, 2, hair); draw(i, 3, hair) }
    for (let i = 4; i <= 11; i++) { draw(i, 2, hair) }

    // 얼굴
    const skin = 0xfcd5b4
    for (let i = 5; i <= 10; i++) { draw(i, 4, skin); draw(i, 5, skin); draw(i, 6, skin) }
    draw(6, 5, 0x1a1a2e) // 왼눈
    draw(9, 5, 0x1a1a2e) // 오른눈

    // 몸 (셔츠)
    const shirt = 0x4ade80
    for (let i = 5; i <= 10; i++) { draw(i, 7, shirt); draw(i, 8, shirt); draw(i, 9, shirt); draw(i, 10, shirt) }
    draw(4, 8, skin); draw(4, 9, skin); draw(11, 8, skin); draw(11, 9, skin)

    // 바지
    const pants = 0x3b5998
    for (let i = 5; i <= 10; i++) { draw(i, 11, pants); draw(i, 12, pants) }

    // 신발
    const shoes = 0x8B4513
    for (let i = 5; i <= 7; i++) draw(i, 13, shoes)
    for (let i = 8; i <= 10; i++) draw(i, 13, shoes)
  }
}
