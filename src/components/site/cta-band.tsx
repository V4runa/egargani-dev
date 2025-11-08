"use client"

import Link from "next/link"
import { Section } from "@/components/site/section"
import { Button } from "@/components/ui/button"
import { ScrollAnimate } from "@/components/ui/scroll-animate"

export function CtaBand() {
  return (
    <Section center size="md" spacing="tight" className="py-10 md:py-16">
      <ScrollAnimate
        variant="scale"
        className="glass rounded-3xl p-8 md:p-12 max-w-3xl mx-auto text-center space-y-6"
      >
        <h3 className="text-2xl md:text-3xl font-semibold text-white">
          Got an idea? Let’s make it real.
        </h3>
        <p className="text-base md:text-lg text-muted-foreground leading-relaxed mx-auto max-w-2xl">
          Schedule a short 20-minute call and we’ll map your fastest path from concept to live product.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
          <Link href="/contact">
            <Button size="lg" variant="glass" className="w-full sm:w-auto">
              Book 20-min call
            </Button>
          </Link>
          <Link href="/services">
            <Button size="lg" variant="secondary" className="w-full sm:w-auto">
              View services
            </Button>
          </Link>
        </div>
      </ScrollAnimate>
    </Section>
  )
}
