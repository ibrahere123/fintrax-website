import type { Metadata } from "next"
import { Mail, Phone } from "lucide-react"
import { PageHero } from "@/components/page-hero"
import { ContactForm } from "@/components/contact-form"

export const metadata: Metadata = {
  title: "Contact | Fintrax",
  description:
    "Get in touch with Fintrax. Talk to our team about audit, tax, consulting, deals, risk and accounting services.",
}

const contactChannels = [
  {
    icon: Mail,
    label: "Email",
    value: "muhammadyousufbinnaeem@gmail.com",
    href: "mailto:muhammadyousufbinnaeem@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+966 50 134 9194",
    href: "tel:+966501349194",
  },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's start a conversation"
        description="Tell us about your challenge and we'll connect you with the right specialists. We typically respond within one business day."
      />

      <section className="bg-background">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-20 lg:grid-cols-[1fr_1.2fr] lg:px-8 lg:py-28">
          {/* Details */}
          <div>
            <h2 className="font-serif text-2xl font-medium text-foreground">
              Get in touch
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Whether you have a specific need or just want to explore how we can
              help, our team is ready to listen.
            </p>

            <div className="mt-8 flex flex-col gap-5">
              {contactChannels.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  className="group flex items-center gap-4"
                >
                  <span className="flex size-11 items-center justify-center bg-secondary text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                    <c.icon className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {c.label}
                    </span>
                    <span className="block text-foreground">{c.value}</span>
                  </span>
                </a>
              ))}
            </div>

          </div>

          {/* Form */}
          <div className="border border-border bg-secondary p-8 lg:p-10">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
