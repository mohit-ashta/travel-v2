import { Card, CardContent } from "@/components/ui/card";
import { WaveUpDivider } from "@/lib/svg/layer";

export function FeaturesSection() {
  const features = [
    {
      icon: "🎯",
      title: "Celebrating 40 Years of Adventure Travel",
      description:
        "Four decades of creating unforgettable travel experiences around the globe.",
    },
    {
      icon: "🌍",
      title: "Trusted",
      description:
        "30 Years of organizing fully licensed and fully insured 100% guaranteed adventures.",
    },
    {
      icon: "🌎",
      title: "Worldwide",
      description:
        "500 Guided Group and Self-Guided adventures in 100 countries.",
    },
    {
      icon: "🌱",
      title: "Sustainable",
      description:
        "100% carbon offsetting. Caring for the environment and local communities.",
    },
  ];

  return (
    <>
      <section className="py-20 px-6 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-sm font-semibold text-primary mb-2 uppercase tracking-wide">
              Why Choose Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="border-primary/50 border-dashed bg-transparent shadow-xl transform transition duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer"
              >
                <CardContent className="text-center p-6">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="font-bold text-lg mb-3 text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <WaveUpDivider
        colorClasses={["text-gray-500", "text-gray-700", "text-gray-900"]}
      />
    </>
  );
}
