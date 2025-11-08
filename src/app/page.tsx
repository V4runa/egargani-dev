import { Hero } from "@/components/site/hero"
import { CredStrip } from "@/components/site/cred-strip"
import { HomeServices } from "@/components/site/home-services"
import { CtaBand } from "@/components/site/cta-band"

export default function HomePage() {
  return (
    <>
      <Hero />
      <CredStrip />
      <HomeServices />
      <CtaBand />
    </>
  )
}

