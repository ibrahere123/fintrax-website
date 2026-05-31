"use client"

import { useState } from "react"
import { AlertCircle, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { services } from "@/lib/site-data"

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  )
  const [errorMessage, setErrorMessage] = useState<string>("")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (!ACCESS_KEY) {
      setStatus("error")
      setErrorMessage(
        "The contact form is not configured yet. Please email us directly at muhammadyousufbinnaeem@gmail.com.",
      )
      return
    }

    const form = e.currentTarget
    const data = new FormData(form)
    data.append("access_key", ACCESS_KEY)
    data.append("subject", "New enquiry via Fintrax website")
    data.append("from_name", "Fintrax website")

    setStatus("loading")
    setErrorMessage("")

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      })
      const json = await res.json()
      if (res.ok && json.success) {
        setStatus("success")
        form.reset()
      } else {
        setStatus("error")
        setErrorMessage(
          json.message ||
            "Something went wrong sending your message. Please email us directly.",
        )
      }
    } catch {
      setStatus("error")
      setErrorMessage(
        "We could not reach the form service. Please email us directly at muhammadyousufbinnaeem@gmail.com.",
      )
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-start gap-4 border border-border bg-secondary p-8">
        <CheckCircle2 className="size-10 text-accent" strokeWidth={1.5} />
        <h3 className="font-serif text-2xl font-medium text-foreground">
          Thank you for reaching out
        </h3>
        <p className="text-pretty leading-relaxed text-muted-foreground">
          We&apos;ve received your message and a member of our team will be in
          touch within one business day.
        </p>
        <Button
          variant="outline"
          className="rounded-none"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="firstName">First name</Label>
          <Input id="firstName" name="firstName" required className="rounded-none" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="lastName">Last name</Label>
          <Input id="lastName" name="lastName" required className="rounded-none" />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="email">Work email</Label>
          <Input id="email" name="email" type="email" required className="rounded-none" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="company">Company</Label>
          <Input id="company" name="company" className="rounded-none" />
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="service">How can we help?</Label>
        <Select name="service">
          <SelectTrigger id="service" className="w-full rounded-none">
            <SelectValue placeholder="Select a service" />
          </SelectTrigger>
          <SelectContent>
            {services.map((service) => (
              <SelectItem key={service.slug} value={service.slug}>
                {service.title}
              </SelectItem>
            ))}
            <SelectItem value="other">Something else</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          rows={5}
          required
          className="rounded-none"
          placeholder="Tell us a little about what you're looking for..."
        />
      </div>

      <input type="hidden" name="botcheck" className="hidden" />

      {status === "error" && (
        <div className="flex items-start gap-3 border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <p className="leading-relaxed">{errorMessage}</p>
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={status === "loading"}
        className="w-full rounded-none bg-foreground text-background hover:bg-foreground/90 disabled:opacity-60 sm:w-auto"
      >
        {status === "loading" ? "Sending..." : "Submit enquiry"}
      </Button>
    </form>
  )
}
