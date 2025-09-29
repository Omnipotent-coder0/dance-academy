import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, Users, Star, Calendar } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

const classesData = {
  ballet: {
    name: "Ballet",
    description:
      "Classical ballet technique focusing on grace, precision, and artistic expression. Perfect foundation for all dance styles.",
    longDescription:
      "Ballet is the foundation of all dance forms, emphasizing proper technique, posture, and grace. Our ballet program follows the Royal Academy of Dance (RAD) syllabus, ensuring students receive world-class training. From basic positions and movements to advanced variations and pointe work, our experienced instructors guide students through every step of their ballet journey.",
    levels: ["Beginner", "Intermediate", "Advanced"],
    image: "/ballet-dancers-at-barre.jpg",
    duration: "60 minutes",
    classSize: "12 students max",
    benefits: [
      "Improved posture and alignment",
      "Enhanced flexibility and strength",
      "Better coordination and balance",
      "Discipline and focus development",
      "Foundation for other dance styles",
    ],
    schedule: [
      { level: "Beginner", days: "Monday, Wednesday", time: "5:00 PM - 6:00 PM" },
      { level: "Intermediate", days: "Tuesday, Thursday", time: "6:00 PM - 7:00 PM" },
      { level: "Advanced", days: "Monday, Wednesday, Friday", time: "7:00 PM - 8:00 PM" },
    ],
  },
  "hip-hop": {
    name: "Hip-Hop",
    description: "Urban dance styles with high energy movements, freestyle elements, and contemporary music.",
    longDescription:
      "Hip-hop dance is a vibrant and energetic style that originated from street culture. Our hip-hop classes focus on building confidence, creativity, and individual expression while learning foundational moves like popping, locking, breaking, and freestyle. Students will learn choreography to current hits while developing their own unique style and stage presence.",
    levels: ["Beginner", "Intermediate", "Advanced"],
    image: "/hip-hop-dancers-in-studio.jpg",
    duration: "60 minutes",
    classSize: "15 students max",
    benefits: [
      "Increased confidence and self-expression",
      "Cardiovascular fitness improvement",
      "Rhythm and musicality development",
      "Creative freestyle skills",
      "Social connection and community",
    ],
    schedule: [
      { level: "Beginner", days: "Tuesday, Thursday", time: "4:00 PM - 5:00 PM" },
      { level: "Intermediate", days: "Monday, Wednesday", time: "6:00 PM - 7:00 PM" },
      { level: "Advanced", days: "Tuesday, Thursday", time: "7:00 PM - 8:00 PM" },
    ],
  },
  salsa: {
    name: "Salsa",
    description: "Passionate Latin dance with intricate footwork, partner work, and infectious rhythms.",
    longDescription:
      "Salsa is a passionate and social dance that brings people together through rhythm and connection. Our salsa classes teach both leading and following techniques, focusing on proper frame, timing, and the joy of partner dancing. Students will learn traditional salsa patterns, turns, and styling while developing their musicality and social dancing skills.",
    levels: ["Beginner", "Intermediate"],
    image: "/salsa-dancing-couple.jpg",
    duration: "75 minutes",
    classSize: "20 students max",
    benefits: [
      "Social dancing confidence",
      "Partner connection skills",
      "Latin rhythm understanding",
      "Improved coordination",
      "Cultural appreciation",
    ],
    schedule: [
      { level: "Beginner", days: "Friday", time: "6:00 PM - 7:15 PM" },
      { level: "Intermediate", days: "Friday", time: "7:30 PM - 8:45 PM" },
    ],
  },
  contemporary: {
    name: "Contemporary",
    description:
      "Expressive modern dance combining ballet technique with creative movement and emotional storytelling.",
    longDescription:
      "Contemporary dance is an expressive art form that combines elements of ballet, modern, and jazz dance. Our contemporary classes focus on emotional expression, floor work, and creative movement exploration. Students will develop their own artistic voice while learning technique, improvisation, and choreographic skills that tell stories through movement.",
    levels: ["Intermediate", "Advanced"],
    image: "/contemporary-dance.png",
    duration: "75 minutes",
    classSize: "10 students max",
    benefits: [
      "Emotional expression through movement",
      "Creative and artistic development",
      "Improved flexibility and strength",
      "Floor work and partnering skills",
      "Choreographic understanding",
    ],
    schedule: [
      { level: "Intermediate", days: "Wednesday", time: "5:00 PM - 6:15 PM" },
      { level: "Advanced", days: "Saturday", time: "10:00 AM - 11:15 AM" },
    ],
  },
  jazz: {
    name: "Jazz",
    description: "Dynamic dance style with sharp movements, leaps, and theatrical expression set to upbeat music.",
    longDescription:
      "Jazz dance is a high-energy style that combines technique with theatrical performance. Our jazz classes focus on sharp, dynamic movements, leaps, turns, and expressive performance quality. Students will learn classic jazz techniques while exploring contemporary jazz styles, building performance confidence and stage presence.",
    levels: ["Beginner", "Intermediate", "Advanced"],
    image: "/jazz-dance-performance.jpg",
    duration: "60 minutes",
    classSize: "12 students max",
    benefits: [
      "Performance confidence",
      "Dynamic movement skills",
      "Theatrical expression",
      "Strength and flexibility",
      "Stage presence development",
    ],
    schedule: [
      { level: "Beginner", days: "Monday", time: "4:00 PM - 5:00 PM" },
      { level: "Intermediate", days: "Wednesday", time: "6:00 PM - 7:00 PM" },
      { level: "Advanced", days: "Friday", time: "5:00 PM - 6:00 PM" },
    ],
  },
  tap: {
    name: "Tap",
    description: "Rhythmic dance creating music through metal taps on shoes, developing timing and coordination.",
    longDescription:
      "Tap dance is a unique art form where dancers create music with their feet. Our tap classes focus on rhythm, timing, and the joy of making music through movement. Students will learn traditional tap steps, combinations, and improvisation while developing their musicality and rhythmic understanding.",
    levels: ["Beginner", "Intermediate"],
    image: "/tap-dancing-feet-close-up.jpg",
    duration: "60 minutes",
    classSize: "10 students max",
    benefits: [
      "Rhythmic development",
      "Coordination improvement",
      "Musical understanding",
      "Mental agility",
      "Unique artistic expression",
    ],
    schedule: [
      { level: "Beginner", days: "Thursday", time: "4:00 PM - 5:00 PM" },
      { level: "Intermediate", days: "Saturday", time: "11:30 AM - 12:30 PM" },
    ],
  },
}

