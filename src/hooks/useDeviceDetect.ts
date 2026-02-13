import { useEffect } from 'react'
import { useGameStore } from '@/stores/gameStore'

export function useDeviceDetect() {
  const setMobile = useGameStore((s) => s.setMobile)

  useEffect(() => {
    const check = () => {
      const isMobile = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768
      setMobile(isMobile)
    }
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [setMobile])
}
