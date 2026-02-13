import Phaser from 'phaser'
import type { NPCData } from '@/types/npc'

export class NPC extends Phaser.Physics.Arcade.Sprite {
  npcData: NPCData
  nameLabel: Phaser.GameObjects.Text

  constructor(scene: Phaser.Scene, data: NPCData, index: number) {
    const x = data.position.x * 16
    const y = data.position.y * 16

    super(scene, x, y, `npc-${index}`)

    this.npcData = data

    scene.add.existing(this)
    scene.physics.add.existing(this, true) // static body

    this.setScale(2)
    this.setDepth(10)

    // NPC 이름 라벨
    this.nameLabel = scene.add.text(x, y - 22, data.name, {
      fontSize: '10px',
      color: '#ffffff',
      backgroundColor: '#000000aa',
      padding: { x: 4, y: 2 },
      fontFamily: 'Galmuri9, monospace',
      stroke: '#000000',
      strokeThickness: 1,
    })
    this.nameLabel.setOrigin(0.5, 1)
    this.nameLabel.setDepth(11)

    // idle 애니메이션
    this.play(`npc-${index}-idle`)
  }
}
