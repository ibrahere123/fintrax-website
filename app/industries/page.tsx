import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { CtaBand } from "@/components/cta-band"
import { industries } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "Industries | Fintrax",
  description:
    "Sector expertise across financial services, technology, energy, healthcare, consumer, real estate, public sector and manufacturing.",
}

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Deep sector knowledge where it matters most"
        description="Our specialists live and breathe your industry, combining technical excellence with the context to deliver advice you can act on."
      />

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="grid grid-cols-1 gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry, index) => (
              <div
                key={industry.name}
                className="group flex flex-col bg-background p-8 transition-colors hover:bg-secondary"
              >
                <span className="font-mono text-sm text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-4 font-serif text-xl font-medium leading-snug text-foreground">
                  {industry.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {industry.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Looking for industry-specific guidance?"
        description="Connect with a Fintrax specialist who understands the realities of your sector."
      />
    </>
  )
}
