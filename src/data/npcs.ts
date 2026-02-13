import type { NPCData } from '@/types/npc'

export const npcs: NPCData[] = [
  // === 자기소개 (상단 중앙) ===
  {
    id: 'about-me',
    name: '자기소개',
    type: 'about',
    spriteKey: 'npc-0',
    position: { x: 20, y: 6 },
    interactionRadius: 64,
    dialogue: [
      { speaker: '게리', text: '안녕! 나는 풀스택 개발자 게리야.' },
      {
        speaker: '게리',
        text: '나에 대해 더 알고 싶어?',
        options: [
          { label: '자기소개 보기', action: 'show-about' },
          { label: '둘러볼게', action: 'close' },
        ],
      },
    ],
  },

  // === 이력서 (좌측) ===
  {
    id: 'career',
    name: '이력서',
    type: 'career',
    spriteKey: 'npc-1',
    position: { x: 10, y: 12 },
    interactionRadius: 64,
    dialogue: [
      { speaker: '이력서 요정', text: '게리의 경력과 기술 스택이 궁금하니?' },
      {
        speaker: '이력서 요정',
        text: '이력서를 보여줄까?',
        options: [
          { label: '이력서 보기', action: 'show-career' },
          { label: '다음에', action: 'close' },
        ],
      },
    ],
  },

  // === 포트폴리오 (우측) ===
  {
    id: 'portfolio',
    name: '포트폴리오',
    type: 'portfolio',
    spriteKey: 'npc-2',
    position: { x: 30, y: 12 },
    interactionRadius: 64,
    dialogue: [
      { speaker: '포트폴리오 요정', text: '게리가 만든 11개의 프로젝트가 있어!' },
      {
        speaker: '포트폴리오 요정',
        text: '포트폴리오를 볼래?',
        options: [
          { label: '포트폴리오 보기', action: 'show-portfolio' },
          { label: '다음에', action: 'close' },
        ],
      },
    ],
  },

  // === 라이브 서비스 (좌하단) ===
  {
    id: 'live-service',
    name: '라이브 서비스',
    type: 'live-service',
    spriteKey: 'npc-3',
    position: { x: 10, y: 18 },
    interactionRadius: 64,
    dialogue: [
      { speaker: '서비스 안내원', text: '실제로 운영 중인 서비스를 보여줄게!' },
      {
        speaker: '서비스 안내원',
        text: '어떤 서비스를 볼래?',
        options: [
          { label: '서비스 상태', action: 'show-live', liveUrl: 'https://service-status.gary-world.app', liveTitle: '서비스 상태 대시보드' },
          { label: 'PalmJob', action: 'show-live', liveUrl: 'https://palm.gary-world.app', liveTitle: 'PalmJob' },
          { label: 'Stylesketch', action: 'show-live', liveUrl: 'https://stylesketch.gary-world.app', liveTitle: 'Stylesketch' },
          { label: '다음에', action: 'close' },
        ],
      },
    ],
  },

  // === 연락처 (우하단) ===
  {
    id: 'contact',
    name: '연락처',
    type: 'contact',
    spriteKey: 'npc-4',
    position: { x: 30, y: 18 },
    interactionRadius: 64,
    dialogue: [
      { speaker: '우체부', text: '게리에게 연락하고 싶니?' },
      {
        speaker: '우체부',
        text: '연락처를 보여줄까?',
        options: [
          { label: '연락처 보기', action: 'show-contact' },
          { label: '괜찮아', action: 'close' },
        ],
      },
    ],
  },
]
