import AnimatedReveal from './AnimatedReveal'

interface SectionHeadingProps {
  title: string
  accentWord?: string
  subtitle?: string
  className?: string
}

export default function SectionHeading({
  title,
  accentWord,
  subtitle,
  className = '',
}: SectionHeadingProps) {
  const renderTitle = () => {
    if (!accentWord) {
      return <span>{title}</span>
    }

    const parts = title.split(accentWord)
    return (
      <>
        {parts[0]}
        <span className="font-serif italic text-accent">{accentWord}</span>
        {parts[1] ?? ''}
      </>
    )
  }

  return (
    <AnimatedReveal className={`text-center mb-16 ${className}`}>
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight mb-4">
        {renderTitle()}
      </h2>
      {subtitle && (
        <p className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </AnimatedReveal>
  )
}
