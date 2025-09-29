import { Card, CardContent } from "@/components/ui/card"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Ananya Gupta",
      role: "Ballet Student",
      content:
        "The instructors at School of Dance are incredible! I've grown so much as a dancer in just 6 months. The supportive environment makes all the difference.",
      rating: 5,
    },
    {
      name: "Rohit Mehta",
      role: "Hip-Hop Enthusiast",
      content:
        "Best dance studio in Delhi! The hip-hop classes are energetic and challenging. I love the performance opportunities they provide.",
      rating: 5,
    },
    {
      name: "Kavya Sharma",
      role: "Contemporary Dancer",
      content:
        "School of Dance helped me discover my passion for contemporary dance. The teachers are patient and really care about each student's progress.",
      rating: 5,
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">What Our Students Say</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Hear from our amazing dance community about their journey with us.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow duration-300">
              <CardContent className="pt-6">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">
                      ⭐
                    </span>
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">"{testimonial.content}"</p>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
