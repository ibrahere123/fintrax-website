import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { caseStudies } from "@/lib/site-data"

export function CaseStudiesSection() {
  return (
    <section className="border-y border-border bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Client work
            </p>
            <h2 className="mt-4 text-balance font-serif text-3xl font-medium tracking-tight sm:text-4xl">
              Outcomes our clients can point to
            </h2>
          </div>
          <Link
            href="/case-studies"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-background"
          >
            All client stories
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden bg-background/15 sm:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((study) => (
            <article
              key={study.slug}
              className="flex flex-col bg-foreground p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                {study.service} · {study.sector}
              </p>
              <h3 className="mt-4 text-balance font-serif text-xl font-medium leading-snug">
                {study.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-background/70">
                {study.summary}
              </p>
              <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-background/15 pt-6">
                {study.outcomes.map((outcome) => (
                  <div key={outcome.label}>
                    <dt className="sr-only">{outcome.label}</dt>
                    <dd className="font-serif text-xl font-medium leading-tight">
                      {outcome.value}
                    </dd>
                    <p className="mt-1 text-[11px] leading-snug text-background/60">
                      {outcome.label}
                    </p>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-xs text-background/60">{study.client}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
