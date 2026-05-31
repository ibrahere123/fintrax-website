import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-foreground text-background">
      <div className="absolute inset-0">
        <Image
          src="/hero-architecture.png"
          alt=""
          fill
          priority
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/85 to-foreground/40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-28 lg:px-8 lg:py-40">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">
            Audit · Tax · Advisory
          </p>
          <h1 className="mt-6 text-balance font-serif text-5xl font-medium leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Building trust. Delivering outcomes.
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-background/70">
            Fintrax is a Gulf-based professional services firm bringing audit,
            tax, consulting and deals expertise to organisations across the GCC
            — combining regional knowledge with the rigour of a global firm.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="rounded-none bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <Link href="/services">
                Explore our services
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-none border-background/30 bg-transparent text-background hover:bg-background hover:text-foreground"
            >
              <Link href="/contact">Talk to an expert</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
