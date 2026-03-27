import { useRef, useState, useCallback } from 'react'

interface TiltState {
  rotateX: number
  rotateY: number
  scale: number
}

interface Use3DTiltOptions {
  maxTilt?: number
  scale?: number
  speed?: number
}

export function use3DTilt({
  maxTilt = 15,
  scale = 1.02,
  speed = 400,
}: Use3DTiltOptions = {}) {
  const ref = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState<TiltState>({ rotateX: 0, rotateY: 0, scale: 1 })

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!ref.current) return
      const rect = ref.current.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width
      const y = (e.clientY - rect.top) / rect.height
      const rotateX = (0.5 - y) * maxTilt
      const rotateY = (x - 0.5) * maxTilt
      setTilt({ rotateX, rotateY, scale })
    },
    [maxTilt, scale]
  )

  const handleMouseLeave = useCallback(() => {
    setTilt({ rotateX: 0, rotateY: 0, scale: 1 })
  }, [])

  const style: React.CSSProperties = {
    transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale3d(${tilt.scale}, ${tilt.scale}, ${tilt.scale})`,
    transition: `transform ${speed}ms cubic-bezier(0.03, 0.98, 0.52, 0.99)`,
    transformStyle: 'preserve-3d',
  }

  return {
    ref,
    style,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
  }
}
