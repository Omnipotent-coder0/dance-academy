import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function ClassesSection() {
  const classes = [
    {
      name: "Ballet",
      slug: "ballet",
      description:
        "Classical ballet technique focusing on grace, precision, and artistic expression. Perfect foundation for all dance styles.",
      levels: ["Beginner", "Intermediate", "Advanced"],
      image: "/ballet-dancers-at-barre.jpg",
    },
    {
      name: "Hip-Hop",
      slug: "hip-hop",
      description: "Urban dance styles with high energy movements, freestyle elements, and contemporary music.",
      levels: ["Beginner", "Intermediate", "Advanced"],
      image: "/hip-hop-dancers-in-studio.jpg",
    },
    {
      name: "Salsa",
      slug: "salsa",
      description: "Passionate Latin dance with intricate footwork, partner work, and infectious rhythms.",
      levels: ["Beginner", "Intermediate"],
      image: "/salsa-dancing-couple.jpg",
    },
    {
      name: "Contemporary",
      slug: "contemporary",
      description:
        "Expressive modern dance combining ballet technique with creative movement and emotional storytelling.",
      levels: ["Intermediate", "Advanced"],
      image: "/contemporary-dance.png",
    },
    {
      name: "Jazz",
      slug: "jazz",
      description: "Dynamic dance style with sharp movements, leaps, and theatrical expression set to upbeat music.",
      levels: ["Beginner", "Intermediate", "Advanced"],
      image: "/jazz-dance-performance.jpg",
    },
    {
      name: "Tap",
      slug: "tap",
      description: "Rhythmic dance creating music through metal taps on shoes, developing timing and coordination.",
      levels: ["Beginner", "Intermediate"],
      image: "/tap-dancing-feet-close-up.jpg",
    },
  ]

  return (
    <section id="classes" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Dance Programs</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Explore our diverse range of dance styles, each taught by experienced professionals who are passionate about
            sharing their expertise and love for movement.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {classes.map((danceClass, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video overflow-hidden">
                <img
                  src={danceClass.image || "/placeholder.svg"}
                  alt={`${danceClass.name} class`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-xl">{danceClass.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 text-pretty">{danceClass.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {danceClass.levels.map((level) => (
                    <Badge key={level} variant="secondary">
                      {level}
                    </Badge>
                  ))}
                </div>
                <Link href={`/classes/${danceClass.slug}`}>
                  <Button variant="outline" className="w-full bg-transparent">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
