"use client"

import Link from "next/link"
import { cn } from "@/lib/utils"

export function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-background/70 backdrop-blur-md">
      <div className="px-8 md:px-12 lg:px-16 py-8 flex flex-col md:flex-row items-center justify-between text-sm text-muted-foreground gap-4 w-full">
        <p className="text-center md:text-left">
          © {new Date().getFullYear()} Eduardo Gargani.
        </p>
        <p className="text-center md:text-right">
          Built with Next.js • Tailwind • shadcn/ui • Framer Motion.{" "}
          <Link
            href="/about"
            className={cn(
              "underline underline-offset-2 hover:text-white transition-colors"
            )}
          >
            About
          </Link>
        </p>
      </div>
    </footer>
  )
}
