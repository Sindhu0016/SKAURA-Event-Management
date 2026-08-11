import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
  dark?: boolean
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
  className = "",
}: SectionHeadingProps) {
  const isCentered = className.includes("text-center")

  return (
    <div className={`mb-10 ${className}`}>
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
        {eyebrow}
      </p>
      <h2
        className={`text-3xl font-bold md:text-4xl ${
          dark ? "text-white" : "text-primary"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-3 max-w-2xl text-sm md:text-base",
            isCentered && "mx-auto text-center",
            dark ? "text-white/70" : "text-muted-foreground"
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
