export function Statistics() {
  const stats = [
    { number: "45k+", label: "Happy Customers" },
    { number: "60+", label: "Tour Destinations" },
    { number: "1500+", label: "Successful Tours" },
    { number: "150+", label: "Expert Guides" },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.number}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
