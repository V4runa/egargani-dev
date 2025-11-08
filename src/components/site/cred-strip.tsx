"use client"

import { Section } from "@/components/site/section"
import { ScrollAnimate } from "@/components/ui/scroll-animate"

export function CredStrip() {
  return (
    <Section center size="xl" className="relative z-10 py-8 md:py-16">
      {/* 🌫️ Ambient Glow Background */}
      <div
        aria-hidden
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-0"
      >
        <div className="w-[120vw] h-[60vh] bg-cyan-400/10 blur-[160px] rounded-full" />
      </div>

      {/* 🧩 Divider Line */}
      <div className="relative z-10 w-20 sm:w-24 h-[2px] bg-white/10 rounded-full mb-6 md:mb-8 mx-auto" />

      {/* ✨ Headline */}
      <h2 className="relative z-10 text-lg sm:text-xl md:text-2xl font-medium text-white text-center mb-3">
        Where ideas become systems
      </h2>

      {/* 💡 Subheadline */}
      <p className="relative z-10 text-muted-foreground text-sm sm:text-base text-center mb-8">
        Built with tools that balance speed, stability, and clarity.
      </p>

      {/* 🧊 Glass Panel */}
      <ScrollAnimate
        variant="scale"
        className="relative z-10 px-8 sm:px-10 md:px-12 py-6 md:py-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md text-sm text-muted-foreground text-center max-w-5xl mx-auto shadow-[0_0_60px_rgba(0,255,255,0.06)] transition-all duration-300"
      >
        <p className="text-white/80 leading-relaxed text-sm sm:text-base">
          NestJS • PostgreSQL • Docker • DigitalOcean • Next.js • React • Tailwind • Stripe • Cursor
        </p>
      </ScrollAnimate>
    </Section>
  )
}
