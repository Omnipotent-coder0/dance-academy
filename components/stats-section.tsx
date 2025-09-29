export function StatsSection() {
  const stats = [
    { number: "500+", label: "Happy Students" },
    { number: "15+", label: "Dance Styles" },
    { number: "8", label: "Expert Instructors" },
    { number: "12", label: "Years of Excellence" },
  ]

  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Journey in Numbers</h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto text-pretty">
            Over a decade of inspiring dancers and building Delhi's most vibrant dance community.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
              <div className="text-lg opacity-90">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
