import { Button } from "@/components/ui/button";
import WaveDivider from "@/lib/svg/layer";
import Image from "next/image";

export function TravelDreams() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Bringing Your Travel Dreams To Life
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              At Tour and Travel, we believe that travel is more than just
              visiting new places—it's about creating memories that last a
              lifetime. Our expert team crafts personalized adventures that
              match your dreams and exceed your expectations.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              From exotic destinations to cultural immersions, we handle every
              detail so you can focus on what matters most: experiencing the
              world.
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Start Planning
            </Button>
          </div>

          <div className="relative">
            <Image
              src="./moutain1.avif"
              alt="Mountain Adventure"
              className="w-full h-96 object-cover rounded-lg"
              width={500}
              height={500}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
