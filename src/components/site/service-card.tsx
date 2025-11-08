import { CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

type ServiceCardProps = {
  title: string
  summary: string
  bullets: string[]
  fromPrice: string
  href?: string
  duration: string
}

export function ServiceCard({
  title,
  summary,
  bullets,
  fromPrice,
  href = "/services",
  duration,
}: ServiceCardProps) {
  return (
    <div className="glass border border-white/10 ring-1 ring-white/10 rounded-3xl h-full flex flex-col justify-between transition-all duration-300 hover:shadow-[0_0_60px_rgba(0,255,255,0.06)] hover:ring-primary/40 overflow-hidden group">
      <CardHeader className="px-6 sm:px-8 pt-8 pb-0 space-y-4">
        <div className="text-left">
          <CardTitle className="text-xl sm:text-2xl font-semibold tracking-tight text-white group-hover:text-primary transition-colors">
            {title}
          </CardTitle>
          <p className="text-sm text-muted-foreground mt-2">{duration}</p>
        </div>

        <div className="w-16 h-[2px] bg-white/10 rounded-full my-4" />

        <p className="text-sm text-muted-foreground italic leading-relaxed text-left">
          {summary}
        </p>
      </CardHeader>

      <CardContent className="px-6 sm:px-8 pt-6 pb-8 flex flex-col gap-6 flex-1">
        {/* Divider */}
        <div className="w-full h-px bg-white/5 rounded-full" />

        {/* Includes header */}
        <p className="text-xs text-muted-foreground font-medium tracking-wide uppercase">
          Includes
        </p>

        {/* Bullet list */}
        <ul className="text-sm leading-relaxed space-y-3 flex-1 list-none">
          {bullets.map((b) => (
            <li key={b} className="text-muted-foreground/90 flex items-start gap-3">
              <span className="text-primary text-lg shrink-0 mt-0.5">•</span>
              <span className="font-medium text-left">{b}</span>
            </li>
          ))}
        </ul>

        {/* Divider */}
        <div className="w-full h-px bg-white/5 rounded-full" />

        {/* Footer */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm pt-2">
          <span className="text-muted-foreground text-left">
            From <strong className="text-white text-lg">{fromPrice}</strong>
          </span>
          <Button asChild size="sm" variant="secondary" className="w-full sm:w-auto">
            <Link href={href}>Learn more</Link>
          </Button>
        </div>
      </CardContent>
    </div>
  )
}
