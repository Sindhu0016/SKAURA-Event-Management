import { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { images } from "@/data/site"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const INTERVAL_MS = 4500

export function PhotographyImageSlider() {
  const slides = images.photography.gallery
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (slides.length <= 1) return
    const timer = setInterval(() => {
      setActiveIndex((i) => (i + 1) % slides.length)
    }, INTERVAL_MS)
    return () => clearInterval(timer)
  }, [slides.length])

  const active = slides[activeIndex]

  const goPrev = () =>
    setActiveIndex((i) => (i - 1 + slides.length) % slides.length)
  const goNext = () => setActiveIndex((i) => (i + 1) % slides.length)

  return (
    <div className="animate-on-scroll relative h-full w-full min-h-[380px] sm:min-h-[440px] lg:min-h-[520px] xl:min-h-[580px]">
      <div className="gradient-border h-full min-h-[inherit]">
        <div className="relative h-full min-h-[inherit] overflow-hidden rounded-[1.15rem] bg-black shadow-2xl ring-1 ring-white/15">
          <div className="relative h-full min-h-[inherit] w-full">
            {slides.map((slide, index) => (
              <img
                key={slide.src}
                src={slide.src}
                alt={slide.alt}
                className={cn(
                  "absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ease-in-out",
                  "image-hd",
                  index === activeIndex ? "opacity-100" : "opacity-0"
                )}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
              />
            ))}

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-5 py-5">
              <p className="text-sm font-medium text-white sm:text-base">{active.label}</p>
            </div>
          </div>

          <div className="absolute bottom-16 right-4 flex gap-2">
            <Button
              size="icon"
              variant="outline"
              className="h-9 w-9 border-white/30 bg-black/50 text-white backdrop-blur-sm hover:bg-black/70"
              onClick={goPrev}
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="outline"
              className="h-9 w-9 border-white/30 bg-black/50 text-white backdrop-blur-sm hover:bg-black/70"
              onClick={goNext}
              aria-label="Next slide"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Go to slide ${index + 1}`}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  index === activeIndex ? "w-8 bg-secondary" : "w-1.5 bg-white/40"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
