import {
  Building2,
  ChefHat,
  Flame,
  LayoutGrid,
  Utensils,
  UtensilsCrossed,
} from "lucide-react"
import { CateringImageSlider } from "@/components/CateringImageSlider"
import { SectionHeading } from "./SectionHeading"

const cateringItems = [
  {
    icon: ChefHat,
    title: "Office Catering & Breakfast",
    desc: "Daily B/F, lunch & dinner for corporates with wholesome breakfast options.",
  },
  {
    icon: LayoutGrid,
    title: "Buffet Lunch / Dinner & Mini Buffets",
    desc: "Versatile buffets and intimate mini-buffets for every taste and group size.",
  },
  {
    icon: Flame,
    title: "Live Barbecue & Food Stalls",
    desc: "Sizzling BBQ counters and thematic food stalls from snacks to gourmet bites.",
  },
  {
    icon: UtensilsCrossed,
    title: "Plated Dinner & Family-Style",
    desc: "Elegant plated service or shared platters for togetherness at the table.",
  },
  {
    icon: Utensils,
    title: "Interactive Food Stations",
    desc: "Live stations and custom food bars—from pasta to chaats—that engage guests.",
  },
  {
    icon: Building2,
    title: "Tradeshows & Conferences",
    desc: "Flexible catering for large-scale events keeping audiences comfortable and satisfied.",
  },
]

export function CateringSection() {
  return (
    <section id="catering-services" className="section-light py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid items-stretch gap-12 lg:grid-cols-2">
          <div className="animate-on-scroll flex flex-col justify-center">
            <SectionHeading
              eyebrow="Catering Services"
              title="Exquisite Vegetarian Cuisine & Live Counters"
              description="Specializing in vegetarian cuisine, we design menus that are both comforting and creative — from daily office catering to lavish wedding spreads."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {cateringItems.map((item) => (
                <div key={item.title} className="flex gap-3">
                  <item.icon className="mt-1 h-5 w-5 shrink-0 text-secondary" />
                  <div>
                    <h4 className="text-sm font-semibold">{item.title}</h4>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="animate-on-scroll flex h-full min-h-[400px] lg:min-h-[480px]">
            <CateringImageSlider />
          </div>
        </div>
      </div>
    </section>
  )
}
