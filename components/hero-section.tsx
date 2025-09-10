import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/stunning-tropical-landscape-with-boat-on-turquoise.png')`,
        }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-2xl mx-auto px-6">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
      The Adventure 
          <br />
       Travel Specialists
        </h1>
        <p className="text-lg md:text-xl mb-8 text-white/90">
        Journey to spectacular destinations and create memories that last a lifetime with our tailor-made tours.
        </p>
        <Button className="bg-primary hover:bg-primary/90 text-white px-8 py-4 text-lg rounded-full">
          Choose a Destination
        </Button>
      </div>

      {/* Traveler Award Badge */}
      <div className="absolute top-20 right-8 md:right-20 border-2 border-white rounded-full shadow-2xl transform transition duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer">
        <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xs text-center leading-tight">
          Traveler
          <br />
          Choice
          <br />
          2025
        </div>
      </div>
    </section>
    
  )
}
