import { type ReactNode, useRef } from 'react'
import { motion, useInView, useReducedMotion, type Variants } from 'framer-motion'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  once?: boolean
  /** scale | fade | slide — default slide */
  variant?: 'slide' | 'fade' | 'scale' | 'blur'
}

const ease = [0.22, 1, 0.36, 1] as const

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  once = true,
  variant = 'slide',
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once, margin: '-8% 0px' })
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  const initial =
    variant === 'fade'
      ? { opacity: 0 }
      : variant === 'scale'
        ? { opacity: 0, scale: 0.94 }
        : variant === 'blur'
          ? { opacity: 0, filter: 'blur(8px)', y: 12 }
          : { opacity: 0, y }

  const animate = inView
    ? variant === 'fade'
      ? { opacity: 1 }
      : variant === 'scale'
        ? { opacity: 1, scale: 1 }
        : variant === 'blur'
          ? { opacity: 1, filter: 'blur(0px)', y: 0 }
          : { opacity: 1, y: 0 }
    : initial

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={initial}
      animate={animate}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
}

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease },
  },
}

export function Stagger({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-8% 0px' })
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={staggerContainer}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>

  return (
    <motion.div className={className} variants={staggerItem}>
      {children}
    </motion.div>
  )
}
