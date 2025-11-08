"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const links = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/writing", label: "Writing" },
  { href: "/contact", label: "Contact" },
]

export function Header() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur w-full">
      <div className="h-14 flex items-center justify-between px-8 md:px-12 lg:px-16 w-full">
        <Link href="/" className="font-semibold tracking-wide">
          EGargani<span className="text-primary">.dev</span>
        </Link>

        <ul className="flex items-center gap-6 text-sm">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={cn(
                  "text-muted-foreground hover:text-foreground transition-colors",
                  pathname.startsWith(href) && "text-foreground"
                )}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
