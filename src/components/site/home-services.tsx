"use client"

import { ServiceCard } from "./service-card"
import { Section } from "./section"
import { SectionHeading } from "./section-heading"
import { ScrollAnimate } from "@/components/ui/scroll-animate"

const services = [
  {
    title: "MVP Sprint",
    duration: "3–5 weeks",
    summary:
      "Launch a production-ready MVP: core features, authentication, billing, and a stable deploy you can build on.",
    bullets: [
      "Architecture & schema design",
      "Auth & user flows",
      "Stripe or billing integration",
      "Production deploy (Docker + DigitalOcean)"
    ],
    fromPrice: "$5,000",
  },
  {
    title: "AI Feature Pilot",
    duration: "10–14 days",
    summary:
      "Embed a meaningful AI feature into your product — built with care so it works for users, not just for show.",
    bullets: [
      "Use-case mapping & scoping",
      "Prompt/data architecture",
      "Monitoring & observability",
      "Frontend integration & UX polish"
    ],
    fromPrice: "$2,500",
  },
  {
    title: "Code Rescue & Refactor",
    duration: "1–3 weeks",
    summary:
      "Stabilise your codebase: clean architecture, better CI/CD, and hand-off ready documentation so you can move forward with confidence.",
    bullets: [
      "Codebase audit & cleanup",
      "Type safety & DTO alignment",
      "CI/CD hardening",
      "Dev docs & hand-off"
    ],
    fromPrice: "$1,800",
  },
  {
    title: "Deploy & DevOps Setup",
    duration: "5–7 days",
    summary:
      "Get your infrastructure into shape: containerised setup, secrets management, backups, logging, and rollback strategy.",
    bullets: [
      "Zero-downtime pipelines",
      "SSL, secrets & monitoring",
      "Logging & alerting setup",
      "Cloud cost efficiency"
    ],
    fromPrice: "$1,200",
  },
]

export function HomeServices() {
  return (
    <Section center className="relative z-10 pb-24 md:pb-32 px-6">
      <ScrollAnimate variant="scale">
        <SectionHeading
          title="Services"
          subtitle="Fixed-scope dev packages built for speed, clarity & long-term confidence."
          className="text-center"
          glow={true}
        />
      </ScrollAnimate>

      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <div
          className="absolute top-1/2 left-1/2 w-[90vw] h-[70vh] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[100px]"
          style={{
            background: "radial-gradient(circle at center, #4e4376, #2b5876 60%, transparent 90%)",
          }}
        />
      </div>

      <div className="relative z-10 mt-16 md:mt-20 grid gap-8 sm:gap-10 lg:gap-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto items-stretch">
        {services.map((s, i) => (
          <ScrollAnimate
            key={s.title}
            variant="slideUp"
            delay={i * 0.1}
            className="h-full"
          >
            <ServiceCard {...s} />
          </ScrollAnimate>
        ))}
      </div>
    </Section>
  )
}
