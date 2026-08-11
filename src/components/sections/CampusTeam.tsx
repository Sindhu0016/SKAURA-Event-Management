import { CampusImageSlider } from "@/components/CampusImageSlider"
import { TeamImageMosaic } from "@/components/TeamImageMosaic"
import { SectionHeading } from "./SectionHeading"
import { Card, CardContent } from "@/components/ui/card"

const campusEvents = [
  "Annual Day Functions",
  "Cultural Festivals",
  "Graduation Ceremonies",
  "Teachers' Day / Students' Day",
  "Sports Meets",
  "Educational Seminars & Workshops",
  "Club & Department Celebrations",
  "Orientation & Fresher's Parties",
  "Farewell Events",
]

const processSteps = [
  {
    step: "1. Consultation",
    desc: "We begin by understanding your event goals, vision, and budget.",
  },
  {
    step: "2. Planning & Design",
    desc: "Our creative team curates the theme, décor, and flow to align with your institution's culture.",
  },
  {
    step: "3. Execution",
    desc: "On the big day, our skilled crew handles setup, coordination, and live management.",
  },
  {
    step: "4. Wrap-Up",
    desc: "Post-event, we ensure smooth pack-up and deliver your media assets promptly.",
  },
]

export function CampusSection() {
  return (
    <section id="campus-events" className="section-dark py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid items-stretch gap-12 lg:grid-cols-2">
          <div className="animate-on-scroll flex flex-col gap-6">
            <div>
              <SectionHeading
                eyebrow="School & University Events"
                title="Specialized in Academic & Campus Celebrations"
                description="From concept to completion, SKAURA Event Management brings your academic events to life — annual day, graduation, cultural fest, seminar, or any campus celebration."
                dark
              />

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="mb-2 font-semibold text-white">Event Planning & Setup</h4>
                  <ul className="space-y-1 text-sm text-white/70">
                    <li>• Thematic event design</li>
                    <li>• Creative stage decoration</li>
                    <li>• Backdrops, props & installations</li>
                  </ul>
                  <h4 className="mb-2 mt-4 font-semibold text-white">Hosting & Management</h4>
                  <ul className="space-y-1 text-sm text-white/70">
                    <li>• Skilled anchors & hosts</li>
                    <li>• Guest speaker coordination</li>
                    <li>• Audience engagement & flow control</li>
                  </ul>
                </div>
                <div>
                  <h4 className="mb-2 font-semibold text-white">Sound, Lights & Media</h4>
                  <ul className="space-y-1 text-sm text-white/70">
                    <li>• High-quality sound systems</li>
                    <li>• Custom lighting & special effects</li>
                    <li>• Photography, videography & highlight reels</li>
                  </ul>
                  <h4 className="mb-2 mt-4 font-semibold text-white">Catering Services</h4>
                  <ul className="space-y-1 text-sm text-white/70">
                    <li>• Custom menus & pre-ordered meals</li>
                    <li>• Mini food stalls & live counters</li>
                    <li>• Hygienic, fresh & flavorful catering</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="mb-3 font-semibold text-white">Events We Cover</h4>
                <div className="flex flex-wrap gap-2">
                  {campusEvents.map((e) => (
                    <span
                      key={e}
                      className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs text-white/80"
                    >
                      {e}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div id="process" className="gradient-border">
              <Card className="rounded-[1.2rem] border-0 bg-[#060815] text-white shadow-none">
                <CardContent className="p-6">
                  <span className="mb-4 inline-block rounded-full border border-secondary/40 bg-secondary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-secondary">
                    Our Process
                  </span>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {processSteps.map((s) => (
                      <div key={s.step} className="border-l-2 border-secondary pl-4">
                        <h5 className="text-sm font-semibold text-secondary">{s.step}</h5>
                        <p className="mt-1 text-xs text-white/70">{s.desc}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="animate-on-scroll flex h-full min-h-[420px] lg:min-h-[520px]">
            <CampusImageSlider />
          </div>
        </div>
      </div>
    </section>
  )
}

const teamExpertise = [
  { title: "Weddings", desc: "Full-service planning from engagement to reception" },
  { title: "Corporate Events", desc: "Conferences, RNR nights & product launches" },
  { title: "Social Gatherings", desc: "Birthdays, anniversaries & private celebrations" },
  { title: "Catering Services", desc: "Custom menus, live counters & banquet service" },
  { title: "Photography & Shoots", desc: "Professional photo, video & promotional coverage" },
]

export function TeamSection() {
  return (
    <section id="team" className="section-light py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-10">
          <div className="min-h-0 self-stretch lg:flex lg:min-h-0">
            <TeamImageMosaic />
          </div>
          <div className="animate-on-scroll flex flex-col justify-center space-y-6">
            <SectionHeading
              eyebrow="Our Team"
              title="Experienced Professionals Behind Every Event"
              description="Our team of skilled professionals handles all aspects of event planning, catering, and execution with precision and care — trusted by corporates, institutions, and couples alike."
            />
            <div className="gradient-border">
              <Card className="rounded-[1.2rem] border-0 bg-white shadow-none">
                <CardContent className="p-6">
                  <p className="font-display text-2xl font-semibold text-primary">
                    4+ Years of Experience
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    With over four years in the industry, SKAURA Event Management
                    has successfully delivered memorable events across weddings, corporate
                    functions, and social gatherings — combining creativity with flawless
                    execution.
                  </p>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {teamExpertise.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-xl border border-primary/10 bg-primary/[0.03] px-4 py-3 transition hover:border-secondary/30 hover:bg-secondary/[0.04]"
                      >
                        <p className="text-sm font-semibold text-secondary">{item.title}</p>
                        <p className="mt-1 text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
