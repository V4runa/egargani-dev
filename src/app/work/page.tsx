"use client"

import { Section } from "@/components/site/section"
import { SectionHeading } from "@/components/site/section-heading"
import { Button } from "@/components/ui/button"
import { ScrollAnimate } from "@/components/ui/scroll-animate"
import Link from "next/link"

type Project = {
  title: string
  role: string
  outcome: string
  bullets: string[]
  link: string
  screenshot: string // path to hero image
  delay: number
}

export default function WorkPage() {
  const projects: Project[] = [
    {
      title: "Prysmic",
      role: "Lead Engineer & Architect",
      outcome: "Launched a cognition-extension platform now live with early users",
      bullets: [
        "Built Notes, Habits, Moods, Tasks modules and more to come...",
        "Stack: Next.js • NestJS • PostgreSQL • Docker",
        "Deployed containerised app with analytics and secure infrastructure",
      ],
      link: "https://app.prysmic.me",
      screenshot: "/screenshots/prysmic.jpg",
      delay: 0,
    },
    {
      title: "Qbon",
      role: "Full-stack Engineer",
      outcome: "Delivered a full SaaS for restaurants with loyalty, billing & admin portal",
      bullets: [
        "React Native mobile/web apps + web dashboard",
        "Stripe billing • CI/CD pipelines • AWS deployment",
        "Secure infrastructure: TLS, Traefik, live telemetry",
      ],
      link: "https://qbonapp.com",
      screenshot: "/screenshots/qbon.jpg",
      delay: 0.2,
    },
    // Add more projects as needed
  ]

  return (
    <Section id="work" spacing="default" size="xl" className="pb-24">
      <ScrollAnimate variant="scale" className="mb-12">
        <SectionHeading
          title="Featured Case Studies"
          subtitle="Real products I've built, deployed & maintained."
          className="mb-12"
          center
        />
      </ScrollAnimate>

      <div className="space-y-20">
        {projects.map((proj, i) => (
          <ScrollAnimate
            key={proj.title}
            variant="slideUp"
            delay={proj.delay}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            {/* Image / Screenshot */}
            <div className="rounded-3xl overflow-hidden group">
              <img
                src={proj.screenshot}
                alt={`${proj.title} screenshot`}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Text Content */}
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-semibold text-white">
                {proj.title}
              </h3>
              <p className="text-muted-foreground text-lg">
                {proj.role}
              </p>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                {proj.outcome}
              </p>
              <ul className="text-muted-foreground/90 text-sm md:text-base space-y-2">
                {proj.bullets.map((b, idx) => (
                  <li key={idx} className="flex gap-2 items-start">
                    <span className="text-white/40 text-lg leading-4">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <Link href={proj.link} target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="glass">View live project</Button>
              </Link>
            </div>
          </ScrollAnimate>
        ))}
      </div>

      <ScrollAnimate variant="scale" className="mt-20 text-center">
        <Link href="/contact">
          <Button size="lg" variant="glass">Let's build something 🌱</Button>
        </Link>
      </ScrollAnimate>
    </Section>
  )
}
