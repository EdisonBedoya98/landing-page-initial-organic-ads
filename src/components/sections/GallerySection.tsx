import { motion } from 'motion/react'
import SectionHeading from '../ui/SectionHeading'
import AnimatedReveal from '../ui/AnimatedReveal'
import { galleryItems } from '../../data/gallery'

export default function GallerySection() {
  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="See It In Action"
          accentWord="Action"
          subtitle="Explore the features that make FitAI the smartest training partner you'll ever have."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <AnimatedReveal key={item.title} delay={index * 0.1}>
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-[var(--radius-card)] overflow-hidden cursor-pointer"
              >
                {/* Gradient placeholder thumbnail */}
                <div
                  className={`aspect-[4/3] bg-gradient-to-br ${item.gradient} transition-transform duration-500 group-hover:scale-110`}
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 transform transition-transform duration-300">
                  <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
                  <p className="text-text-secondary text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            </AnimatedReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
