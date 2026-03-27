import { useRef } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'motion/react'
import { Zap, Play, Activity, Target, Cpu, Sparkles, Star } from 'lucide-react'
import Button from '../ui/Button'
import FloatingSparkles from '../ui/FloatingParticles'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
  },
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const phoneY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const textY = useTransform(scrollYProgress, [0, 1], [0, 60])
  const sparkle1Y = useTransform(scrollYProgress, [0, 1], [0, -80])
  const sparkle2Y = useTransform(scrollYProgress, [0, 1], [0, -140])

  // 3D mouse tracking for phone
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useSpring(useTransform(mouseY, [-400, 400], [12, -12]), { stiffness: 120, damping: 25 })
  const rotateY = useSpring(useTransform(mouseX, [-400, 400], [-12, 12]), { stiffness: 120, damping: 25 })

  function handleMouseMove(e: React.MouseEvent) {
    if (!sectionRef.current) return
    const rect = sectionRef.current.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left - rect.width / 2)
    mouseY.set(e.clientY - rect.top - rect.height / 2)
  }

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center overflow-hidden pt-20 pb-12"
      style={{ perspective: '1200px' }}
    >
      <FloatingSparkles />

      {/* Soft gradient orbs - parallax */}
      <motion.div
        style={{ y: sparkle1Y }}
        className="absolute top-20 right-20 w-[500px] h-[500px] bg-accent/[0.04] rounded-full blur-[100px] pointer-events-none"
      />
      <motion.div
        style={{ y: sparkle2Y }}
        className="absolute -bottom-40 -left-20 w-[600px] h-[600px] bg-purple-300/[0.06] rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div
        style={{ y: sparkle1Y }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-orange-200/[0.04] rounded-full blur-[80px] pointer-events-none"
      />

      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            style={{ y: textY }}
            className="space-y-8 z-10 text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 bg-accent-muted text-accent px-4 py-2 rounded-full text-xs font-semibold tracking-wide">
                <Sparkles className="w-3.5 h-3.5" />
                AI-Powered Fitness Coach
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl lg:text-7xl font-headline font-black tracking-tight leading-[1.05] text-text-primary"
            >
              Your workouts,{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-accent">reimagined</span>
                <motion.span
                  className="absolute -bottom-1 left-0 right-0 h-3 bg-accent/10 rounded-full -z-0"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.8, duration: 0.5, ease: 'easeOut' }}
                  style={{ originX: 0 }}
                />
              </span>
              {' '}by AI
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={itemVariants}
              className="text-text-secondary text-lg md:text-xl max-w-lg leading-relaxed mx-auto lg:mx-0"
            >
              Personalized plans that adapt to your body, your goals, and your
              schedule — powered by artificial intelligence.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
            >
              <Button variant="primary" size="lg">
                <Zap className="w-4 h-4" />
                Start Free Trial
              </Button>
              <Button variant="secondary" size="lg">
                <Play className="w-4 h-4" />
                Watch Demo
              </Button>
            </motion.div>

            {/* Social proof */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-6 pt-4 justify-center lg:justify-start"
            >
              {/* Avatar stack */}
              <div className="flex -space-x-2">
                {['bg-accent', 'bg-orange-400', 'bg-emerald-400', 'bg-blue-400'].map((bg, i) => (
                  <div
                    key={i}
                    className={`w-8 h-8 rounded-full ${bg} border-2 border-white flex items-center justify-center`}
                  >
                    <span className="text-[10px] font-bold text-white">
                      {['JT', 'AK', 'SR', 'ML'][i]}
                    </span>
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <span className="text-text-muted text-xs">
                  500K+ athletes, 4.9 rating
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* 3D Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40, rotateY: -15 }}
            animate={{ opacity: 1, y: 0, rotateY: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            style={{
              y: phoneY,
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }}
            className="relative flex justify-center items-center"
          >
            {/* Soft glow behind phone */}
            <div className="absolute w-[100%] h-[100%] bg-gradient-to-tr from-accent/15 via-purple-300/10 to-orange-200/10 blur-[80px] rounded-full pointer-events-none" />

            {/* Decorative floating star - top right */}
            <motion.div
              style={{ y: sparkle1Y, transform: 'translateZ(60px)' }}
              className="absolute -top-6 -right-4 z-30"
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Star className="w-8 h-8 text-amber-400 fill-amber-400 drop-shadow-lg" />
            </motion.div>

            {/* Decorative floating sparkle - bottom left */}
            <motion.div
              style={{ y: sparkle2Y, transform: 'translateZ(40px)' }}
              className="absolute -bottom-4 -left-6 z-30"
              animate={{ rotate: [0, -20, 20, 0], scale: [1, 1.1, 0.9, 1] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Sparkles className="w-7 h-7 text-accent/60" />
            </motion.div>

            {/* Phone frame */}
            <div
              className="relative z-10 w-[280px] sm:w-[300px] aspect-[9/19.5] bg-surface-dark rounded-[44px] border-[6px] border-gray-200 shadow-[0_20px_80px_rgba(124,58,237,0.15),0_8px_30px_rgba(0,0,0,0.08)] overflow-hidden"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="absolute inset-0 bg-surface-dark flex flex-col">
                {/* Status bar */}
                <div className="h-10 flex justify-between items-center px-6 pt-4">
                  <span className="text-[10px] font-headline font-bold text-white">9:41</span>
                  <div className="flex gap-1.5">
                    <div className="w-4 h-2 bg-white/20 rounded-full" />
                    <div className="w-2 h-2 bg-emerald-400 rounded-full" />
                  </div>
                </div>

                {/* App content */}
                <div className="flex-1 px-4 py-5 space-y-4">
                  <div className="space-y-1">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-accent-light">
                      Chest & Triceps
                    </div>
                    <div className="text-xl font-headline font-black text-white leading-none">
                      Hypertrophy A
                    </div>
                  </div>

                  {/* Workout card */}
                  <div className="bg-surface-dark-elevated rounded-2xl p-3.5 space-y-3 border border-white/5">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-bold uppercase tracking-widest text-gray-500">
                        Current Set
                      </span>
                      <span className="text-[9px] font-bold uppercase tracking-widest text-emerald-400">
                        Set 3 of 4
                      </span>
                    </div>
                    <div className="flex justify-between items-end">
                      <div className="text-3xl font-headline font-black text-white">
                        12{' '}
                        <span className="text-xs font-medium text-gray-500 uppercase">Reps</span>
                      </div>
                      <div className="text-lg font-headline font-bold text-white">
                        225 <span className="text-[10px]">LBS</span>
                      </div>
                    </div>
                  </div>

                  {/* Heart rate */}
                  <div className="h-20 bg-white/[0.03] rounded-2xl p-3 flex flex-col justify-end overflow-hidden relative">
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <Activity className="w-3 h-3 text-accent-light" />
                      <span className="text-[10px] font-headline font-bold text-white">
                        142 <span className="text-[8px] text-gray-500">BPM</span>
                      </span>
                    </div>
                    <div className="flex items-end gap-0.5 h-7">
                      {[40, 60, 90, 70, 50, 85, 100, 40, 65, 80].map((h, i) => (
                        <motion.div
                          key={i}
                          className="w-[3px] bg-accent-light rounded-full"
                          initial={{ height: 0 }}
                          animate={{ height: `${h}%` }}
                          transition={{ delay: 1.2 + i * 0.06, duration: 0.4, ease: 'easeOut' }}
                          style={{ opacity: 0.3 + (h / 100) * 0.7 }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* AI Insight */}
                  <motion.div
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.6, duration: 0.4 }}
                    className="bg-accent/10 rounded-xl p-3 flex gap-2.5 border border-accent/20"
                  >
                    <Cpu className="w-4 h-4 text-accent-light flex-shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      <div className="text-[8px] font-bold uppercase tracking-widest text-accent-light">
                        AI Insight
                      </div>
                      <div className="text-[9px] leading-tight font-medium text-gray-400">
                        "Increase rest by 15s for optimal recovery."
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Floating badge - XP */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.5, type: 'spring' }}
              style={{ transform: 'translateZ(50px)' }}
              className="absolute -bottom-6 -left-10 bg-white p-4 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-border hidden lg:flex items-center gap-3 z-20"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                <Target className="w-5 h-5 text-emerald-500" />
              </div>
              <div>
                <div className="text-[10px] font-semibold text-text-muted uppercase tracking-wider">
                  Workout Logged
                </div>
                <div className="text-base font-headline font-black text-text-primary">
                  +42 XP
                </div>
              </div>
            </motion.div>

            {/* Floating badge - Live */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.5, type: 'spring' }}
              style={{ transform: 'translateZ(60px)' }}
              className="absolute -top-3 -right-8 bg-white p-3 px-4 rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-border hidden lg:flex items-center gap-2 z-20"
            >
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-semibold text-text-primary">LIVE</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