export default function ClassDetailPage({ params }: { params: { slug: string } }) {
  const classData = classesData[params.slug as keyof typeof classesData]

  if (!classData) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-red-50 to-orange-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
                  {classData.name} Classes
                </h1>
                <p className="text-xl text-muted-foreground mb-8 text-pretty">{classData.longDescription}</p>
                <div className="flex flex-wrap gap-4 mb-8">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-5 h-5" />
                    <span>{classData.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="w-5 h-5" />
                    <span>{classData.classSize}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Star className="w-5 h-5" />
                    <span>{classData.levels.length} Levels</span>
                  </div>
                </div>
                <Link href="/contact">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600"
                  >
                    Book a Trial Class
                  </Button>
                </Link>
              </div>
              <div className="aspect-square overflow-hidden rounded-2xl">
                <img
                  src={classData.image || "/placeholder.svg"}
                  alt={`${classData.name} class`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">Benefits of {classData.name}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {classData.benefits.map((benefit, index) => (
                <Card key={index} className="text-center p-6">
                  <CardContent className="pt-6">
                    <Star className="w-8 h-8 text-orange-500 mx-auto mb-4" />
                    <p className="text-muted-foreground">{benefit}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Schedule Section */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">Class Schedule</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {classData.schedule.map((schedule, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="w-5 h-5" />
                      {schedule.level}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-2">
                      <strong>Days:</strong> {schedule.days}
                    </p>
                    <p className="text-muted-foreground">
                      <strong>Time:</strong> {schedule.time}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Levels Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">Available Levels</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {classData.levels.map((level) => (
                <Badge key={level} variant="secondary" className="text-lg px-6 py-2">
                  {level}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-red-500 to-orange-500 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your {classData.name} Journey?</h2>
            <p className="text-xl mb-8 text-pretty">
              Join our passionate community of dancers and discover the joy of {classData.name.toLowerCase()}.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" variant="secondary">
                  Book a Trial Class
                </Button>
              </Link>
              <Link href={`/gallery/${params.slug}`}>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-white text-white hover:bg-white hover:text-red-500"
                >
                  View Gallery
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
