import Image from "next/image";

export function DestinationGallery() {
  const destinations = [
    {
      image: "/mountain-hiking-trail-with-scenic-views.png",
      title: "Urban Adventures",
    },
    {
      image: "/modern-bridge.png",
      title: "Architectural Wonders",
    },
    {
      image: "/lighthouse-on-rocky-coast.png",
      title: "Coastal Escapes",
    },
    {
      image: "/modern-bridge.png",
      title: "Historic Landmarks",
    },
    {
      image: "/nighttime-cityscape.png",
      title: "Natural Beauty",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Discover your next dream destinations
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {destinations.map((destination, index) => (
            <div
              key={index}
              className="relative group cursor-pointer overflow-hidden rounded-lg"
            >
              <Image
                src={destination.image || "/placeholder.svg"}
                alt={destination.title}
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                width={500}
                height={500}
              />
              <div className="absolute inset-0 bg-opacity-40 flex items-end p-4">
                <h3 className="text-white font-semibold">
                  {destination.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
