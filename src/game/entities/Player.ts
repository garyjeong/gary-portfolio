import Phaser from 'phaser'
import type { Direction } from '@/types/game'

export class Player extends Phaser.Physics.Arcade.Sprite {
  lastDirection: Direction = 'down'
  private indicator!: Phaser.GameObjects.Graphics
  private shadow!: Phaser.GameObjects.Ellipse

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, 'player')

    scene.add.existing(this)
    scene.physics.add.existing(this)

    this.setCollideWorldBounds(true)
    this.setScale(2) // 16px -> 32px 표시 크기
    this.setDepth(10)

    // 물리 바디 설정
    const body = this.body as Phaser.Physics.Arcade.Body
    body.setSize(12, 12)
    body.setOffset(2, 4)

    // 플레이어 그림자
    this.shadow = scene.add.ellipse(x, y + 14, 20, 8, 0x000000, 0.3)
    this.shadow.setDepth(9)

    // 플레이어 인디케이터 (머리 위 노란 화살표)
    this.indicator = scene.add.graphics()
    this.indicator.setDepth(100)
    this.indicator.fillStyle(0xffdd00, 1)
    this.indicator.fillTriangle(-6, 0, 6, 0, 0, 8)
    this.indicator.lineStyle(1, 0xffffff, 0.8)
    this.indicator.strokeTriangle(-6, 0, 6, 0, 0, 8)

    // 인디케이터 바운스 애니메이션
    scene.tweens.add({
      targets: this.indicator,
      y: '-=4',
      duration: 400,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    })

    this.play('idle-down')
  }

  preUpdate(time: number, delta: number) {
    super.preUpdate(time, delta)

    // 인디케이터와 그림자를 플레이어 위치에 맞춤
    this.indicator.setPosition(this.x, this.y - 26)
    this.shadow.setPosition(this.x, this.y + 14)
  }

  move(vx: number, vy: number, speed: number) {
    // 대각선 이동 정규화
    const len = Math.sqrt(vx * vx + vy * vy)
    if (len > 0) {
      const nvx = (vx / len) * speed
      const nvy = (vy / len) * speed
      this.setVelocity(nvx, nvy)

      // 주요 방향 결정
      if (Math.abs(vx) >= Math.abs(vy)) {
        this.lastDirection = vx < 0 ? 'left' : 'right'
      } else {
        this.lastDirection = vy < 0 ? 'up' : 'down'
      }
      this.play(`walk-${this.lastDirection}`, true)
    } else {
      this.setVelocity(0, 0)
      this.play(`idle-${this.lastDirection}`, true)
    }
  }
}
