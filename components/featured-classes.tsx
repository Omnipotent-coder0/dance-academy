import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export function FeaturedClasses() {
  const featuredClasses = [
    {
      name: "Ballet Fundamentals",
      level: "Beginner",
      duration: "60 mins",
      description: "Learn the grace and technique of classical ballet with our foundational course.",
      image: "/ballet-dancers-performing-swan-lake.jpg",
      nextClass: "Monday 9:00 AM",
      instructor: "Priya Sharma",
    },
    {
      name: "Hip-Hop Fusion",
      level: "Intermediate",
      duration: "75 mins",
      description: "High-energy hip-hop with contemporary influences for dynamic movement.",
      image: "/hip-hop-dancers-in-battle-formation.jpg",
      nextClass: "Tuesday 10:30 AM",
      instructor: "Arjun Singh",
    },
    {
      name: "Contemporary Expression",
      level: "All Levels",
      duration: "90 mins",
      description: "Explore emotional storytelling through fluid contemporary dance techniques.",
      image: "/contemporary-dancers-in-flowing-motion.jpg",
      nextClass: "Friday 1:30 PM",
      instructor: "Meera Kapoor",
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Classes</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Discover our most popular dance classes designed to inspire and challenge dancers at every level.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {featuredClasses.map((classItem, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="aspect-video overflow-hidden">
                <img
                  src={classItem.image || "/placeholder.svg"}
                  alt={classItem.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <CardTitle className="text-xl">{classItem.name}</CardTitle>
                  <Badge variant="secondary">{classItem.level}</Badge>
                </div>
                <div className="flex gap-4 text-sm text-muted-foreground">
                  <span>⏱️ {classItem.duration}</span>
                  <span>👨‍🏫 {classItem.instructor}</span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{classItem.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-primary">Next: {classItem.nextClass}</span>
                  <Button size="sm" asChild>
                    <Link href="/classes">Learn More</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" asChild>
            <Link href="/classes">View All Classes</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
