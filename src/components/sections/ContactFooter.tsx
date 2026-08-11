import { useState } from "react"
import type { FormEvent } from "react"
import { Globe2, Mail, Phone } from "lucide-react"
import { CONTACT } from "@/data/site"
import { SectionHeading } from "./SectionHeading"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { submitRegistration } from "@/lib/registrations"

export function ContactSection() {
  const [status, setStatus] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)
    setStatus(null)

    const form = event.currentTarget
    const data = new FormData(form)

    const result = await submitRegistration({
      name: String(data.get("name") || ""),
      phone: String(data.get("phone") || ""),
      email: String(data.get("email") || ""),
      eventType: String(data.get("eventType") || ""),
      details: String(data.get("details") || ""),
      source: "contact",
    })

    setSubmitting(false)
    setStatus(result.message)
    if (result.ok) form.reset()
  }

  return (
    <section id="contact" className="section-dark py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="animate-on-scroll">
            <SectionHeading
              eyebrow="Contact"
              title="Let's Collaborate to Make Your Event Truly Special"
              description="Share your ideas, and we will bring them to life with thoughtful planning, curated experiences, and flawless execution."
              dark
            />

            <div className="space-y-4 text-sm text-white/80">
              <p className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                <span>
                  <strong>Phone:</strong> {CONTACT.phones.join(" / ")}
                </span>
              </p>
              <p className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                <span>
                  <strong>Email:</strong>{" "}
                  {CONTACT.emails.map((email, index) => (
                    <span key={email}>
                      {index > 0 ? " / " : null}
                      <a href={`mailto:${email}`} className="hover:text-secondary">
                        {email}
                      </a>
                    </span>
                  ))}
                </span>
              </p>
              <p className="flex items-start gap-3">
                <Globe2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                <span>
                  <strong>Brand:</strong>{" "}
                  <a href={CONTACT.websiteUrl} className="hover:text-secondary">
                    {CONTACT.website}
                  </a>
                </span>
              </p>
            </div>

            <p className="mt-6 text-sm italic text-secondary">
              Let SKAURA Event Management help you create the perfect
              event of your dreams.
            </p>
          </div>

          <div className="animate-on-scroll">
            <div className="gradient-border">
              <Card className="rounded-[1.2rem] border-0 bg-[#060815] text-white shadow-none">
                <CardContent className="p-6">
                  <span className="mb-4 inline-block rounded-full border border-secondary/40 bg-secondary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-secondary">
                    Quick Contact Form
                  </span>
                  <form className="space-y-3" onSubmit={handleSubmit}>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="space-y-1">
                        <Label htmlFor="contact-name" className="text-white/80">
                          Name
                        </Label>
                        <Input
                          id="contact-name"
                          name="name"
                          required
                          className="border-white/20 bg-white/10 text-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="contact-phone" className="text-white/80">
                          Phone
                        </Label>
                        <Input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          className="border-white/20 bg-white/10 text-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="contact-email" className="text-white/80">
                          Email
                        </Label>
                        <Input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          className="border-white/20 bg-white/10 text-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="contact-type" className="text-white/80">
                          Event Type
                        </Label>
                        <select
                          id="contact-type"
                          name="eventType"
                          className="flex h-10 w-full rounded-lg border border-white/20 bg-white/10 px-3 text-sm text-white"
                          defaultValue="Corporate Event"
                        >
                          <option>Corporate Event</option>
                          <option>School / University</option>
                          <option>Wedding</option>
                          <option>Social Gathering</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="contact-message" className="text-white/80">
                        Message
                      </Label>
                      <Textarea
                        id="contact-message"
                        name="details"
                        className="border-white/20 bg-white/10 text-white"
                        placeholder="Tell us about your event..."
                      />
                    </div>
                    <Button className="w-full" type="submit" disabled={submitting}>
                      {submitting ? "Submitting..." : "Submit Enquiry"}
                    </Button>
                  </form>
                  {status ? <p className="mt-2 text-xs text-amber-200">{status}</p> : null}
                  <p className="mt-3 text-xs text-white/60">
                    We typically respond within one working day with a curated event plan.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="bg-[#020109] py-6 text-sm text-white/70">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 md:flex-row md:px-6">
        <p>© SKAURA Event Management. All rights reserved.</p>
        <p>Creating unforgettable moments — corporate, campus &amp; weddings.</p>
      </div>
    </footer>
  )
}
