import Link from "next/link"
import { Logo } from "@/components/logo"
import { services } from "@/lib/site-data"
import { Linkedin, Twitter, Youtube } from "lucide-react"

const company = [
  { label: "About us", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Industries", href: "/industries" },
  { label: "Client stories", href: "/case-studies" },
  { label: "Contact", href: "/contact" },
]

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo inverted />
            <p className="mt-4 text-sm leading-relaxed text-background/60">
              A Gulf-based professional services firm helping organisations
              across the GCC build trust and deliver sustained outcomes through
              audit, tax, consulting and deals expertise.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a href="#" aria-label="LinkedIn" className="text-background/60 transition-colors hover:text-background">
                <Linkedin className="size-5" />
              </a>
              <a href="#" aria-label="Twitter" className="text-background/60 transition-colors hover:text-background">
                <Twitter className="size-5" />
              </a>
              <a href="#" aria-label="YouTube" className="text-background/60 transition-colors hover:text-background">
                <Youtube className="size-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-background/40">
              Services
            </h3>
            <ul className="mt-4 space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-sm text-background/70 transition-colors hover:text-background"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-background/40">
              Company
            </h3>
            <ul className="mt-4 space-y-3">
              {company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-background/70 transition-colors hover:text-background"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-background/15 pt-8 text-xs text-background/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Fintrax Global Limited. All rights reserved.</p>
          <div className="flex flex-wrap gap-6">
            <a href="#" className="transition-colors hover:text-background">Privacy</a>
            <a href="#" className="transition-colors hover:text-background">Terms</a>
            <a href="#" className="transition-colors hover:text-background">Cookies</a>
            <a href="#" className="transition-colors hover:text-background">Legal</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
