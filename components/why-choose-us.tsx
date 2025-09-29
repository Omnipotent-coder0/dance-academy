import { Card, CardContent } from "@/components/ui/card"

export function WhyChooseUs() {
  const features = [
    {
      icon: "🏆",
      title: "Expert Instructors",
      description: "Learn from professionally trained dancers with years of performance and teaching experience.",
    },
    {
      icon: "🎭",
      title: "Performance Opportunities",
      description: "Showcase your skills in our annual recitals and community performances throughout Delhi.",
    },
    {
      icon: "🏢",
      title: "State-of-the-Art Studios",
      description: "Practice in our spacious, air-conditioned studios with professional sound systems and mirrors.",
    },
    {
      icon: "👥",
      title: "Supportive Community",
      description: "Join a welcoming community of dancers who encourage growth and celebrate achievements together.",
    },
    {
      icon: "📅",
      title: "Flexible Scheduling",
      description: "Choose from morning, afternoon, and evening classes to fit your busy lifestyle.",
    },
    {
      icon: "🎯",
      title: "All Skill Levels",
      description: "From complete beginners to advanced dancers, we have programs tailored for every level.",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose School of Dance?</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            We're more than just a dance studio - we're a community dedicated to nurturing your passion for dance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-md transition-shadow duration-300">
              <CardContent className="pt-8">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground text-pretty">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
