import AnimatedReveal from '../ui/AnimatedReveal'

const brands = [
  'TechCrunch',
  "Men's Health",
  'Wired',
  'Product Hunt',
  'Forbes',
  'GQ',
]

export default function TrustedBySection() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <AnimatedReveal>
          <p className="text-text-muted text-sm uppercase tracking-widest text-center mb-10 font-medium">
            Featured in
          </p>
        </AnimatedReveal>
        <AnimatedReveal delay={0.15}>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
            {brands.map((brand) => (
              <span
                key={brand}
                className="text-xl md:text-2xl font-semibold text-text-muted/40 hover:text-text-muted transition-colors duration-300 cursor-default select-none"
              >
                {brand}
              </span>
            ))}
          </div>
        </AnimatedReveal>
      </div>
    </section>
  )
}
