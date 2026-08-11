import { images } from "@/data/site"
import { cn } from "@/lib/utils"

const tileStyles = ["-rotate-1", "rotate-1", "rotate-1", "-rotate-1"] as const

const objectPositions = [
  "object-[center_35%]",
  "object-center",
  "object-[center_40%]",
  "object-[center_30%]",
] as const

const accentColors = [
  "before:bg-secondary",
  "before:bg-primary",
  "before:bg-accent",
  "before:bg-secondary",
] as const

export function TeamImageMosaic() {
  return (
    <div className="animate-on-scroll team-mosaic-grid h-full min-h-0 w-full flex-1">
      {images.team.gallery.map((item, index) => (
        <div
          key={item.src}
          className={cn(
            "team-mosaic-tile group relative min-h-0",
            tileStyles[index],
            accentColors[index]
          )}
        >
          <div className="relative flex h-full min-h-0 overflow-hidden rounded-2xl bg-white p-1.5 shadow-xl ring-1 ring-black/5 transition duration-500 group-hover:-translate-y-0.5 group-hover:shadow-2xl">
            <img
              src={item.src}
              alt={item.alt}
              className={cn(
                "image-hd absolute inset-1.5 rounded-xl object-cover transition duration-700 group-hover:scale-105",
                objectPositions[index]
              )}
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
            />
            <div className="absolute inset-x-1.5 bottom-1.5 rounded-lg bg-gradient-to-t from-black/80 via-black/45 to-transparent px-2.5 py-2">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-secondary">
                {item.tag}
              </p>
              <p className="text-xs font-medium leading-tight text-white">{item.label}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
