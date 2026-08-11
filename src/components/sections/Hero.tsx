import { useState } from "react"
import type { FormEvent } from "react"
import { Star } from "lucide-react"
import { CONTACT, HERO_SLIDES, HERO_SLIDE_INTERVAL_MS } from "@/data/site"
import { HeroBackgroundSlider } from "@/components/HeroBackgroundSlider"
import { ParticleLayer } from "@/components/ParticleLayer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { submitRegistration } from "@/lib/registrations"

export function Hero() {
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
      source: "hero",
    })

    setSubmitting(false)
    setStatus(result.message)
    if (result.ok) form.reset()
  }

  return (
    <header id="home" className="relative min-h-screen overflow-hidden pt-20 text-white">
      <HeroBackgroundSlider
        images={HERO_SLIDES}
        intervalMs={HERO_SLIDE_INTERVAL_MS}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050615]/20 via-[#050615]/60 to-[#050615]/95" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(241,74,139,0.35),transparent_60%)]" />
      <ParticleLayer />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 md:px-6 lg:flex-row lg:items-center lg:py-24">
        <div className="flex-1">
          <Badge variant="gold" className="mb-4 gap-1 border-amber-400/50 bg-black/40 text-white">
            <Star className="h-3 w-3" />
            SKAURA EVENT MANAGEMENT
          </Badge>
          <h1 className="max-w-2xl text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            Your Trusted Partner for Memorable Events &amp; Exquisite Catering
          </h1>
          <p className="mt-5 max-w-xl text-base text-white/85 md:text-lg">
            From corporate galas and campus festivals to dream weddings and social
            gatherings — we design, plan, and execute seamless experiences that leave
            a lasting impression.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <a href="#packages">Explore Signature Packages</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#portfolio">View Our Portfolio</a>
            </Button>
          </div>
          <div className="mt-10 flex flex-wrap gap-8">
            {[
              { value: "4+ yrs", label: "Experience" },
              { value: "150+", label: "Events Crafted" },
              { value: "98%", label: "Client Delight" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-semibold text-amber-400">{stat.value}</div>
                <div className="text-xs uppercase tracking-widest text-white/70">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <Card className="w-full max-w-md border-white/10 bg-black/50 text-white backdrop-blur-xl lg:mt-0">
          <CardContent className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Plan Your Next Event</h2>
              <Badge variant="gold">Corporate • Campus • Weddings</Badge>
            </div>
            <p className="mb-4 text-sm text-white/70">
              Share a few details and our specialists will connect within one business day.
            </p>
            <form className="space-y-2" onSubmit={handleSubmit}>
              <Input
                name="name"
                placeholder="Your Name"
                required
                className="bg-white/10 text-white placeholder:text-white/50"
              />
              <div className="grid grid-cols-2 gap-2">
                <Input
                  name="phone"
                  placeholder="Phone"
                  className="bg-white/10 text-white placeholder:text-white/50"
                />
                <Input
                  name="email"
                  placeholder="Email"
                  type="email"
                  required
                  className="bg-white/10 text-white placeholder:text-white/50"
                />
              </div>
              <select
                name="eventType"
                className="flex h-10 w-full rounded-lg border border-white/20 bg-white/10 px-3 text-sm text-white"
                defaultValue="Corporate Event"
              >
                <option>Corporate Event</option>
                <option>School / University</option>
                <option>Wedding</option>
                <option>Social Gathering</option>
              </select>
              <Button className="w-full" type="submit" disabled={submitting}>
                {submitting ? "Submitting..." : "Get a Curated Proposal"}
              </Button>
            </form>
            {status ? <p className="mt-2 text-xs text-amber-200">{status}</p> : null}
            <p className="mt-3 text-xs text-white/60">
              Or call us: <strong>{CONTACT.phones.join(" / ")}</strong>
            </p>
          </CardContent>
        </Card>
      </div>
    </header>
  )
}
