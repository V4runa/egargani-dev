"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Section } from "@/components/site/section"
import { motion } from "framer-motion"

export function Hero() {
  return (
    <Section size="xl" className="relative z-10 pb-18 pt-18 md:pb-32 md:pt-20 px-6">
      {/* Subtle radial glow background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <div
          className="absolute top-1/2 left-1/2 w-[90vw] h-[70vh] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[100px]"
          style={{
            background:
              "radial-gradient(circle at center, #3b3b5b, #1f1f38 60%, transparent 90%)",
          }}
        />
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 xl:gap-24 items-center max-w-7xl mx-auto"
      >
        {/* LEFT: Text + Buttons */}
        <div className="space-y-10 md:space-y-12 order-2 lg:order-1">
          <div className="space-y-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-tight">
              I build full-stack products for founders and teams who need results fast
            </h1>
            <p className="text-muted-foreground text-base md:text-lg lg:text-xl leading-relaxed max-w-prose">
              From first idea to live deploy, I design, build, and launch clean, reliable web apps — 
              using <strong className="text-white">Next.js, NestJS, PostgreSQL, Docker, and DigitalOcean</strong>.  
              No fluff, no chaos — just stable systems that move your product forward.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contact" className="flex-1 sm:flex-none">
              <Button size="lg" variant="glass" className="w-full sm:w-auto">
                Book a 20-min intro
              </Button>
            </Link>
            <Link href="/work" className="flex-1 sm:flex-none">
              <Button size="lg" variant="soft" className="w-full sm:w-auto">
                See my work
              </Button>
            </Link>
          </div>

          <div className="pt-4">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                Qbon — live SaaS platform
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                Prysmic — cognition-driven workspace
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                Secure deploys with Traefik & Docker
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                Stripe • Auth • CI/CD
              </li>
            </ul>
          </div>
        </div>

        {/* RIGHT: Motion or Image Panel */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-72 md:h-96 lg:h-[500px] xl:h-[600px] rounded-3xl glass flex items-center justify-center text-sm text-muted-foreground order-1 lg:order-2"
        >
          <div className="text-center space-y-6">
            <div className="w-20 h-20 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-primary/40"></div>
            </div>
            <p className="text-muted-foreground">Visual / Motion Area</p>
          </div>
        </motion.div>
      </motion.div>
    </Section>
  )
}
