import { Dumbbell, Zap, Leaf, Footprints, ArrowRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import AnimatedReveal from '../ui/AnimatedReveal'

const iconMap: Record<string, React.ElementType> = {
  dumbbell: Dumbbell,
  zap: Zap,
  leaf: Leaf,
  footprints: Footprints,
}

import { useCases } from '../../data/useCases'

export default function UseCaseCards() {
  return (
    <section id="workouts" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="Train Your Way"
          accentWord="Your Way"
          subtitle="Four training modes, each powered by AI that learns how you move."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {useCases.map((item, index) => {
            const Icon = iconMap[item.icon] || Dumbbell
            return (
              <AnimatedReveal key={item.title} delay={index * 0.1}>
                <div className="group bg-surface-elevated rounded-[var(--radius-card)] p-8 border border-border hover:border-accent/30 transition-colors duration-300">
                  <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-accent text-sm font-medium no-underline group-hover:gap-3 transition-all duration-200"
                  >
                    Explore
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </div>
              </AnimatedReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
