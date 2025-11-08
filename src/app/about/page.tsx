"use client"

import { motion } from "framer-motion"
import { Section } from "@/components/site/section"
import { SectionHeading } from "@/components/site/section-heading"
import { ScrollAnimate } from "@/components/ui/scroll-animate"
import { PiSparkleThin } from "react-icons/pi"

export default function AboutPage() {
  return (
    <Section id="about" spacing="default" size="xl" className="relative z-10">
      <ScrollAnimate
        variant="scale"
        className="relative z-10 glass px-8 md:px-16 py-16 md:py-24 rounded-3xl ring-1 ring-white/10 border border-white/10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
      >
        {/* LEFT: Text */}
        <div className="space-y-8">
          <SectionHeading
            title="Engineering clarity. Delivering results."
            subtitle="I build systems founders can depend on."
          />
          <div className="text-muted-foreground text-base md:text-lg leading-relaxed space-y-4">
            <p>
              I’m <strong className="text-white">Eduardo Gargani</strong> — full-stack engineer, co-founder of <strong className="text-white">Qbon</strong>, and creator of <strong className="text-white">Prysmic</strong>.
            </p>
            <p>
              I help early-stage teams move from idea to live product—fast, precise, and built to last. My stack: React, Next.js, NestJS, PostgreSQL, Docker.
            </p>
            <p>
              If you’re ready to launch with confidence and skip the endless rebuilds, I’m the engineer you want by your side.
            </p>
          </div>
        </div>

        {/* RIGHT: Visual Motion */}
        <div className="relative h-64 md:h-80 lg:h-96 rounded-2xl glass flex items-center justify-center overflow-hidden">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            animate={{ rotate: [0, 360] }}
            transition={{ 
              scale: { duration: 0.6, ease: "easeOut" },
              opacity: { duration: 0.6, ease: "easeOut" },
              rotate: { duration: 18, repeat: Infinity, ease: "linear" }
            }}
            className="text-white/10 text-[6rem] md:text-[8rem] drop-shadow-[0_0_20px_rgba(0,255,255,0.05)]"
          >
            <PiSparkleThin />
          </motion.div>
        </div>
      </ScrollAnimate>

      <ScrollAnimate
        variant="scale"
        delay={0.2}
        className="relative z-10 mt-12 text-center text-sm text-muted-foreground italic tracking-wide"
      >
        "Software should serve vision—never the other way around."
      </ScrollAnimate>
    </Section>
  )
}
