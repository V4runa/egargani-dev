"use client"

import { motion } from "framer-motion"
import { Section } from "@/components/site/section"
import { SectionHeading } from "@/components/site/section-heading"
import { HomeServices } from "@/components/site/home-services"
import { ScrollAnimate } from "@/components/ui/scroll-animate"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PiCodeThin } from "react-icons/pi"

export default function ServicesPage() {
  return (
    <>
      {/* Intro Panel */}
      <Section id="services" spacing="default" size="xl" className="relative z-10">
        <ScrollAnimate
          variant="scale"
          className="glass px-8 md:px-16 py-16 md:py-24 rounded-3xl ring-1 ring-white/10 border border-white/10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          {/* LEFT: Text */}
          <div className="space-y-6">
            <SectionHeading
              title="Services for Founders"
              subtitle="Fast, clear, and outcome-driven engineering sprints."
            />
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl">
              Choose a fixed-scope sprint and I’ll deliver a launch-ready product, feature, or infrastructure—no ambiguity, no fluff.
            </p>
            <Link href="/contact">
              <Button size="lg" variant="glass">Book a consult</Button>
            </Link>
          </div>

          {/* RIGHT: Visual */}
          <div className="relative h-64 md:h-80 lg:h-96 rounded-2xl glass flex items-center justify-center">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              animate={{ rotate: [0, 360, 0] }}
              transition={{ 
                scale: { duration: 0.6, ease: "easeOut" },
                opacity: { duration: 0.6, ease: "easeOut" },
                rotate: { duration: 18, repeat: Infinity, ease: "linear" }
              }}
              className="text-white/10 text-[8rem] md:text-[10rem] drop-shadow-[0_0_20px_rgba(0,255,255,0.05)]"
            >
              <PiCodeThin />
            </motion.div>
          </div>
        </ScrollAnimate>
      </Section>

      {/* Services Grid */}
      <HomeServices />

      {/* Quick Trust Line / CTA */}
      <Section center size="md" spacing="tight" className="text-center text-muted-foreground text-sm md:text-base italic pt-8 pb-16">
        <p>
          All sprints include clear deliverables, a fixed timeline, and full hand-off documentation.
        </p>
      </Section>
    </>
  )
}
