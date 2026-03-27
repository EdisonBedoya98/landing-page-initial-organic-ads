import { motion } from 'motion/react'
import { Sparkle } from 'lucide-react'

const sparkles = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  size: Math.random() * 16 + 10,
  x: Math.random() * 100,
  y: Math.random() * 100,
  duration: Math.random() * 8 + 6,
  delay: Math.random() * 4,
  rotation: Math.random() * 360,
}))

export default function FloatingSparkles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {sparkles.map((s) => (
        <motion.div
          key={s.id}
          className="absolute text-accent/15"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
          }}
          animate={{
            y: [0, -20, 0, 15, 0],
            rotate: [s.rotation, s.rotation + 90, s.rotation + 180, s.rotation + 270, s.rotation + 360],
            scale: [1, 1.2, 0.9, 1.1, 1],
            opacity: [0.15, 0.3, 0.15, 0.25, 0.15],
          }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <Sparkle style={{ width: s.size, height: s.size }} />
        </motion.div>
      ))}
    </div>
  )
}
