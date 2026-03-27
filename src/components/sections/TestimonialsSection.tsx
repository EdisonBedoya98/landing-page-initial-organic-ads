import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Star, Sparkle, Quote } from 'lucide-react'
import AnimatedReveal from '../ui/AnimatedReveal'
import Tilt3DCard from '../ui/Tilt3DCard'

const testimonials = [
  {
    quote:
      'The AI Coach adjusted my routine after a plateau that lasted months. Within weeks, my strength increased by 20% across all major lifts.',
    name: 'Marcus Thorne',
    result: 'Gained 15lbs muscle in 4 months',
    avatar: 'MT',
    avatarBg: 'bg-violet-100 text-violet-600',
  },
  {
    quote:
      "I've never felt more in control of my fitness. The precision of the training plans is unlike anything I've tried before.",
    name: 'Elena Rodriguez',
    result: 'Lost 30lbs in 3 months',
    avatar: 'ER',
    avatarBg: 'bg-emerald-100 text-emerald-600',
  },
  {
    quote:
      'As a competitive runner, the mobility and recovery insights have kept me injury-free for two full seasons.',
    name: 'James Chen',
    result: 'Reduced 5k time by 4 minutes',
    avatar: 'JC',
    avatarBg: 'bg-blue-100 text-blue-600',
  },
]

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const headerY = useTransform(scrollYProgress, [0, 0.4], [50, 0])
  const sparkleY = useTransform(scrollYProgress, [0, 1], [30, -60])

  return (
    <section id="testimonials" ref={sectionRef} className="py-28 md:py-36 px-6 relative overflow-hidden">
      {/* Decorative sparkles */}
      <motion.div style={{ y: sparkleY }} className="absolute top-16 left-20 pointer-events-none">
        <Star className="w-5 h-5 text-amber-300/40 fill-amber-300/40" />
      </motion.div>
      <motion.div style={{ y: useTransform(scrollYProgress, [0, 1], [-20, 50]) }} className="absolute bottom-24 right-16 pointer-events-none">
        <Sparkle className="w-6 h-6 text-accent/15" />
      </motion.div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div style={{ y: headerY }}>
          <AnimatedReveal>
            <div className="text-center mb-16 max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-600 px-3 py-1.5 rounded-full text-xs font-semibold mb-6">
                <Star className="w-3 h-3 fill-current" />
                Testimonials
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-headline font-black tracking-tight text-text-primary leading-tight">
                Loved by{' '}
                <span className="text-accent">athletes</span>{' '}
                worldwide
              </h2>
              <p className="mt-6 text-lg text-text-secondary leading-relaxed">
                Real results from real people using AI-powered training.
              </p>
            </div>
          </AnimatedReveal>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5" style={{ perspective: '1200px' }}>
          {testimonials.map((t, index) => (
            <AnimatedReveal key={t.name} delay={index * 0.12}>
              <Tilt3DCard maxTilt={6} scale={1.01} className="h-full">
                <div className="bg-white p-7 rounded-[20px] border border-border/60 relative flex flex-col justify-between group cursor-pointer transition-all duration-300 hover:shadow-[0_8px_40px_rgba(124,58,237,0.06)] hover:border-accent/20 h-full overflow-hidden">
                  {/* Quote icon */}
                  <div
                    className="absolute top-5 right-5 text-accent/8"
                    style={{ transform: 'translateZ(20px)' }}
                  >
                    <Quote className="w-10 h-10" />
                  </div>

                  <div>
                    {/* Stars */}
                    <div className="flex gap-0.5 mb-5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0, rotateY: 180 }}
                          whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.2 + i * 0.08, duration: 0.3, type: 'spring' }}
                        >
                          <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                        </motion.div>
                      ))}
                    </div>

                    {/* Quote */}
                    <p
                      className="text-text-primary text-sm leading-relaxed mb-6"
                      style={{ transform: 'translateZ(10px)' }}
                    >
                      "{t.quote}"
                    </p>
                  </div>

                  {/* Author */}
                  <div
                    className="flex items-center gap-3 pt-5 border-t border-border/50"
                    style={{ transform: 'translateZ(15px)' }}
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold ${t.avatarBg}`}>
                      {t.avatar}
                    </div>
                    <div>
                      <h4 className="font-semibold text-text-primary text-sm">
                        {t.name}
                      </h4>
                      <p className="text-xs text-text-muted">
                        {t.result}
                      </p>
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </AnimatedReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
