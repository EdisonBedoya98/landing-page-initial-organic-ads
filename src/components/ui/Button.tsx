import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'dark'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps {
  children: React.ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  href?: string
  onClick?: () => void
  showArrow?: boolean
  className?: string
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-white hover:bg-cta-hover shadow-[0_4px_20px_rgba(124,58,237,0.3)] hover:shadow-[0_6px_30px_rgba(124,58,237,0.4)]',
  secondary:
    'bg-white text-text-primary border border-border hover:border-accent/30 hover:bg-accent-muted shadow-sm',
  ghost:
    'text-text-secondary hover:text-accent hover:bg-accent-muted',
  dark:
    'bg-surface-dark text-text-inverse hover:bg-surface-dark-elevated shadow-lg',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-5 py-2.5 text-sm gap-2',
  md: 'px-7 py-3.5 text-sm gap-2',
  lg: 'px-9 py-4 text-base gap-2.5',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  showArrow = false,
  className = '',
}: ButtonProps) {
  const classes = `
    inline-flex items-center justify-center font-semibold
    rounded-full transition-all duration-300
    cursor-pointer select-none
    ${variantStyles[variant]}
    ${sizeStyles[size]}
    ${className}
  `.trim()

  const content = (
    <>
      {children}
      {showArrow && (
        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
      )}
    </>
  )

  if (href) {
    return (
      <motion.a
        href={href}
        className={`${classes} no-underline`}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      onClick={onClick}
      className={classes}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
    >
      {content}
    </motion.button>
  )
}
