import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { AboutAnimatedBackground } from "@/components/AboutAnimatedBackground"
import { images } from "@/data/site"
import { SectionHeading } from "./SectionHeading"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const portfolioSlides = images.portfolio.gallery

export function PortfolioSection() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % portfolioSlides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const slide = portfolioSlides[index]

  return (
    <section id="portfolio" className="relative overflow-hidden py-20 md:py-24">
      <AboutAnimatedBackground />
      <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Portfolio"
          title="A Glimpse of Our Completed Projects"
          description="Corporate launches, campus celebrations, dreamy weddings, and gourmet catering stations — curated across cities and venues."
          className="text-center mx-auto"
        />

        <div className="animate-on-scroll relative mx-auto max-w-5xl">
          <div className="relative overflow-hidden rounded-2xl shadow-2xl ring-1 ring-primary/15">
            <div className="relative h-[420px] w-full sm:h-[480px] lg:h-[520px]">
              {portfolioSlides.map((item, i) => (
                <img
                  key={item.src}
                  src={item.src}
                  alt={item.alt}
                  className={cn(
                    "image-hd absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700",
                    i === index ? "opacity-100" : "opacity-0"
                  )}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
              ))}
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6">
              <span className="rounded-full bg-secondary/90 px-3 py-1 text-xs font-semibold text-white">
                {slide.category}
              </span>
              <h3 className="mt-2 text-xl font-semibold text-white">{slide.label}</h3>
            </div>
          </div>

          <div className="absolute right-4 top-1/2 flex -translate-y-1/2 gap-2">
            <Button
              size="icon"
              variant="outline"
              className="border-white/30 bg-black/50 text-white backdrop-blur-sm hover:bg-black/70"
              onClick={() =>
                setIndex((i) => (i - 1 + portfolioSlides.length) % portfolioSlides.length)
              }
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="outline"
              className="border-white/30 bg-black/50 text-white backdrop-blur-sm hover:bg-black/70"
              onClick={() => setIndex((i) => (i + 1) % portfolioSlides.length)}
              aria-label="Next slide"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="mt-4 flex justify-center gap-2">
            {portfolioSlides.map((_, i) => (
              <button
                key={i}
                type="button"
                className={cn(
                  "h-2 rounded-full transition-all",
                  i === index ? "w-8 bg-secondary" : "w-2 bg-primary/25"
                )}
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}