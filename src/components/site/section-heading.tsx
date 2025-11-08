import { cn } from "@/lib/utils"

type SectionHeadingProps = {
  title: string
  subtitle?: string
  className?: string
  center?: boolean
  glow?: boolean
}

export function SectionHeading({
  title,
  subtitle,
  className,
  center = false,
  glow = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "space-y-2 md:space-y-4",
        center ? "text-center" : "text-left",
        className
      )}
    >
      <div className="relative inline-block">
        <h2
          className={cn(
            "text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight",
            center && "mx-auto"
          )}
        >
          {title}
        </h2>

        {/* Optional subtle glow/line accent */}
        {glow && (
          <div
            className={cn(
              "absolute left-1/2 -bottom-1 h-[2px] w-12 -translate-x-1/2 bg-primary/50 blur-sm rounded-full",
              center ? "mx-auto" : ""
            )}
          />
        )}
      </div>

      {subtitle && (
        <p
          className={cn(
            "text-muted-foreground text-base md:text-lg lg:text-xl leading-relaxed",
            center && "mx-auto max-w-3xl"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
