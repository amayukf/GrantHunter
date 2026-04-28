import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { OnboardingForm } from "@/components/onboarding-form"
import { HowItWorks } from "@/components/how-it-works"
import { Testimonials } from "@/components/testimonials"
import { Footer } from "@/components/footer"
import { ParticleField } from "@/components/particles"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#08080F] relative">
      <ParticleField />
      <div className="relative z-10">
        <Navbar />
        <HeroSection />
        <OnboardingForm />
        <HowItWorks />
        <Testimonials />
        <Footer />
      </div>
    </main>
  )
}
