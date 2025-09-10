import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Explore? Let's Chat About Your Dream Trip</h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          Our travel experts are ready to help you plan the perfect adventure. Get in touch today!
        </p>
        <Button size="lg" className="bg-primary hover:bg-primary/90">
          Get Started
        </Button>
      </div>
    </section>
  )
}
