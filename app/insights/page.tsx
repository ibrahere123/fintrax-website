import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { PageHero } from "@/components/page-hero"
import { CtaBand } from "@/components/cta-band"
import { insights } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "Insights | Fintrax",
  description:
    "Research, analysis and perspectives on tax, audit, deals, risk and strategy from Fintrax experts.",
}

export default function InsightsPage() {
  const [featured, ...rest] = insights

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Ideas and analysis to help you decide with confidence"
        description="Timely perspectives from our specialists on the trends reshaping business, finance and regulation."
      />

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <Link
            href={`/insights/${featured.slug}`}
            className="group grid gap-8 border-b border-border pb-16 lg:grid-cols-[1.2fr_1fr] lg:items-center"
          >
            <div className="order-2 lg:order-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                Featured · {featured.category}
              </span>
              <h2 className="mt-4 text-balance font-serif text-3xl font-medium leading-tight text-foreground transition-colors group-hover:text-accent sm:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
                {featured.excerpt}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                Read the article
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
              <p className="mt-4 text-xs text-muted-foreground">
                {featured.date} · {featured.readTime}
              </p>
            </div>
            <div className="order-1 flex aspect-[4/3] items-end bg-foreground p-8 lg:order-2">
              <span className="font-serif text-2xl italic text-background/80">
                {featured.category}
              </span>
            </div>
          </Link>

          <div className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((insight) => (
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

      <CtaBand
        title="Stay ahead with Fintrax insights"
        description="Subscribe to receive our latest research and analysis directly in your inbox."
      />
    </>
  )
}
