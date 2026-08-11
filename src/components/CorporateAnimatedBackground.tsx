export function CorporateAnimatedBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="corporate-bg-animate absolute inset-0" />
      <div className="corporate-bg-orb corporate-bg-orb-silver" />
      <div className="corporate-bg-orb corporate-bg-orb-green" />
      <div className="corporate-bg-orb corporate-bg-orb-orange" />
      <div className="corporate-bg-orb corporate-bg-orb-red" />
    </div>
  )
}
