"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { useEffect, useState } from "react"

export function BackgroundAura({ className }: { className?: string }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div
      aria-hidden
      className={cn("pointer-events-none fixed inset-0 z-0 overflow-hidden", className)}
    >
      {/* Base gradient mesh */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: "radial-gradient(ellipse at top, rgba(139, 92, 246, 0.2), transparent 70%)",
        }}
      />

      {/* Animated grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Primary gradient blob - purple/blue */}
      <motion.div
        className="absolute left-1/2 top-[30%] w-[90vw] h-[70vh] -translate-x-1/2 rounded-full opacity-25 blur-[100px]"
        style={{
          background:
            "radial-gradient(circle at center, #4e4376, #2b5876 60%, transparent 90%)",
        }}
        animate={{
          scale: [0.95, 1.05, 0.95],
          x: [0, 20, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Secondary gradient blob - cyan/magenta */}
      <motion.div
        className="absolute right-[10%] top-[60%] w-[60vw] h-[50vh] rounded-full opacity-15 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle at center, #00bcd4, #9c27b0 50%, transparent 80%)",
        }}
        animate={{
          scale: [1, 1.15, 1],
          x: [0, -30, 0],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      {/* Tertiary gradient blob - blue/teal */}
      <motion.div
        className="absolute left-[15%] bottom-[20%] w-[50vw] h-[40vh] rounded-full opacity-12 blur-[90px]"
        style={{
          background:
            "radial-gradient(circle at center, #2196f3, #00bcd4 55%, transparent 85%)",
        }}
        animate={{
          scale: [1.05, 0.9, 1.05],
          x: [0, 25, 0],
          y: [0, -15, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
      />

      {/* Interactive mouse-following glow */}
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full opacity-10 blur-[80px]"
        style={{
          background: "radial-gradient(circle, #00bcd4, transparent 70%)",
          left: `${mousePosition.x}%`,
          top: `${mousePosition.y}%`,
          transform: "translate(-50%, -50%)",
        }}
        transition={{
          type: "spring",
          stiffness: 50,
          damping: 30,
        }}
      />

      {/* Subtle particle-like dots */}
      {Array.from({ length: 20 }).map((_, i) => {
        // Stable random values based on index
        const seed = i * 0.1
        const size = (Math.sin(seed) * 0.5 + 0.5) * 2 + 2
        const left = (Math.sin(seed * 2.3) * 0.5 + 0.5) * 100
        const top = (Math.cos(seed * 1.7) * 0.5 + 0.5) * 100
        const duration = (Math.sin(seed * 3.1) * 0.5 + 0.5) * 3 + 2
        const delay = (Math.cos(seed * 2.7) * 0.5 + 0.5) * 2

        return (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white/5"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              left: `${left}%`,
              top: `${top}%`,
            }}
            animate={{
              opacity: [0.1, 0.3, 0.1],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay,
            }}
          />
        )
      })}

      {/* Depth overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20" />
    </div>
  )
}
