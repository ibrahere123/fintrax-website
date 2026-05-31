import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CtaBand({
  title = "Let's start a conversation",
  description = "Whatever challenge you're facing, our specialists are ready to help. Reach out and we'll connect you with the right team.",
}: {
  title?: string
  description?: string
}) {
  return (
    <section className="bg-accent text-accent-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-16 lg:flex-row lg:items-center lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <h2 className="text-balance font-serif text-3xl font-medium tracking-tight sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-accent-foreground/80">
            {description}
          </p>
        </div>
        <Button
          asChild
          size="lg"
          className="shrink-0 rounded-none bg-foreground text-background hover:bg-foreground/90"
        >
          <Link href="/contact">
            Contact us
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>
    </section>
  )
}
