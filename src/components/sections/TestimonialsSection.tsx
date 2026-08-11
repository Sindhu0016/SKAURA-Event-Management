import { SectionHeading } from "./SectionHeading"
import { Card, CardContent } from "@/components/ui/card"

const testimonials = [
  {
    quote:
      "Our annual RNR event was flawless — from stage design to catering. The team handled 600+ attendees with ease and professionalism.",
    name: "HR Head, Leading IT Company",
    role: "Corporate Event",
  },
  {
    quote:
      "SKAURA Event Management turned our college cultural fest into a vibrant, well-run celebration. Excellent coordination, sound, lights, and hospitality.",
    name: "Cultural Committee",
    role: "University Fest",
  },
  {
    quote:
      "From décor to food and photography, every detail of our wedding was handled with so much care. We could truly enjoy our day.",
    name: "Happy Couple",
    role: "Wedding & Reception",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="section-light py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by Corporates, Campuses & Couples"
          description="A few words from clients who trusted SKAURA Event Management with their most important events."
          className="text-center mx-auto"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Card
              key={t.name}
              className={`animate-on-scroll border-0 bg-gradient-to-br from-primary to-[#0a1540] text-white shadow-xl ${
                i === 1 ? "md:-translate-y-4" : ""
              }`}
            >
              <CardContent className="p-6">
                <p className="text-sm leading-relaxed text-white/90">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-4">
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-xs text-white/60">{t.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
