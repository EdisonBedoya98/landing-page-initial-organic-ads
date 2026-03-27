import { use3DTilt } from '../../hooks/use3DTilt'

interface Tilt3DCardProps {
  children: React.ReactNode
  className?: string
  maxTilt?: number
  scale?: number
  glareEnabled?: boolean
}

export default function Tilt3DCard({
  children,
  className = '',
  maxTilt = 12,
  scale = 1.02,
  glareEnabled = true,
}: Tilt3DCardProps) {
  const { ref, style, onMouseMove, onMouseLeave } = use3DTilt({ maxTilt, scale })

  return (
    <div
      ref={ref}
      style={style}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`relative ${className}`}
    >
      {children}
      {glareEnabled && (
        <div
          className="absolute inset-0 rounded-[inherit] pointer-events-none opacity-0 hover:opacity-100 transition-opacity duration-300"
          style={{
            background:
              'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 40%, transparent 60%, rgba(255,255,255,0.05) 100%)',
          }}
        />
      )}
    </div>
  )
}
