import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import {
  Brain,
  Video,
  Moon,
  BarChart3,
  Mic,
  Users,
  Sparkle,
} from 'lucide-react'
import AnimatedReveal from '../ui/AnimatedReveal'
import Tilt3DCard from '../ui/Tilt3DCard'

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Plans',
    description: 'Adaptive algorithms that evolve with you. Every set is analyzed to optimize your training load.',
    color: 'bg-violet-50 text-violet-500',
  },
  {
    icon: Video,
    title: 'Real-Time Form Check',
    description: 'Computer vision corrects your form instantly through your device camera.',
    color: 'bg-blue-50 text-blue-500',
  },
  {
    icon: Moon,
    title: 'Smart Recovery',
    description: 'AI predicts optimal rest by analyzing sleep, HRV, and workout intensity.',
    color: 'bg-indigo-50 text-indigo-500',
  },
  {
    icon: BarChart3,
    title: 'Progress Analytics',
    description: 'Deep insights with high-fidelity visualizations. Track gains across every muscle group.',
    color: 'bg-emerald-50 text-emerald-500',
  },
  {
    icon: Mic,
    title: 'Voice Coaching',
    description: 'Real-time audio guidance during high-intensity intervals to keep you focused.',
    color: 'bg-amber-50 text-amber-500',
  },
  {
    icon: Users,
    title: 'Community Challenges',
    description: 'Compete with friends on global leaderboards. Earn exclusive digital badges.',
    color: 'bg-rose-50 text-rose-500',
  },
]

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const headerY = useTransform(scrollYProgress, [0, 0.4], [50, 0])
  const sparkleY = useTransform(scrollYProgress, [0, 1], [40, -80])

  return (
    <section id="features" ref={sectionRef} className="py-28 md:py-36 px-6 relative overflow-hidden">
      {/* Subtle bg gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg via-surface-elevated/30 to-bg pointer-events-none" />

      {/* Floating sparkle decorations */}
      <motion.div style={{ y: sparkleY }} className="absolute top-20 right-16 pointer-events-none">
        <Sparkle className="w-6 h-6 text-accent/20" />
      </motion.div>
      <motion.div style={{ y: useTransform(scrollYProgress, [0, 1], [-20, 60]) }} className="absolute bottom-32 left-12 pointer-events-none">
        <Sparkle className="w-5 h-5 text-amber-300/30" />
      </motion.div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div style={{ y: headerY }}>
          <AnimatedReveal>
            <div className="text-center mb-20 max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-1.5 bg-accent-muted text-accent px-3 py-1.5 rounded-full text-xs font-semibold mb-6">
                <Sparkle className="w-3 h-3" />
                Features
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-headline font-black tracking-tight text-text-primary leading-tight">
                Everything you need to{' '}
                <span className="text-accent">train smarter</span>
              </h2>
              <p className="mt-6 text-lg text-text-secondary leading-relaxed">
                Precision-engineered tools for athletes who demand more from their training.
              </p>
            </div>
          </AnimatedReveal>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" style={{ perspective: '1200px' }}>
          {features.map((feature, index) => (
            <AnimatedReveal key={feature.title} delay={index * 0.08}>
              <Tilt3DCard maxTilt={8} scale={1.02} className="h-full">
                <div className="group bg-white p-7 rounded-[20px] border border-border/60 cursor-pointer transition-all duration-300 hover:shadow-[0_8px_40px_rgba(124,58,237,0.08)] hover:border-accent/20 h-full">
                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 ${feature.color}`}
                    style={{ transform: 'translateZ(25px)' }}
                  >
                    <feature.icon className="w-6 h-6" />
                  </div>

                  <h3
                    className="text-lg font-headline font-bold text-text-primary mb-2"
                    style={{ transform: 'translateZ(15px)' }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="text-text-secondary text-sm leading-relaxed"
                    style={{ transform: 'translateZ(8px)' }}
                  >
                    {feature.description}
                  </p>
                </div>
              </Tilt3DCard>
            </AnimatedReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
