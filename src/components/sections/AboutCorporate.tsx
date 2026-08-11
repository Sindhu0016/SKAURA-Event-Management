import {
  Award,
  Briefcase,
  Camera,
  CheckCircle2,
  Gem,
  Mic,
  Music,
  Users,
} from "lucide-react"
import { CorporateImageSlider } from "@/components/CorporateImageSlider"
import { CorporateAnimatedBackground } from "@/components/CorporateAnimatedBackground"
import { AboutAnimatedBackground } from "@/components/AboutAnimatedBackground"
import { AboutImageCollage } from "@/components/AboutImageCollage"
import { SectionHeading } from "./SectionHeading"
import { Card, CardContent } from "@/components/ui/card"

const corporateServices = [
  {
    icon: Users,
    title: "Team Building Activities",
    desc: "Foster collaboration and boost morale with engaging and interactive team-building experiences.",
  },
  {
    icon: Award,
    title: "Appreciation Ceremonies & RNR",
    desc: "Heartfelt recognition and custom RNR formats that celebrate achievements and motivate teams.",
  },
  {
    icon: Briefcase,
    title: "HR Related Events",
    desc: "Seamless onboarding, training sessions, and employee engagement activities.",
  },
  {
    icon: Mic,
    title: "Conferences & Seminars",
    desc: "End-to-end planning, logistics, and execution for impactful conferences.",
  },
  {
    icon: Music,
    title: "Entertainment & Stage Shows",
    desc: "Curated entertainment, live performances, and stage shows tailored to your theme.",
  },
  {
    icon: Camera,
    title: "Photography & Videography",
    desc: "Capture every moment with professional photography, videography, and highlight reels.",
  },
]

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-20 md:py-28"
    >
      <AboutAnimatedBackground />

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Left — content + why us (balanced height) */}
          <div className="flex flex-col justify-between gap-8">
            <div>
              <SectionHeading
                eyebrow="About SKAURA Event Management"
                title="Crafting Seamless, Unforgettable Experiences"
              />
              <p className="mb-4 text-[15px] leading-relaxed text-foreground/85">
                At SKAURA Event Management, we specialize in creating
                seamless and unforgettable experiences for corporate events, campus
                celebrations, and once-in-a-lifetime weddings. With a passionate team
                and over <strong className="text-primary">4 years of experience</strong>, we
                handle every detail with precision, creativity, and care.
              </p>
              <p className="mb-6 text-[15px] leading-relaxed text-foreground/85">
                Whether you are hosting an important conference, celebrating an academic
                milestone, or planning an intimate social gathering, our end-to-end
                services ensure each moment is beautifully curated and joyfully remembered.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex gap-3 rounded-xl bg-white/80 p-4 shadow-sm ring-1 ring-sky-200/60 backdrop-blur-sm">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                  <div>
                    <h4 className="font-semibold text-primary">End-to-End Solutions</h4>
                    <p className="text-sm text-muted-foreground">
                      From concept to wrap-up, our team handles it all.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 rounded-xl bg-white/80 p-4 shadow-sm ring-1 ring-sky-200/60 backdrop-blur-sm">
                  <Gem className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                  <div>
                    <h4 className="font-semibold text-primary">Personalized &amp; Flexible</h4>
                    <p className="text-sm text-muted-foreground">
                      Customized solutions and flexible packages for every budget.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div id="why-us" className="animate-on-scroll gradient-border">
              <Card className="h-full rounded-[1.2rem] border-0 bg-white/85 shadow-lg backdrop-blur-md">
                <CardContent className="p-6">
                  <span className="mb-3 inline-block rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                    Why Choose SKAURA Event Management?
                  </span>
                  <ul className="grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
                    <li>
                      <strong className="text-foreground">Experienced Team:</strong> Skilled
                      professionals manage planning, catering, and execution.
                    </li>
                    <li>
                      <strong className="text-foreground">Customized Solutions:</strong> Every
                      event tailored to your goals and culture.
                    </li>
                    <li>
                      <strong className="text-foreground">Quality &amp; Reliability:</strong>{" "}
                      Uncompromising standards in food, décor, and entertainment.
                    </li>
                    <li>
                      <strong className="text-foreground">On-Time, Every Time:</strong>{" "}
                      Punctual setup and flawless execution.
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Right — single collage frame */}
          <div className="animate-on-scroll flex h-full min-h-[420px] lg:min-h-[560px]">
            <AboutImageCollage />
          </div>
        </div>
      </div>
    </section>
  )
}

export function CorporateSection() {
  return (
    <section id="corporate-events" className="relative overflow-hidden py-20 text-white md:py-24">
      <CorporateAnimatedBackground />

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid items-stretch gap-12 lg:grid-cols-2">
          <div className="animate-on-scroll flex flex-col justify-center">
            <SectionHeading
              eyebrow="Corporate Events"
              title="High-Impact Corporate Experiences"
              description="At SKAURA Event Management, we specialize in creating seamless and unforgettable corporate experiences — from strategic conferences to high-energy RNR nights."
              dark
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {corporateServices.map((s) => (
                <div key={s.title} className="flex gap-3">
                  <s.icon className="mt-1 h-5 w-5 shrink-0 text-secondary" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">{s.title}</h4>
                    <p className="text-xs text-white/70">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="animate-on-scroll flex h-full min-h-[420px] lg:min-h-[520px]">
            <CorporateImageSlider />
          </div>
        </div>
      </div>
    </section>
  )
}
