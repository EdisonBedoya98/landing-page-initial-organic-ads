import { Crown } from 'lucide-react'
import AnimatedReveal from '../ui/AnimatedReveal'
import Button from '../ui/Button'

export default function BespokeSection() {
  return (
    <section id="pricing" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <AnimatedReveal>
          <div className="relative rounded-[var(--radius-card)] overflow-hidden">
            {/* Gradient border glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-accent/20 via-purple-600/20 to-accent-warm/20 rounded-[var(--radius-card)]" />
            <div className="absolute inset-[1px] bg-surface rounded-[var(--radius-card)]" />

            {/* Content */}
            <div className="relative z-10 py-16 px-8 md:px-16 text-center">
              <div className="w-14 h-14 rounded-2xl bg-accent-warm/10 flex items-center justify-center mx-auto mb-8">
                <Crown className="w-7 h-7 text-accent-warm" />
              </div>

              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
                Unlock Your Full{' '}
                <span className="font-serif italic text-accent">Potential</span>
              </h2>

              <p className="text-text-secondary text-lg max-w-xl mx-auto mb-3">
                Pro plan with unlimited AI coaching, nutrition planning, and 1-on-1
                expert support.
              </p>

              <p className="text-text-muted text-sm mb-10">
                Starting at{' '}
                <span className="text-accent-warm font-semibold text-lg">$9.99</span>
                /mo
              </p>

              <Button variant="primary" size="lg" showArrow>
                Upgrade to Pro
              </Button>
            </div>
          </div>
        </AnimatedReveal>
      </div>
    </section>
  )
}
