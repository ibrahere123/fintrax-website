import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { CtaBand } from "@/components/cta-band"
import { insights } from "@/lib/site-data"

type Params = { slug: string }

export function generateStaticParams() {
  return insights.map((insight) => ({ slug: insight.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const insight = insights.find((i) => i.slug === slug)
  if (!insight) return { title: "Insight | Fintrax" }
  return {
    title: `${insight.title} | Fintrax Insights`,
    description: insight.excerpt,
  }
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<Params>
}) {
  const { slug } = await params
  const insight = insights.find((i) => i.slug === slug)
  if (!insight) notFound()

  const related = insights
    .filter((i) => i.slug !== insight.slug && i.category === insight.category)
    .slice(0, 2)
  const fallbackRelated = insights
    .filter((i) => i.slug !== insight.slug)
    .slice(0, 2)
  const relatedToShow = related.length > 0 ? related : fallbackRelated

  return (
    <>
      <section className="border-b border-border bg-secondary">
        <div className="mx-auto max-w-4xl px-6 py-16 lg:px-8 lg:py-24">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            All insights
          </Link>
          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            {insight.category}
          </p>
          <h1 className="mt-4 text-balance font-serif text-4xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-5xl">
            {insight.title}
          </h1>
          <p className="mt-6 max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">
            {insight.excerpt}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {insight.author && (
              <span className="text-foreground">
                <span className="font-medium">{insight.author}</span>
                {insight.authorRole ? (
                  <span className="text-muted-foreground"> · {insight.authorRole}</span>
                ) : null}
              </span>
            )}
            <span>{insight.date}</span>
            <span>{insight.readTime}</span>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-4xl px-6 py-16 lg:px-8 lg:py-24">
          {insight.keyTakeaways && insight.keyTakeaways.length > 0 && (
            <aside className="mb-12 border-l-2 border-accent bg-secondary p-6 lg:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Key takeaways
              </p>
              <ul className="mt-4 space-y-3">
                {insight.keyTakeaways.map((point) => (
                  <li
                    key={point}
                    className="text-sm leading-relaxed text-foreground"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </aside>
          )}

          {insight.body && insight.body.length > 0 ? (
            <div className="space-y-6">
              {insight.body.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-pretty text-lg leading-relaxed text-foreground"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          ) : (
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              The full article will be available shortly. In the meantime, get
              in touch with{" "}
              {insight.author ? (
                <span className="text-foreground">{insight.author}</span>
              ) : (
                "our team"
              )}{" "}
              to discuss the themes covered.
            </p>
          )}
        </div>
      </section>

      <section className="border-y border-border bg-secondary">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
          <div className="flex items-end justify-between gap-6">
            <h2 className="font-serif text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
              Related insights
            </h2>
            <Link
              href="/insights"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground"
            >
              All insights
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {relatedToShow.map((item) => (
              <Link
                key={item.slug}
                href={`/insights/${item.slug}`}
                className="group flex flex-col border-t-2 border-foreground bg-background p-6 transition-colors hover:bg-foreground hover:text-background"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {item.category}
                </span>
                <h3 className="mt-3 text-balance font-serif text-xl font-medium leading-snug">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground transition-colors group-hover:text-background/70">
                  {item.excerpt}
                </p>
                <span className="mt-6 text-xs text-muted-foreground transition-colors group-hover:text-background/60">
                  {item.date} · {item.readTime}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Want to discuss this with our team?"
        description="Get in touch and we'll connect you with the right specialists for your situation."
      />
    </>
  )
}
