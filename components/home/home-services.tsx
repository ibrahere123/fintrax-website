import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { services } from "@/lib/site-data"

export function HomeServices() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              What we do
            </p>
            <h2 className="mt-4 text-balance font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              A full spectrum of professional services
            </h2>
          </div>
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground"
          >
            View all services
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <Link
                key={service.slug}
                href={`/services#${service.slug}`}
                className="group flex flex-col bg-background p-8 transition-colors hover:bg-secondary"
              >
                <Icon className="size-7 text-accent" strokeWidth={1.5} />
                <h3 className="mt-6 font-serif text-xl font-medium text-foreground">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {service.summary}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                  Learn more
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
