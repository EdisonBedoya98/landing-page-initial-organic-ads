import SectionHeading from '../ui/SectionHeading'
import AnimatedReveal from '../ui/AnimatedReveal'
import { onboardingSteps } from '../../data/onboardingSteps'

export default function OnboardingFlow() {
  return (
    <section id="how-it-works" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="How It Works"
          accentWord="Works"
          subtitle="Three simple steps to start training with AI."
        />

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {/* Connecting line (desktop only) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px bg-border" />

          {onboardingSteps.map((step, index) => (
            <AnimatedReveal key={step.number} delay={index * 0.2}>
              <div className="relative text-center">
                {/* Number badge */}
                <div className="w-24 h-24 rounded-full border-2 border-accent/30 bg-surface-elevated flex items-center justify-center mx-auto mb-6 relative z-10">
                  <span className="text-2xl font-bold text-accent">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            </AnimatedReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
