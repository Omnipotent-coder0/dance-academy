import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function GallerySection() {
  const galleryItems = [
    {
      type: "image",
      src: "/ballet-performance-on-stage.jpg",
      alt: "Ballet performance",
      title: "Ballet Classes",
      slug: "ballet",
      description: "Classical technique and graceful movements",
    },
    {
      type: "image",
      src: "/hip-hop-dance-competition.jpg",
      alt: "Hip-hop competition",
      title: "Hip-Hop Classes",
      slug: "hip-hop",
      description: "Urban dance and freestyle expression",
    },
    {
      type: "image",
      src: "/contemporary-dance-rehearsal.jpg",
      alt: "Contemporary rehearsal",
      title: "Contemporary Classes",
      slug: "contemporary",
      description: "Modern dance and emotional storytelling",
    },
    {
      type: "image",
      src: "/salsa-dance-social-event.jpg",
      alt: "Salsa social",
      title: "Salsa Classes",
      slug: "salsa",
      description: "Passionate Latin dance and partner work",
    },
    {
      type: "image",
      src: "/jazz-dance-class-in-studio.jpg",
      alt: "Jazz class",
      title: "Jazz Classes",
      slug: "jazz",
      description: "Dynamic movements and theatrical expression",
    },
    {
      type: "image",
      src: "/tap-dance-performance-close-up.jpg",
      alt: "Tap performance",
      title: "Tap Classes",
      slug: "tap",
      description: "Rhythmic dance creating music with feet",
    },
  ]

  return (
    <section id="gallery" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Gallery</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Explore our dance classes through photos and videos. Each gallery showcases the unique style, technique, and
            artistry of our different dance programs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <Card key={index} className="overflow-hidden group hover:shadow-lg transition-shadow">
              <div className="aspect-video overflow-hidden">
                <img
                  src={item.src || "/placeholder.svg"}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-card-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                <Link href={`/gallery/${item.slug}`}>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    View Gallery
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Want to see more? Follow us on social media for daily updates!</p>
          <div className="flex justify-center space-x-4">
            <a href="#" className="text-primary hover:text-primary/80 transition-colors">
              Instagram
            </a>
            <a href="#" className="text-primary hover:text-primary/80 transition-colors">
              Facebook
            </a>
            <a href="#" className="text-primary hover:text-primary/80 transition-colors">
              YouTube
            </a>
            <a href="#" className="text-primary hover:text-primary/80 transition-colors">
              TikTok
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
