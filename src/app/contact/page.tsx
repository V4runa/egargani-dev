"use client"

import { Section } from "@/components/site/section"
import { SectionHeading } from "@/components/site/section-heading"
import { ScrollAnimate } from "@/components/ui/scroll-animate"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import Link from "next/link"
import { MdOutlineMail } from "react-icons/md"
import { PiCalendarCheckLight } from "react-icons/pi"

export default function ContactPage() {
  return (
    <Section id="contact" spacing="default" size="lg" center>
      {/* Accent glow */}
      <motion.div
        aria-hidden
        className="absolute top-[30%] left-1/2 w-[80vw] h-[50vh] -translate-x-1/2 rounded-full blur-[120px] opacity-20 z-0"
        style={{
          background: "radial-gradient(circle at center, #00f0ff, #7900ff 60%, transparent 80%)",
        }}
        animate={{ scale: [0.97, 1.03, 0.97] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <ScrollAnimate
        variant="scale"
        className="relative z-10 glass p-8 md:p-12 lg:p-16 rounded-3xl ring-1 ring-white/10 border border-white/10 space-y-8 max-w-3xl mx-auto text-center"
      >
        <SectionHeading
          title="Let's build something meaningful"
          subtitle="Reach out if you’re ready to turn an idea into a system — or want clarity on what’s possible."
        />

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
          <a
            href="mailto:egargani.dev@gmail.com"
            className="inline-flex items-center gap-2 rounded-lg border px-6 py-3 hover:bg-white/5 transition-colors text-sm font-medium"
          >
            <MdOutlineMail className="text-lg" />
            egargani.dev@gmail.com
          </a>
          <Button asChild size="lg" variant="glass">
            <Link href="/contact">Book a 20-min intro</Link>
          </Button>
        </div>

        <p className="text-xs text-muted-foreground pt-6 italic">
          Prefer async? I respond to most serious inquiries within 24–48 hours.
        </p>
      </ScrollAnimate>
    </Section>
  )
}
