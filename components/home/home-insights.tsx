import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { insights } from "@/lib/site-data"

export function HomeInsights() {
  const featured = insights.slice(0, 3)
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Latest insights
            </p>
            <h2 className="mt-4 text-balance font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              Perspectives that move you forward
            </h2>
          </div>
          <Link
            href="/insights"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground"
          >
            All insights
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((insight) => (
            <Link
              key={insight.slug}
              href={`/insights/${insight.slug}`}
              className="group flex flex-col border-t-2 border-foreground pt-6"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                {insight.category}
              </span>
              <h3 className="mt-3 text-balance font-serif text-xl font-medium leading-snug text-foreground transition-colors group-hover:text-accent">
                {insight.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {insight.excerpt}
              </p>
              <span className="mt-6 text-xs text-muted-foreground">
                {insight.date} · {insight.readTime}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
