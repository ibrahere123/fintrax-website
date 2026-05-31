import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, MapPin } from "lucide-react"
import { leadership } from "@/lib/site-data"

export function LeadershipGrid() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Our leadership
            </p>
            <h2 className="mt-4 text-balance font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              The people behind every engagement
            </h2>
            <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
              Our partners and senior practitioners lead from the front. They
              are accountable for the quality of our work, the development of
              our people and the long-term relationships we hold with the
              organisations we serve.
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground"
          >
            Get in touch
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {leadership.map((leader) => (
            <article
              key={leader.slug}
              className="flex flex-col bg-background p-8"
            >
              <div className="flex items-center gap-5">
                {leader.image ? (
                  <span className="relative size-16 sm:size-20 shrink-0 overflow-hidden bg-secondary">
                    <Image
                      src={leader.image}
                      alt={`Portrait of ${leader.name}`}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </span>
                ) : (
                  <span
                    className="flex size-16 sm:size-20 shrink-0 items-center justify-center bg-foreground font-serif text-2xl font-medium text-background"
                    aria-hidden="true"
                  >
                    {leader.initials}
                  </span>
                )}
                <div>
                  <h3 className="font-serif text-lg font-medium leading-snug text-foreground">
                    {leader.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-accent">
                    {leader.role}
                  </p>
                </div>
              </div>
              <p className="mt-6 flex-1 text-sm leading-relaxed text-muted-foreground">
                {leader.bio}
              </p>
              <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
                <MapPin className="size-3.5 text-accent" />
                <span>{leader.location}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
