import { cn } from "@/lib/utils"

export function Logo({
  className,
  inverted = false,
}: {
  className?: string
  inverted?: boolean
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3",
        inverted ? "text-background" : "text-foreground",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "relative flex size-9 shrink-0 items-center justify-center font-serif text-lg font-semibold leading-none",
          inverted
            ? "bg-background text-foreground"
            : "bg-foreground text-background",
        )}
      >
        F
        <span className="absolute bottom-0 right-0 size-1.5 bg-accent" />
      </span>
      <span className="font-serif text-2xl font-semibold leading-none tracking-tight">
        Fintrax
        <span className="text-accent">.</span>
      </span>
    </span>
  )
}
