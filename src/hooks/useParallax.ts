import { useRef } from 'react'
import { useScroll, useTransform, type MotionValue } from 'motion/react'

interface ParallaxResult {
  ref: React.RefObject<HTMLDivElement | null>
  y: MotionValue<number>
  opacity?: MotionValue<number>
}

export function useParallax(speed: number = 0.3, withFade: boolean = false): ParallaxResult {
  const ref = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [speed * 100, speed * -100])
  const opacity = withFade
    ? useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
    : undefined

  return { ref, y, opacity }
}
