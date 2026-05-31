import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { CtaBand } from "@/components/cta-band"
import { services } from "@/lib/site-data"
import { Check } from "lucide-react"

export const metadata: Metadata = {
  title: "Services | Fintrax",
  description:
    "Audit & assurance, tax advisory, consulting, deals, risk and accounting services from Fintrax.",
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Expertise across every dimension of your business"
        description="From assurance and tax to strategy and deals, our integrated teams bring the depth and breadth to solve your most complex challenges."
      />

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={service.slug}
                id={service.slug}
                className="grid scroll-mt-24 gap-10 border-b border-border py-16 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:py-20"
              >
                <div>
                  <div className="flex items-center gap-4">
                    <span className="flex size-12 items-center justify-center bg-secondary">
                      <Icon className="size-6 text-accent" strokeWidth={1.5} />
                    </span>
                    <span className="font-mono text-sm text-muted-foreground">
                      0{index + 1}
                    </span>
                  </div>
                  <h2 className="mt-6 text-balance font-serif text-3xl font-medium tracking-tight text-foreground">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-sm font-medium uppercase tracking-wider text-accent">
                    {service.summary}
                  </p>
                </div>

                <div>
                  <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                  <h3 className="mt-8 text-sm font-semibold uppercase tracking-wider text-foreground">
                    What we offer
                  </h3>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {service.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-3">
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center bg-accent">
                          <Check className="size-3.5 text-accent-foreground" />
                        </span>
                        <span className="text-sm leading-relaxed text-foreground">
                          {cap}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <CtaBand
        title="Not sure where to start?"
        description="Tell us about your situation and we'll bring the right combination of services and specialists to the table."
      />
    </>
  )
}
