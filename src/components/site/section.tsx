import { cn } from "@/lib/utils"

type SectionProps = {
  children: React.ReactNode
  className?: string
  center?: boolean
  id?: string
  /** Width preset: 'sm' | 'md' | 'lg' | 'xl' | 'full' */
  size?: "sm" | "md" | "lg" | "xl" | "full"
  /** Vertical padding preset: 'tight' | 'default' | 'loose' */
  spacing?: "tight" | "default" | "loose"
  /** Optional: Apply translucent glass panel */
  glass?: boolean
  /** Optional: Apply cosmic water gradient aura */
  aura?: boolean
}

const sizeMap = {
  sm: "max-w-2xl",
  md: "max-w-3xl",
  lg: "max-w-5xl",
  xl: "max-w-7xl",
  full: "w-full",
}

const spacingMap = {
  tight: "py-12 md:py-16",
  default: "py-20 md:py-28",
  loose: "py-28 md:py-36",
}

export function Section({
  children,
  className,
  center,
  id,
  size = "xl",
  spacing = "default",
  glass = false,
  aura = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative w-full px-6",
        spacingMap[spacing] ?? spacingMap.default,
        aura && "z-0 bg-gradient-to-br from-[#2b5876] to-[#4e4376]/30",
        className
      )}
    >
      <div
        className={cn(
          sizeMap[size] ?? sizeMap.xl,
          "mx-auto",
          center && "text-center",
          glass && "glass rounded-2xl p-4 md:p-6"
        )}
      >
        {children}
      </div>
    </section>
  )
}
