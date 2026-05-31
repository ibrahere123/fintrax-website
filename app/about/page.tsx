import type { Metadata } from "next"
import Image from "next/image"
import { PageHero } from "@/components/page-hero"
import { CtaBand } from "@/components/cta-band"
import { LeadershipGrid } from "@/components/leadership-grid"

export const metadata: Metadata = {
  title: "About | Fintrax",
  description:
    "Fintrax is a Gulf-based professional services firm built on integrity, expertise and a commitment to lasting client value.",
}

const values = [
  {
    title: "Integrity",
    body: "We do the right thing, even when it is hard. Our independence and objectivity are non-negotiable.",
  },
  {
    title: "Excellence",
    body: "We hold ourselves to the highest standards of quality in everything we deliver.",
  },
  {
    title: "Partnership",
    body: "We invest in long-term relationships and measure our success by our clients' outcomes.",
  },
  {
    title: "Curiosity",
    body: "We ask better questions, challenge assumptions and keep learning in a changing world.",
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Fintrax"
        title="A regional firm built on trust, expertise and lasting relationships"
        description="For more than fifteen years, Fintrax has helped organisations across the Gulf navigate complexity, manage risk and unlock opportunity — with the rigour of a global firm and the responsiveness of a regional partner."
      />

      <section className="bg-background">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-28">
          <div>
            <h2 className="text-balance font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              Our purpose
            </h2>
            <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
              At Fintrax, our purpose is to build trust in society and solve
              important problems. We bring together talented people, deep
              specialist knowledge and the latest technology to help our clients
              make confident decisions.
            </p>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              From multinationals to fast-growing private businesses, our clients
              rely on us to deliver work that is rigorous, independent and
              genuinely useful. That responsibility shapes everything we do.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="/about-boardroom.png"
              alt="The Fintrax boardroom overlooking the city skyline"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Our values
            </p>
            <h2 className="mt-4 text-balance font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              The principles behind every engagement
            </h2>
          </div>
          <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {values.map((value) => (
              <div key={value.title} className="border-t-2 border-foreground pt-6">
                <h3 className="font-serif text-xl font-medium text-foreground">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {value.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LeadershipGrid />

      <CtaBand
        title="Work with a firm you can trust"
        description="Discover how Fintrax can help your organisation build trust and deliver sustained outcomes."
      />
    </>
  )
}
