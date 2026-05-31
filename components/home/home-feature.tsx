import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const points = [
  "Senior teams who stay close to your business",
  "On the ground in Dubai, Riyadh and Doha",
  "Technology-led delivery and deep sector insight",
]

export function HomeFeature() {
  return (
    <section className="border-y border-border bg-secondary">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-28">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src="/about-boardroom.png"
            alt="A modern Fintrax boardroom overlooking the city"
            fill
            className="object-cover"
          />
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Why Fintrax
          </p>
          <h2 className="mt-4 text-balance font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            A partner invested in your long-term success
          </h2>
          <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
            We combine the rigor of a global firm with the responsiveness of a
            dedicated team. Our clients trust us to bring clarity to complex
            challenges and to deliver work that stands up to scrutiny.
          </p>
          <ul className="mt-8 space-y-4">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center bg-accent">
                  <Check className="size-3.5 text-accent-foreground" />
                </span>
                <span className="text-sm leading-relaxed text-foreground">{point}</span>
              </li>
            ))}
          </ul>
          <Button
            asChild
            className="mt-10 rounded-none bg-foreground text-background hover:bg-foreground/90"
          >
            <Link href="/about">
              About our firm
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
