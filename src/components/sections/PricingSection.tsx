import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Check, Lock, Zap, Sparkles, Star, Sparkle } from 'lucide-react'
import AnimatedReveal from '../ui/AnimatedReveal'
import Tilt3DCard from '../ui/Tilt3DCard'
import Button from '../ui/Button'

interface PlanFeature {
  text: string
  included: boolean
  premium?: boolean
}

const plans: {
  name: string
  price: string
  period: string
  description: string
  borderClass: string
  badge?: string
  features: PlanFeature[]
  cta: string
  ctaVariant: 'primary' | 'secondary' | 'ghost' | 'dark'
  highlighted: boolean
}[] = [
  {
    name: 'Starter',
    price: 'Free',
    period: 'forever',
    description: 'Perfect for getting started',
    borderClass: 'border border-border/60',
    features: [
      { text: 'Basic training library', included: true },
      { text: 'Manual progress tracking', included: true },
      { text: 'Community forum access', included: true },
      { text: 'AI Coach Integration', included: false },
    ],
    cta: 'Start Free',
    ctaVariant: 'secondary' as const,
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$9.99',
    period: '/month',
    description: 'For serious athletes',
    borderClass: 'border-2 border-accent shadow-[0_8px_40px_rgba(124,58,237,0.12)]',
    badge: 'Most Popular',
    features: [
      { text: 'Adaptive AI Workouts', included: true },
      { text: 'Biometric Data Sync', included: true },
      { text: 'Nutrition AI Planner', included: true },
      { text: 'No advertisements', included: true },
    ],
    cta: 'Get Pro Access',
    ctaVariant: 'primary' as const,
    highlighted: true,
  },
  {
    name: 'Elite',
    price: '$19.99',
    period: '/month',
    description: 'Maximum performance',
    borderClass: 'border border-border/60',
    features: [
      { text: 'Everything in Pro', included: true },
      { text: 'Personal AI Coach 24/7', included: true, premium: true },
      { text: 'Video form analysis', included: true },
      { text: 'Early access to beta', included: true },
    ],
    cta: 'Go Elite',
    ctaVariant: 'dark' as const,
    highlighted: false,
  },
]

export default function PricingSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const headerY = useTransform(scrollYProgress, [0, 0.3], [50, 0])
  const sparkleY = useTransform(scrollYProgress, [0, 1], [40, -70])

  return (
    <section id="pricing" ref={sectionRef} className="py-28 md:py-36 px-6 relative overflow-hidden">
      {/* Subtle bg */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg via-surface-elevated/20 to-bg pointer-events-none" />

      {/* Sparkle decorations */}
      <motion.div style={{ y: sparkleY }} className="absolute top-24 right-20 pointer-events-none">
        <Star className="w-5 h-5 text-amber-300/30 fill-amber-300/30" />
      </motion.div>
      <motion.div style={{ y: useTransform(scrollYProgress, [0, 1], [-30, 40]) }} className="absolute bottom-40 left-16 pointer-events-none">
        <Sparkle className="w-7 h-7 text-accent/10" />
      </motion.div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <motion.div style={{ y: headerY }}>
          <AnimatedReveal>
            <div className="text-center mb-16 max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-1.5 bg-accent-muted text-accent px-3 py-1.5 rounded-full text-xs font-semibold mb-6">
                <Sparkles className="w-3 h-3" />
                Pricing
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-headline font-black tracking-tight text-text-primary leading-tight">
                Simple,{' '}
                <span className="text-accent">transparent</span>{' '}
                pricing
              </h2>
              <p className="mt-6 text-lg text-text-secondary leading-relaxed">
                Choose the plan that fits your training goals. Cancel anytime.
              </p>
            </div>
          </AnimatedReveal>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch" style={{ perspective: '1200px' }}>
          {plans.map((plan, index) => (
            <AnimatedReveal key={plan.name} delay={index * 0.1}>
              <Tilt3DCard
                maxTilt={plan.highlighted ? 6 : 5}
                scale={1.01}
                className={`h-full ${plan.highlighted ? 'md:-mt-4 md:mb-4' : ''}`}
              >
                <div className={`flex flex-col p-7 rounded-[20px] bg-white ${plan.borderClass} relative h-full`}>
                  {/* Badge */}
                  {plan.badge && (
                    <motion.div
                      initial={{ y: -10, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4, type: 'spring' }}
                      className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-white text-[10px] font-bold px-4 py-1.5 rounded-full shadow-[0_4px_15px_rgba(124,58,237,0.3)]"
                    >
                      {plan.badge}
                    </motion.div>
                  )}

                  <div className={`mb-6 ${plan.badge ? 'pt-2' : ''}`}>
                    <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">
                      {plan.name}
                    </h3>
                    <div className="flex items-baseline gap-1">
                      <motion.span
                        className="text-4xl font-headline font-black text-text-primary"
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + index * 0.08 }}
                      >
                        {plan.price}
                      </motion.span>
                      <span className="text-text-muted text-sm">
                        {plan.period}
                      </span>
                    </div>
                    <p className="text-text-muted text-sm mt-2">{plan.description}</p>
                  </div>

                  <ul className="flex-grow space-y-3.5 mb-8">
                    {plan.features.map((f, fIndex) => (
                      <motion.li
                        key={f.text}
                        className="flex items-center gap-2.5"
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + fIndex * 0.06 + index * 0.08 }}
                      >
                        {f.included ? (
                          f.premium ? (
                            <div className="w-5 h-5 rounded-full bg-amber-50 flex items-center justify-center flex-shrink-0">
                              <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                            </div>
                          ) : (
                            <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                              <Check className="w-3 h-3 text-emerald-500" />
                            </div>
                          )
                        ) : (
                          <div className="w-5 h-5 rounded-full bg-gray-50 flex items-center justify-center flex-shrink-0">
                            <Lock className="w-3 h-3 text-gray-300" />
                          </div>
                        )}
                        <span className={`text-sm ${f.included ? 'text-text-primary' : 'text-text-muted'}`}>
                          {f.text}
                        </span>
                      </motion.li>
                    ))}
                  </ul>

                  <Button
                    variant={plan.ctaVariant}
                    size="md"
                    className="w-full justify-center"
                  >
                    {plan.highlighted && <Zap className="w-4 h-4" />}
                    {plan.cta}
                  </Button>
                </div>
              </Tilt3DCard>
            </AnimatedReveal>
          ))}
        </div>

        {/* Trust line */}
        <AnimatedReveal delay={0.3}>
          <p className="text-center text-text-muted text-sm mt-12">
            No credit card required for Starter plan. Cancel Pro or Elite anytime.
          </p>
        </AnimatedReveal>
      </div>
    </section>
  )
}
