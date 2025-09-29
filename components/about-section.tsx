import { Card, CardContent } from "@/components/ui/card"
import { Heart, Users, Award } from "lucide-react"

export function AboutSection() {
  const features = [
    {
      icon: Heart,
      title: "Passionate Teaching",
      description: "Our instructors bring years of professional experience and genuine love for dance to every class.",
    },
    {
      icon: Users,
      title: "Inclusive Community",
      description: "We welcome dancers of all ages, backgrounds, and skill levels in our supportive environment.",
    },
    {
      icon: Award,
      title: "Excellence in Training",
      description:
        "Our students regularly compete and perform at regional and national levels with outstanding results.",
    },
  ]

  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">About Our Academy</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Founded in 2010, School of Dance has been nurturing artistic expression and technical excellence in our
            vibrant community. We believe dance is more than movement—it's a language of the soul.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-8">
                <feature.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-card rounded-lg p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-card-foreground mb-4">Our Mission</h3>
              <p className="text-card-foreground mb-6 text-pretty">
                To inspire and empower individuals through the transformative art of dance, fostering creativity,
                confidence, and community while maintaining the highest standards of artistic and technical training.
              </p>
              <p className="text-card-foreground text-pretty">
                Whether you're taking your first dance steps or preparing for a professional career, we're here to
                support your journey with expert instruction, state-of-the-art facilities, and a welcoming community
                that celebrates every achievement.
              </p>
            </div>
            <div className="relative">
              <img
                src="/dance-studio-with-mirrors-and-barres.jpg"
                alt="Dance studio interior"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
