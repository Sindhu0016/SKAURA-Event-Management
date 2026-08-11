import { images } from "@/data/site"

export function AboutImageCollage() {
  return (
    <div className="group relative h-full w-full min-h-[420px] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/60 lg:min-h-[560px]">
      <img
        src={images.about.collage}
        alt="SKAURA Event Management wedding décor and celebrations collage"
        className="image-hd h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
        loading="eager"
        decoding="async"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-5 py-4">
        <p className="text-sm font-medium text-white">
          Weddings, Décor &amp; Unforgettable Celebrations
        </p>
      </div>
    </div>
  )
}
