"use client"

import { Section } from "@/components/site/section"
import { SectionHeading } from "@/components/site/section-heading"
import { ScrollAnimate } from "@/components/ui/scroll-animate"
import Link from "next/link"

const posts = [
  {
    slug: "ai-as-a-species",
    title: "AI as a New Species",
    description: "Exploring artificial intelligence as a mirror of human evolution, cognition, and consciousness.",
    comingSoon: true,
  },
  {
    slug: "cognition-as-code",
    title: "Cognition as Code",
    description: "How modular software systems reflect and extend the human mind.",
    comingSoon: true,
  },
  {
    slug: "startup-rituals",
    title: "Startup Rituals",
    description: "Reflections on building Qbon, shipping solo, and coding with myth in mind.",
    comingSoon: true,
  },
]

export default function WritingPage() {
  return (
    <Section id="writing" spacing="default" size="lg">
      <SectionHeading
        title="Writing"
        subtitle="Occasional reflections on code, cognition, and creative systems."
        className="mb-12"
        center
      />

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, i) => (
          <ScrollAnimate
            key={post.slug}
            variant="slideUp"
            delay={i * 0.1}
            className="glass p-6 rounded-2xl border border-white/10 ring-1 ring-white/10 hover:ring-primary/30 transition-all duration-300 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <h3 className="text-lg font-semibold tracking-tight text-white">{post.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {post.description}
              </p>
            </div>

            <div className="pt-4 text-sm">
              {post.comingSoon ? (
                <span className="text-muted-foreground italic">Coming soon</span>
              ) : (
                <Link href={`/writing/${post.slug}`} className="text-primary hover:underline">
                  Read more →
                </Link>
              )}
            </div>
          </ScrollAnimate>
        ))}
      </div>
    </Section>
  )
}

