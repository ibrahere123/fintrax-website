"use client"

import { useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { Logo } from "@/components/logo"
import { navLinks } from "@/lib/site-data"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export function SiteHeader() {
  const pathname = usePathname()
  const detailsRef = useRef<HTMLDetailsElement>(null)

  const close = () => {
    if (detailsRef.current) detailsRef.current.open = false
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-6 lg:px-8">
        <Link href="/" className="flex items-center" aria-label="Fintrax home">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const active = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative text-sm font-medium transition-colors hover:text-foreground",
                  active ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {link.label}
                {active && (
                  <span className="absolute -bottom-[29px] left-0 h-0.5 w-full bg-accent" />
                )}
              </Link>
            )
          })}
        </nav>

        <div className="hidden lg:block">
          <Button
            asChild
            className="rounded-none bg-foreground text-background hover:bg-foreground/90"
          >
            <Link href="/contact">Contact us</Link>
          </Button>
        </div>

        <details ref={detailsRef} className="group -mr-2 lg:hidden">
          <summary
            aria-label="Toggle menu"
            className="flex size-11 cursor-pointer list-none items-center justify-center text-foreground [&::-webkit-details-marker]:hidden"
          >
            <Menu className="size-6 group-open:hidden" />
            <X className="hidden size-6 group-open:block" />
          </summary>

          <div className="absolute inset-x-0 top-20 border-y border-border bg-background">
            <nav
              className="mx-auto flex max-w-7xl flex-col px-6 py-4"
              aria-label="Mobile"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={close}
                  className={cn(
                    "border-b border-border py-3 text-sm font-medium",
                    pathname === link.href
                      ? "text-foreground"
                      : "text-muted-foreground",
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Button
                asChild
                className="mt-4 rounded-none bg-foreground text-background hover:bg-foreground/90"
              >
                <Link href="/contact" onClick={close}>
                  Contact us
                </Link>
              </Button>
            </nav>
          </div>
        </details>
      </div>
    </header>
  )
}
