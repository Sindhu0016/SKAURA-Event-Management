import { useEffect } from "react"

export function ParticleLayer({ count = 40 }: { count?: number }) {
  useEffect(() => {
    const layer = document.getElementById("particle-layer")
    if (!layer) return

    layer.innerHTML = ""
    for (let i = 0; i < count; i++) {
      const p = document.createElement("span")
      p.className = "particle"
      const xOffset = `${Math.random() * 100}vw`
      p.style.left = `${Math.random() * 100}vw`
      p.style.setProperty("--x-offset", xOffset)
      p.style.animationDuration = `${18 + Math.random() * 16}s`
      p.style.animationDelay = `${Math.random() * 20}s`
      layer.appendChild(p)
    }
  }, [count])

  return (
    <div
      id="particle-layer"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
    />
  )
}
