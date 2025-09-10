import { Star } from "lucide-react";

export function Testimonials() {
  return (
    <section className="py-16 bg-gradient-to-r from-blue-50 to-green-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our Happy Traveler
          </h2>
        </div>

        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="w-6 h-6 fill-yellow-400 text-yellow-400"
              />
            ))}
          </div>

          <blockquote className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed">
            "After embarking on our tours with Tour and Travel and team, being through
            Europe in just one week and team, they are the best travel agency I
            have ever worked with."
          </blockquote>

          <div className="flex items-center justify-center">
            <img
              src="/professional-headshot-of-happy-customer.png"
              alt="Customer"
              className="w-12 h-12 rounded-full mr-4"
            />
            <div className="text-left">
              <div className="font-semibold">John Smith</div>
              <div className="text-gray-600 text-sm">Travel Enthusiast</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
