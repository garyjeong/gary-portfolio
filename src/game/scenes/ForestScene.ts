import Phaser from 'phaser'
import { Player } from '@/game/entities/Player'
import { NPC } from '@/game/entities/NPC'
import { npcs as npcData } from '@/data/npcs'
import EventBus from '@/game/EventBus'
import { soundSystem } from '@/game/systems/SoundSystem'

export default class ForestScene extends Phaser.Scene {
  player!: Player
  npcs: NPC[] = []
  cursors!: Phaser.Types.Input.Keyboard.CursorKeys
  nearbyNpc: NPC | null = null
  interactionIndicator!: Phaser.GameObjects.Text
  frozen = false
  private footstepTimer = 0
  private tutorialText: Phaser.GameObjects.Text | null = null

  // 맵 설정
  private readonly MAP_WIDTH = 40
  private readonly MAP_HEIGHT = 30
  private readonly TILE_SIZE = 16

  constructor() {
    super('ForestScene')
  }

  create() {
    // 플레이어를 먼저 생성 (맵 충돌에 필요) - 중앙에서 시작
    const playerX = this.MAP_WIDTH * this.TILE_SIZE / 2
    const playerY = this.MAP_HEIGHT * this.TILE_SIZE / 2
    this.player = new Player(this, playerX, playerY)

    // 프로시저럴 맵 생성 (충돌 설정 포함)
    this.createForestMap()

    // NPC 생성
    this.createNPCs()

    // 존 라벨 표시
    this.createZoneLabels()

    // 입력 설정
    this.cursors = this.input.keyboard!.createCursorKeys()

    // 카메라 설정
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1)
    this.cameras.main.setBounds(0, 0, this.MAP_WIDTH * this.TILE_SIZE, this.MAP_HEIGHT * this.TILE_SIZE)

    // 페이드 인
    this.cameras.main.fadeIn(800, 0, 0, 0)

    // 상호작용 인디케이터
    this.interactionIndicator = this.add.text(0, 0, '[ Space 대화 ]', {
      fontSize: '11px',
      color: '#4ade80',
      backgroundColor: '#000000cc',
      padding: { x: 6, y: 3 },
      fontFamily: 'Galmuri9, monospace',
      stroke: '#000000',
      strokeThickness: 1,
    })
    this.interactionIndicator.setOrigin(0.5, 1)
    this.interactionIndicator.setDepth(100)
    this.interactionIndicator.setVisible(false)

    // 튜토리얼 힌트 (3초 후 사라짐)
    this.tutorialText = this.add.text(
      this.cameras.main.width / 2,
      20,
      '방향키로 이동 | NPC에게 다가가 Space로 대화',
      {
        fontSize: '11px',
        color: '#ffffff',
        backgroundColor: '#000000aa',
        padding: { x: 10, y: 5 },
        fontFamily: 'Galmuri9, monospace',
        stroke: '#000000',
        strokeThickness: 1,
      },
    )
    this.tutorialText.setOrigin(0.5, 0)
    this.tutorialText.setScrollFactor(0)
    this.tutorialText.setDepth(100)

    this.time.delayedCall(5000, () => {
      if (this.tutorialText) {
        this.tweens.add({
          targets: this.tutorialText,
          alpha: 0,
          duration: 1000,
          onComplete: () => {
            this.tutorialText?.destroy()
            this.tutorialText = null
          },
        })
      }
    })

    // Space키 상호작용
    this.input.keyboard!.on('keydown-SPACE', () => {
      if (this.nearbyNpc && !this.frozen) {
        this.frozen = true
        soundSystem.playInteract()
        EventBus.emit('npc-interact', {
          npcId: this.nearbyNpc.npcData.id,
          npcType: this.nearbyNpc.npcData.type,
        })
        EventBus.emit('player-frozen', true)
      }
    })

    // 모바일 A 버튼
    EventBus.on('mobile-action', () => {
      if (this.nearbyNpc && !this.frozen) {
        this.frozen = true
        soundSystem.playInteract()
        EventBus.emit('npc-interact', {
          npcId: this.nearbyNpc.npcData.id,
          npcType: this.nearbyNpc.npcData.type,
        })
        EventBus.emit('player-frozen', true)
      }
    })

