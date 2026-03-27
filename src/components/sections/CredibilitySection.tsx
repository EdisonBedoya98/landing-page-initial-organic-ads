import { Users, Star, Flame, Brain } from 'lucide-react'
import AnimatedReveal from '../ui/AnimatedReveal'

const stats = [
  { icon: Users, label: '500K+ Active Users' },
  { icon: Star, label: '4.9 App Store Rating' },
  { icon: Flame, label: '10M+ Workouts Completed' },
  { icon: Brain, label: 'AI-Personalized Plans' },
]

export default function CredibilitySection() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <AnimatedReveal>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-border bg-surface-elevated/50 text-sm"
              >
                <stat.icon className="w-4 h-4 text-accent flex-shrink-0" />
                <span className="text-text-secondary whitespace-nowrap">{stat.label}</span>
              </div>
            ))}
          </div>
        </AnimatedReveal>
      </div>
    </section>
  )
}
