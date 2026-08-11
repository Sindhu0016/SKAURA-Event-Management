import { images } from "@/data/site"
import { WeddingImageSlider } from "@/components/WeddingImageSlider"
import { PhotographyImageSlider } from "@/components/PhotographyImageSlider"
import { cn } from "@/lib/utils"
import { SectionHeading } from "./SectionHeading"
import { Card, CardContent } from "@/components/ui/card"

const weddingServices = [
  {
    title: "Wedding Events Management",
    items: [
      "End-to-end planning from engagement to reception",
      "Haldi, Sangeet, Mehendi and all ceremonies",
      "Wedding attire designers and purchase assistance",
      "Wedding item arrangements including décor and rituals",
    ],
    size: "lg",
  },
  {
    title: "Destination Weddings",
    items: [
      "Beachside, garden, or luxury resort celebrations",
      "Complete logistics, vendors, and guest coordination",
    ],
    size: "sm",
  },
  {
    title: "Wedding Photography & Videography",
    items: [
      "Traditional and candid photography",
      "Cinematic films & drone coverage",
      "Pre-wedding & post-wedding shoots",
    ],
    size: "md",
  },
  {
    title: "Wedding Catering",
    items: [
      "Luncheons & barbecues for daytime weddings",
      "Plated, sit-down dinners for elegant experiences",
      "Family-style service with shared platters",
      "Buffet style spreads for larger groups",
      "Interactive food stations & cocktail receptions",
      "Traditional, regional & classic cuisines",
    ],
    size: "xl",
  },
] as const

const boxSizes: Record<
  (typeof weddingServices)[number]["size"],
  string
> = {
  sm: "md:col-span-4",
  md: "md:col-span-5",
  lg: "md:col-span-8",
  xl: "md:col-span-7",
}

const boxPadding: Record<(typeof weddingServices)[number]["size"], string> = {
  sm: "p-5 md:p-6",
  md: "p-6 md:p-7",
  lg: "p-6 md:p-8",
  xl: "p-6 md:p-8",
}

const whyWedding = [
  "Personalized Service tailored to your traditions",
  "Expertise & Experience from planners, caterers & photographers",
  "End-to-End Solutions from engagement to post-wedding",
  "Creative Touches that make every event stand out",
  "Stress-Free Planning so you enjoy your special day",
  "Flexible Packages for every budget and event size",
]

function WeddingServiceBox({
  service,
}: {
  service: (typeof weddingServices)[number]
}) {
  return (
    <Card
      className={cn(
        "wedding-content-card animate-on-scroll col-span-12 border-white/60 shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl",
        boxSizes[service.size]
      )}
    >
      <CardContent className={boxPadding[service.size]}>
        <h3
          className={cn(
            "font-display font-semibold text-primary",
            service.size === "sm" ? "text-lg md:text-xl" : "text-xl md:text-2xl"
          )}
        >
          {service.title}
        </h3>
        <ul
          className={cn(
            "mt-4 space-y-2",
            service.size === "xl" ? "sm:columns-2 sm:gap-8" : ""
          )}
        >
          {service.items.map((item) => (
            <li
              key={item}
              className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground break-inside-avoid"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

export function WeddingSection() {
  return (
    <section id="wedding-services" className="wedding-section-bg relative overflow-hidden py-20 md:py-24">
      <div
        className="wedding-section-watermark-bg pointer-events-none absolute inset-0 z-0"
        aria-hidden
        style={{ backgroundImage: `url(${images.wedding.sectionWatermark})` }}
      />
      <div className="wedding-section-watermark-overlay pointer-events-none absolute inset-0 z-0" aria-hidden />

      <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-6">
        <div className="wedding-heading-panel animate-on-scroll mx-auto mb-10 max-w-4xl rounded-2xl px-6 py-8 text-center shadow-xl md:px-10 md:py-10">
          <SectionHeading
            eyebrow="Weddings"
            title="Creating Unforgettable Weddings, One Detail at a Time"
            description="We understand that your wedding day is one of the most significant moments of your life. Our expert team offers a full range of wedding services — from catering and décor to photography and destination planning."
            className="text-center mx-auto !mb-0"
          />
        </div>

        <div className="grid grid-cols-12 gap-4 md:gap-5">
          {weddingServices.map((service) => (
            <WeddingServiceBox key={service.title} service={service} />
          ))}
        </div>

        <div className="mt-16 grid items-stretch gap-8 lg:mt-20 lg:grid-cols-2">
          <div className="min-h-0 self-stretch lg:flex">
            <WeddingImageSlider />
          </div>

          <div className="animate-on-scroll flex flex-col justify-center">
            <div className="gradient-border">
              <Card className="wedding-content-card rounded-[1.2rem] border-0 shadow-none">
                <CardContent className="p-6">
                  <span className="mb-3 inline-block rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-secondary">
                    Celebrating Love with SKAURA Event Management
                  </span>
                  <p className="mb-4 text-sm text-muted-foreground">
                    At SKAURA Event Management, we don&apos;t just capture weddings — we craft
                    stories that last forever, blending your traditions and preferences
                    with our creative flair and meticulous attention to detail.
                  </p>
                  <h4 className="mb-3 font-semibold text-primary">Why Choose Us?</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {whyWedding.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function PhotographySection() {
  return (
    <section id="photography" className="section-dark py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="animate-on-scroll flex flex-col justify-center">
            <SectionHeading
              eyebrow="Photography & Videography"
              title="Capture Every Precious Moment"
              description="Professional photography and videography services for weddings, corporate events, and campus celebrations — traditional, candid, cinematic, and drone coverage."
              dark
            />
          </div>
          <div className="w-full min-h-[380px] sm:min-h-[440px] lg:min-h-[520px] xl:min-h-[580px]">
            <PhotographyImageSlider />
          </div>
        </div>
      </div>
    </section>
  )
}
