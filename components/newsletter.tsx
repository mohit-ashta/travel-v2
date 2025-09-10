import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import WaveDownDivider from "@/lib/svg/layer";

export function Newsletter() {
  return (
    <>
      <section className="py-16 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/placeholder-co9n2.png')",
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Don't miss a thing!
            </h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto">
              Get update to special deals and exclusive offers. Sign up to our
              newsletter!
            </p>

            <div className="max-w-md mx-auto flex gap-4">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-white text-gray-900"
              />
              <Button className="bg-primary hover:bg-primary/90 px-8">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>
      <WaveDownDivider
        colorClasses={["text-gray-500", "text-gray-700", "text-gray-900"]}
      />
    </>
  );
}