    // React에서 대화 종료 이벤트
    EventBus.on('close-dialogue', () => {
      this.frozen = false
      EventBus.emit('player-frozen', false)
    })

    EventBus.on('close-window', () => {
      this.frozen = false
      EventBus.emit('player-frozen', false)
    })

    // 모바일 조이스틱 수신
    EventBus.on('mobile-move', (data: { dx: number; dy: number }) => {
      this.mobileInput = data
    })

    // 사운드 토글 (M키)
    this.input.keyboard!.on('keydown-M', () => {
      soundSystem.toggle()
    })

    EventBus.emit('scene-ready', this)
  }

  private mobileInput = { dx: 0, dy: 0 }

  update(_time: number, delta: number) {
    if (this.frozen) {
      this.player.setVelocity(0, 0)
      return
    }

    // 플레이어 이동
    const speed = 100
    let vx = 0
    let vy = 0

    if (this.cursors.left.isDown) vx = -1
    if (this.cursors.right.isDown) vx = 1
    if (this.cursors.up.isDown) vy = -1
    if (this.cursors.down.isDown) vy = 1

    // 모바일 조이스틱 입력
    if (this.mobileInput.dx !== 0 || this.mobileInput.dy !== 0) {
      vx = this.mobileInput.dx
      vy = this.mobileInput.dy
    }

    this.player.move(vx, vy, speed)

    // 걸음 소리
    if (vx !== 0 || vy !== 0) {
      this.footstepTimer += delta
      if (this.footstepTimer > 300) {
        soundSystem.playFootstep()
        this.footstepTimer = 0
      }
    } else {
      this.footstepTimer = 0
    }

    // NPC 근접 감지
    this.checkNPCProximity()
  }

  private checkNPCProximity() {
    let closestNpc: NPC | null = null
    let closestDist = Infinity

    for (const npc of this.npcs) {
      const dist = Phaser.Math.Distance.Between(
        this.player.x,
        this.player.y,
        npc.x,
        npc.y,
      )
      if (dist < npc.npcData.interactionRadius && dist < closestDist) {
        closestNpc = npc
        closestDist = dist
      }
    }

    if (closestNpc !== this.nearbyNpc) {
      this.nearbyNpc = closestNpc
      if (closestNpc) {
        this.interactionIndicator.setVisible(true)
        EventBus.emit('npc-nearby', { npcId: closestNpc.npcData.id, nearby: true })
      } else {
        this.interactionIndicator.setVisible(false)
      }
    }

    if (this.nearbyNpc) {
      this.interactionIndicator.setPosition(
        this.nearbyNpc.x,
        this.nearbyNpc.y - 16,
      )
    }
  }

  private createZoneLabels() {
    // 5개 카테고리 NPC만 있으므로 존 라벨 불필요
  }

  private createNPCs() {
    npcData.forEach((data, index) => {
      const npc = new NPC(this, data, index)
      this.npcs.push(npc)
    })
  }

  private createForestMap() {
    const width = this.MAP_WIDTH
    const height = this.MAP_HEIGHT
    const ts = this.TILE_SIZE

    // 잔디 배경
    const grassColors = [0x3a7d44, 0x3d8b4c, 0x358040, 0x408f50]
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const color = grassColors[Math.floor(Math.random() * grassColors.length)]
        const rect = this.add.rectangle(
          x * ts + ts / 2,
          y * ts + ts / 2,
          ts,
          ts,
          color,
        )
        rect.setDepth(0)
      }
    }

    // 돌길 (중앙 십자형)
    const pathColor = 0x8B7355
    const pathBorderColor = 0x6B5B45
    const centerX = Math.floor(width / 2)
    const centerY = Math.floor(height / 2)

    // 세로 길
    for (let y = 3; y < height - 3; y++) {
      for (let dx = -1; dx <= 1; dx++) {
        const x = centerX + dx
        const color = dx === 0 ? pathColor : pathBorderColor
        this.add.rectangle(x * ts + ts / 2, y * ts + ts / 2, ts, ts, color).setDepth(1)
      }
    }

    // 가로 길
    for (let x = 3; x < width - 3; x++) {
      for (let dy = -1; dy <= 1; dy++) {
        const yPos = centerY + dy
        const color = dy === 0 ? pathColor : pathBorderColor
        this.add.rectangle(x * ts + ts / 2, yPos * ts + ts / 2, ts, ts, color).setDepth(1)
      }
    }

    // 꽃 데코
    const flowerColors = [0xff69b4, 0xffff00, 0xff4500, 0x87ceeb, 0xffa500]
    for (let i = 0; i < 60; i++) {
      const fx = Phaser.Math.Between(2, width - 3) * ts + Phaser.Math.Between(0, ts)
      const fy = Phaser.Math.Between(2, height - 3) * ts + Phaser.Math.Between(0, ts)
      const color = flowerColors[Math.floor(Math.random() * flowerColors.length)]
      this.add.circle(fx, fy, 2, color).setDepth(2)
    }

    // 나무 배치 (경계선)
    this.createTrees(width, height, ts)

    // 연못 (우하단 코너 근처)
    this.createPond(30 * ts, 22 * ts, ts)

    // 월드 경계
    this.physics.world.setBounds(0, 0, width * ts, height * ts)
  }

  private createTrees(width: number, height: number, ts: number) {
    const treePositions: { x: number; y: number }[] = []

    // 경계 나무
    for (let x = 0; x < width; x++) {
      if (Math.random() > 0.3) treePositions.push({ x, y: 0 })
      if (Math.random() > 0.3) treePositions.push({ x, y: 1 })
      if (Math.random() > 0.3) treePositions.push({ x, y: height - 1 })
      if (Math.random() > 0.3) treePositions.push({ x, y: height - 2 })
    }
    for (let y = 0; y < height; y++) {
      if (Math.random() > 0.3) treePositions.push({ x: 0, y })
      if (Math.random() > 0.3) treePositions.push({ x: 1, y })
      if (Math.random() > 0.3) treePositions.push({ x: width - 1, y })
      if (Math.random() > 0.3) treePositions.push({ x: width - 2, y })
    }

    // 장식 나무 (내부에 랜덤 배치, NPC 영역 피함)
    for (let i = 0; i < 30; i++) {
      const tx = Phaser.Math.Between(3, width - 4)
      const ty = Phaser.Math.Between(3, height - 4)
      // 중앙 통로와 NPC 영역 피함
      const nearCenterX = Math.abs(tx - width / 2) < 5
      const nearCenterY = Math.abs(ty - height / 2) < 5
      if (!nearCenterX && !nearCenterY) {
        treePositions.push({ x: tx, y: ty })
      }
    }

    treePositions.forEach(({ x, y }) => {
      // 나무 몸통
      const trunkColor = 0x8B4513
      const trunkX = x * ts + ts / 2
      const trunkY = y * ts + ts / 2 + 4
      this.add.rectangle(trunkX, trunkY, 4, 8, trunkColor).setDepth(3)

      // 나무 잎
      const leafColor = 0x228B22
      const leafDarkColor = 0x006400
      this.add.circle(trunkX, y * ts + ts / 2 - 4, 7, leafColor).setDepth(5)
      this.add.circle(trunkX - 2, y * ts + ts / 2 - 6, 5, leafDarkColor).setDepth(4)

      // 충돌 바디
      const body = this.physics.add.staticBody(x * ts + 2, y * ts + 4, ts - 4, ts - 4)
      this.physics.add.collider(this.player, body)
    })
  }

  private createPond(px: number, py: number, ts: number) {
    const pondColor = 0x4169E1
    const pondLightColor = 0x6495ED

    // 연못 타일
    for (let dx = 0; dx < 4; dx++) {
      for (let dy = 0; dy < 3; dy++) {
        const color = (dx + dy) % 2 === 0 ? pondColor : pondLightColor
        this.add.rectangle(px + dx * ts + ts / 2, py + dy * ts + ts / 2, ts, ts, color).setDepth(1)

        // 연못 충돌
        const body = this.physics.add.staticBody(px + dx * ts, py + dy * ts, ts, ts)
        this.physics.add.collider(this.player, body)
      }
    }
  }
}
