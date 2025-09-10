import Image from "next/image";

export function ExploreActivities() {
  const activities = [
    {
      image: "/lighthouse-on-rocky-coast.png",
      title: "Lighthouse Tours",
    },
    {
      image: "/mountain-hiking-trail.png",
      title: "Mountain Hiking",
    },
    {
      image: "/nighttime-cityscape.png",
      title: "City Exploration",
    },
    {
      image: "/tropical-beach-with-clear-water.png",
      title: "Beach Activities",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Explore Activities
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {activities.map((activity, index) => (
            <div key={index} className="text-center">
              <div className="w-52 h-52 mx-auto mb-4 rounded-full overflow-hidden">
                <Image
                  src={activity.image || "/placeholder.svg"}
                  alt={activity.title}
                  className="w-full h-full object-cover"
                  width={100}
                  height={100}
                />
              </div>
              <h3 className="font-semibold">{activity.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
