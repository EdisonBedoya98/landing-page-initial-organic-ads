import { useRef, useEffect, useCallback } from 'react'

export function useInfiniteScroll(speed = 0.5) {
  const trackRef = useRef<HTMLDivElement>(null)
  const positionRef = useRef(0)
  const pausedRef = useRef(false)
  const rafRef = useRef<number>(0)

  const animate = useCallback(() => {
    if (!trackRef.current) return

    if (!pausedRef.current) {
      positionRef.current -= speed
      const halfWidth = trackRef.current.scrollWidth / 3
      if (Math.abs(positionRef.current) >= halfWidth) {
        positionRef.current = 0
      }
      trackRef.current.style.transform = `translateX(${positionRef.current}px)`
    }

    rafRef.current = requestAnimationFrame(animate)
  }, [speed])

  useEffect(() => {
    rafRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafRef.current)
  }, [animate])

  const pause = useCallback(() => { pausedRef.current = true }, [])
  const resume = useCallback(() => { pausedRef.current = false }, [])

  return { trackRef, pause, resume }
}
