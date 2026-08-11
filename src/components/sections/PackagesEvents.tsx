import { Crown, Gem, Sparkles } from "lucide-react"
import { SectionHeading } from "./SectionHeading"

const packages = [
  {
    tag: "Corporate",
    title: "Executive Summit",
    price: "Starts from ₹ • On Request",
    features: [
      "Conference planning & stage design",
      "Premium vegetarian buffet or plated menu",
      "Professional AV, photography & videography",
    ],
    cta: "Request Corporate Brochure",
    icon: Gem,
  },
  {
    tag: "School / University",
    title: "Campus Signature",
    price: "Starts from ₹ • On Request",
    features: [
      "Theme design for annual day or fest",
      "Anchoring, cultural program flow & backstage support",
      "Catering and complete sound & lights",
    ],
    cta: "Plan a Campus Event",
    icon: Sparkles,
  },
  {
    tag: "Weddings",
    title: "Royal Wedding Experience",
    price: "Starts from ₹ • On Request",
    features: [
      "End-to-end planning from engagement to reception",
      "Custom décor, multi-course menus & live counters",
      "Complete photography, videography & drone coverage",
    ],
    cta: "Design My Dream Wedding",
    icon: Crown,
  },
] as const

function PackageCard({ pkg }: { pkg: (typeof packages)[number] }) {
  const Icon = pkg.icon

  return (
    <div className="package-light-frame animate-on-scroll h-full">
      <article className="package-light-card p-6 md:p-7">
        <div className="package-light-shimmer" aria-hidden />
        <div className="package-light-ornament" aria-hidden />

        <div className="relative z-10 flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-secondary">
              {pkg.tag}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold leading-tight text-primary">
              {pkg.title}
            </h3>
          </div>
          <div className="package-light-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary/15 bg-primary/[0.06]">
            <Icon className="h-5 w-5 text-primary" strokeWidth={1.5} />
          </div>
        </div>

        <div className="package-light-divider relative z-10 my-5" />

        <p className="relative z-10 font-display text-lg font-medium text-secondary">
          {pkg.price}
        </p>

        <ul className="relative z-10 mt-5 flex-1 space-y-3">
          {pkg.features.map((feature) => (
            <li
              key={feature}
              className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary/80" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <button type="button" className="package-light-btn relative z-10 mt-8 w-full rounded-full px-5 py-3 text-sm font-semibold tracking-wide">
          {pkg.cta}
        </button>
      </article>
    </div>
  )
}

export function PackagesSection() {
  return (
    <section id="packages" className="section-dark py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Packages"
          title="Flexible Packages for Every Occasion"
          description="Choose from curated packages or request a fully customized plan aligned with your goals and budget."
          dark
          className="text-center mx-auto"
        />

        <div className="packages-grid grid items-stretch gap-6 md:grid-cols-3 md:gap-6 lg:gap-8">
          {packages.map((pkg) => (
            <PackageCard key={pkg.title} pkg={pkg} />
          ))}
        </div>
      </div>
    </section>
  )
}
