"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

type ScrollAnimateProps = {
  children: React.ReactNode
  className?: string
  delay?: number
  variant?: "fade" | "scale" | "slideUp" | "slideDown"
}

const variants = {
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
  },
  scale: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
  },
  slideUp: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
  },
  slideDown: {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 },
  },
}

export function ScrollAnimate({
  children,
  className,
  delay = 0,
  variant = "fade",
}: ScrollAnimateProps) {
  const ref = useRef<HTMLDivElement>(null)
  
  const isInView = useInView(ref, {
    once: true,
    margin: "0px 0px -150px 0px",
    amount: 0.15,
  })

  const variantConfig = variants[variant]

  return (
    <motion.div
      ref={ref}
      initial={variantConfig.initial}
      animate={isInView ? variantConfig.animate : variantConfig.initial}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

