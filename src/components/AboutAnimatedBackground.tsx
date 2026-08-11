export function AboutAnimatedBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="about-sky-animate absolute inset-0" />
      <div className="about-sky-orb about-sky-orb-1" />
      <div className="about-sky-orb about-sky-orb-2" />
      <div className="about-sky-orb about-sky-orb-3" />
      <div className="absolute inset-0 bg-white/40 backdrop-blur-[1px]" />
    </div>
  )
}
