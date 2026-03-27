import { Star } from 'lucide-react'
import { useInfiniteScroll } from '../../hooks/useInfiniteScroll'
import { featureLabels } from '../../data/features'
import AnimatedReveal from '../ui/AnimatedReveal'

export default function FeatureCarousel() {
  const { trackRef, pause, resume } = useInfiniteScroll(0.5)

  // Triple the labels for seamless looping
  const tripled = [...featureLabels, ...featureLabels, ...featureLabels]

  return (
    <section className="py-16 overflow-hidden">
      <AnimatedReveal>
        <div
          onMouseEnter={pause}
          onMouseLeave={resume}
          className="relative cursor-default"
        >
          {/* Left/Right fade masks */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-bg to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-bg to-transparent z-10 pointer-events-none" />

          <div
            ref={trackRef}
            className="flex items-center gap-8 whitespace-nowrap will-change-transform"
          >
            {tripled.map((label, index) => (
              <div
                key={`${label}-${index}`}
                className="flex items-center gap-8 select-none"
              >
                <span
                  className={`text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-text-muted/30 hover:text-accent/60 transition-colors duration-300 ${
                    index % 2 === 0 ? 'font-serif italic' : ''
                  }`}
                >
                  {label}
                </span>
                <Star className="w-3 h-3 text-accent/40 flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </AnimatedReveal>
    </section>
  )
}
