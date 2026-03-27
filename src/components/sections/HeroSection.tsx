import { lazy, Suspense } from 'react'
import { motion } from 'motion/react'

const BlobScene = lazy(() => import('../three/BlobScene'))

export default function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#4A1D96]">
      {/* Full-screen 3D Blob */}
      <div className="absolute inset-0 z-0">
        <Suspense
          fallback={
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-10 h-10 rounded-full border-2 border-white/30 border-t-white animate-spin" />
            </div>
          }
        >
          <BlobScene />
        </Suspense>
      </div>

      {/* Single word — large, clean, centered behind/over blob */}
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="relative z-10 text-white text-[15vw] font-sans font-extralight tracking-tight leading-none select-none pointer-events-none"
        style={{ fontFamily: '"Inter", system-ui, sans-serif' }}
      >
        Kinetic
      </motion.h1>

      {/* Bottom left — subtle attribution */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-8 z-10"
      >
        <span className="text-white/50 text-sm font-light">Powered by AI</span>
      </motion.div>

      {/* Bottom center — scroll / CTA hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
      >
        <motion.div
          className="w-5 h-8 rounded-full border border-white/30 flex justify-center pt-1.5"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="w-0.5 h-1.5 rounded-full bg-white/40" />
        </motion.div>
      </motion.div>

      {/* Bottom right — like blobmixer "About" */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 right-8 z-10"
      >
        <a href="#features" className="text-white/50 text-sm font-light no-underline hover:text-white/80 transition-colors">
          Explore
        </a>
      </motion.div>
    </section>
  )
}
