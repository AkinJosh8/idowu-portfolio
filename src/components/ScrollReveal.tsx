
import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

interface ScrollRevealProps {
  children: ReactNode
  delay?: number
  className?: string
}

function ScrollReveal({
  children,
  delay = 0,
  className,
}: ScrollRevealProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div className={className} initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}  whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.6,  delay: shouldReduceMotion ? 0 : delay, ease: 'easeOut', }} >
      {children}
    </motion.div>
  )
}

export default ScrollReveal