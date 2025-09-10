import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star, MapPin, Clock, Users } from "lucide-react";
import Image from "next/image";

export function TrendingTours() {
  const tours = [
    {
      id: 1,
      image: "/elephant-safari-in-jungle.png",
      title: "Jungle Safari Adventure",
      location: "Thailand",
      duration: "7 Days 6 Nights",
      people: "2-8 People",
      rating: 4.8,
      reviews: 156,
      price: "$1,299",
      originalPrice: "$1,599",
    },
    {
      id: 2,
      image: "/tropical-beach-resort.png",
      title: "Tropical Paradise Getaway",
      location: "Maldives",
      duration: "5 Days 4 Nights",
      people: "2-4 People",
      rating: 4.9,
      reviews: 203,
      price: "$2,199",
      originalPrice: "$2,599",
    },
    {
      id: 3,
      image: "/ancient-temple-complex-at-sunset.png",
      title: "Ancient Temples Discovery",
      location: "Cambodia",
      duration: "6 Days 5 Nights",
      people: "4-12 People",
      rating: 4.7,
      reviews: 89,
      price: "$899",
      originalPrice: "$1,199",
    },
    {
      id: 4,
      image: "/mountain-hiking-trail-with-scenic-views.png",
      title: "Mountain Hiking Expedition",
      location: "Nepal",
      duration: "10 Days 9 Nights",
      people: "6-15 People",
      rating: 4.6,
      reviews: 124,
      price: "$1,799",
      originalPrice: "$2,199",
    },
  ];

  return (
    <section className="py-16 bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        <div className="text-end mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Trending Adventure Tours
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tours.map((tour) => (
            <Card
              key={tour.id}
              className="bg-white text-gray-900 overflow-hidden py-0"
            >
              <div className="relative overflow-hidden group">
                <Image
                  src={tour.image || "/placeholder.svg"}
                  alt={tour.title}
                  className="w-full h-48 object-cover transform transition-transform duration-500 group-hover:scale-110"
                  width={500}
                  height={500}
                />
                <div className="absolute top-3 right-3 bg-primary text-white px-2 py-1 rounded text-sm font-semibold">
                  Save $
                  {Number.parseInt(
                    tour.originalPrice.replace("$", "").replace(",", "")
                  ) -
                    Number.parseInt(
                      tour.price.replace("$", "").replace(",", "")
                    )}
                </div>
              </div>

              <CardContent className="p-4">
                <div className="flex items-center gap-1 mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(tour.rating)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    ({tour.reviews})
                  </span>
                </div>

                <h3 className="font-semibold text-lg mb-2">{tour.title}</h3>

                <div className="space-y-1 text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{tour.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{tour.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>{tour.people}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-lg font-bold text-primary">
                      {tour.price}
                    </span>
                    <span className="text-sm text-gray-500 line-through ml-2">
                      {tour.originalPrice}
                    </span>
                  </div>
                </div>

                <Button className="w-full bg-primary hover:bg-primary/90">
                  Book Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
