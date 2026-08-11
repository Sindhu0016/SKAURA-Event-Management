import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/sections/Hero"
import { AboutSection, CorporateSection } from "@/components/sections/AboutCorporate"
import { CateringSection } from "@/components/sections/CateringSection"
import { CampusSection, TeamSection } from "@/components/sections/CampusTeam"
import { WeddingSection, PhotographySection } from "@/components/sections/WeddingSection"
import { PortfolioSection } from "@/components/sections/PortfolioSection"
import { PackagesSection } from "@/components/sections/PackagesEvents"
import { TestimonialsSection } from "@/components/sections/TestimonialsSection"
import { ContactSection, Footer } from "@/components/sections/ContactFooter"
import { useScrollReveal } from "@/hooks/useScrollReveal"

function App() {
  useScrollReveal()

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <CorporateSection />
        <CateringSection />
        <CampusSection />
        <TeamSection />
        <WeddingSection />
        <PhotographySection />
        <PortfolioSection />
        <PackagesSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
