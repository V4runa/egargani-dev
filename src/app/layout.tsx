import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { BackgroundAura } from "@/components/site/background-aura"

const inter = Inter({ subsets: ["latin"], display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL("https://egargani.dev"),
  title: "Eduardo Gargani – Full-Stack & Applied AI Engineer",
  description: "I build production-ready MVPs and AI features with Next.js, NestJS, PostgreSQL, and Docker.",
  openGraph: {
    title: "Eduardo Gargani – Full-Stack & Applied AI Engineer",
    description: "Production-ready MVPs and AI integrations.",
    url: "https://egargani.dev",
    siteName: "EGargani.dev",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Eduardo Gargani",
    description: "Full-Stack & Applied AI Engineer",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body
        className={`
          ${inter.className}
          min-h-screen w-full overflow-x-hidden bg-background text-foreground antialiased
        `}
      >
        <BackgroundAura />

        <div className="relative flex min-h-screen flex-col z-10 w-full">
          <Header />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
