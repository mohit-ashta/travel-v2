import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { TrendingTours } from "@/components/trending-tours"
import { ExploreActivities } from "@/components/explore-activities"
import { Testimonials } from "@/components/testimonials"
import { Statistics } from "@/components/statistics"
import { TravelDreams } from "@/components/travel-dreams"
import { DestinationGallery } from "@/components/destination-gallery"
import { Newsletter } from "@/components/newsletter"
import { FAQ } from "@/components/faq"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <TrendingTours />
      <ExploreActivities />
      <Testimonials />
      <Statistics />
      <TravelDreams />
      <DestinationGallery />
      <Newsletter />
      <FAQ />
      <CTASection />
      <Footer />
    </main>
  )
}
