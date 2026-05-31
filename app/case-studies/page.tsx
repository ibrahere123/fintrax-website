import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { CtaBand } from "@/components/cta-band"
import { caseStudies } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "Client stories | Fintrax",
  description:
    "Selected client engagements across audit, tax, consulting, deals and risk across the GCC.",
}

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Client stories"
        title="Work we can point to"
        description="A selection of recent engagements across the region. Client names are withheld in line with our confidentiality commitments."
      />

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {caseStudies.map((study, index) => (
            <article
              key={study.slug}
              className="grid gap-10 border-b border-border py-16 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:py-20"
            >
              <div>
                <span className="font-mono text-sm text-muted-foreground">
                  0{index + 1}
                </span>
                <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-accent">
                  {study.service} · {study.sector}
                </p>
                <h2 className="mt-4 text-balance font-serif text-2xl font-medium leading-snug text-foreground sm:text-3xl">
                  {study.title}
                </h2>
                <p className="mt-4 text-sm text-muted-foreground">
                  {study.client}
                </p>
              </div>

              <div>
                <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
                  {study.summary}
                </p>
                <dl className="mt-8 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-3">
                  {study.outcomes.map((outcome) => (
                    <div key={outcome.label} className="bg-background p-6">
                      <dt className="sr-only">{outcome.label}</dt>
                      <dd className="font-serif text-3xl font-medium tracking-tight text-foreground">
                        {outcome.value}
                      </dd>
                      <p className="mt-2 text-xs leading-snug text-muted-foreground">
                        {outcome.label}
                      </p>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        title="Have a similar challenge?"
        description="Tell us about your situation and we'll bring the right combination of services and specialists to the table."
      />
    </>
  )
}
