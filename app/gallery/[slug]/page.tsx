import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Play } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

const galleryData = {
  ballet: {
    name: "Ballet",
    description: "Graceful movements and classical technique captured in our ballet classes",
    images: [
      { src: "/ballet-dancers-at-barre.jpg", alt: "Ballet dancers practicing at the barre", type: "image" },
      { src: "/ballet-dancers-performing-swan-lake.jpg", alt: "Ballet performance of Swan Lake", type: "image" },
      { src: "/placeholder-eh5oy.png", alt: "Ballet warm-up exercises", type: "image" },
      { src: "/placeholder-msv7r.png", alt: "Students practicing arabesque", type: "image" },
      { src: "/ballet-recital-performance-on-stage.jpg", alt: "Ballet recital performance", type: "video" },
      { src: "/placeholder-07js1.png", alt: "Pointe work technique", type: "image" },
    ],
  },
  "hip-hop": {
    name: "Hip-Hop",
    description: "High-energy urban dance moves and freestyle sessions",
    images: [
      { src: "/hip-hop-dancers-in-studio.jpg", alt: "Hip-hop dancers in studio", type: "image" },
      { src: "/hip-hop-dancers-in-battle-formation.jpg", alt: "Hip-hop battle formation", type: "image" },
      { src: "/placeholder-s74ya.png", alt: "Hip-hop dance battle", type: "video" },
      { src: "/placeholder-qhi94.png", alt: "Freestyle session", type: "image" },
      { src: "/placeholder-84zzd.png", alt: "Choreography practice", type: "image" },
      { src: "/placeholder-3et7p.png", alt: "Street dance performance", type: "video" },
    ],
  },
  salsa: {
    name: "Salsa",
    description: "Passionate Latin dance with intricate partner work",
    images: [
      { src: "/salsa-dancing-couple.jpg", alt: "Salsa dancing couple", type: "image" },
      { src: "/placeholder-m2kw6.png", alt: "Partner work practice", type: "image" },
      { src: "/placeholder-fuj7q.png", alt: "Social salsa dancing", type: "video" },
      { src: "/placeholder-t7jt9.png", alt: "Salsa turns and spins", type: "image" },
      { src: "/placeholder-n5ynq.png", alt: "Salsa performance showcase", type: "video" },
      { src: "/placeholder-u1crb.png", alt: "Footwork practice", type: "image" },
    ],
  },
  contemporary: {
    name: "Contemporary",
    description: "Expressive modern dance combining technique with emotional storytelling",
    images: [
      {
        src: "/contemporary-dancers-in-flowing-motion.jpg",
        alt: "Contemporary dancers in flowing motion",
        type: "image",
      },
      { src: "/placeholder-3e42x.png", alt: "Contemporary floor work", type: "image" },
      { src: "/placeholder-b5guz.png", alt: "Emotional expression in dance", type: "video" },
      { src: "/placeholder-jkogx.png", alt: "Dance improvisation", type: "image" },
      { src: "/placeholder.svg?height=400&width=600", alt: "Contemporary partnering", type: "image" },
      { src: "/placeholder.svg?height=400&width=600", alt: "Contemporary performance art", type: "video" },
    ],
  },
  jazz: {
    name: "Jazz",
    description: "Dynamic dance style with sharp movements and theatrical expression",
    images: [
      { src: "/jazz-dance-performance.jpg", alt: "Jazz dance performance", type: "image" },
      { src: "/placeholder.svg?height=400&width=600", alt: "Jazz kicks and leaps", type: "image" },
      { src: "/placeholder.svg?height=400&width=600", alt: "Musical theater jazz", type: "video" },
      { src: "/placeholder.svg?height=400&width=600", alt: "Jazz isolations technique", type: "image" },
      { src: "/placeholder.svg?height=400&width=600", alt: "Broadway style jazz", type: "image" },
      { src: "/placeholder.svg?height=400&width=600", alt: "Competition routine", type: "video" },
    ],
  },
  tap: {
    name: "Tap",
    description: "Rhythmic dance creating music through metal taps on shoes",
    images: [
      { src: "/tap-dancing-feet-close-up.jpg", alt: "Tap dancing feet close-up", type: "image" },
      { src: "/placeholder.svg?height=400&width=600", alt: "Tap rhythm patterns", type: "image" },
      { src: "/placeholder.svg?height=400&width=600", alt: "Tap performance showcase", type: "video" },
      { src: "/placeholder.svg?height=400&width=600", alt: "Tap class practice", type: "image" },
      { src: "/placeholder.svg?height=400&width=600", alt: "Tap improvisation", type: "image" },
      { src: "/placeholder.svg?height=400&width=600", alt: "Tap ensemble performance", type: "video" },
    ],
  },
}

export default function ClassGalleryPage({ params }: { params: { slug: string } }) {
  const galleryInfo = galleryData[params.slug as keyof typeof galleryData]

  if (!galleryInfo) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-20">
        {/* Header */}
        <section className="py-12 bg-gradient-to-br from-red-50 to-orange-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Gallery
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              {galleryInfo.name} Gallery
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl text-pretty">{galleryInfo.description}</p>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryInfo.images.map((item, index) => (
                <Card key={index} className="overflow-hidden group cursor-pointer hover:shadow-lg transition-shadow">
                  <div className="aspect-video relative overflow-hidden">
                    <img
                      src={item.src || "/placeholder.svg"}
                      alt={item.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {item.type === "video" && (
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                        <div className="bg-white/90 rounded-full p-3">
                          <Play className="w-6 h-6 text-red-500" />
                        </div>
                      </div>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">{item.alt}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-red-500 to-orange-500 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Join Our {galleryInfo.name} Classes?</h2>
            <p className="text-xl mb-8 text-pretty">
              Experience the joy and artistry of {galleryInfo.name.toLowerCase()} with our expert instructors.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href={`/classes/${params.slug}`}>
                <Button size="lg" variant="secondary">
                  Learn More About {galleryInfo.name}
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-white text-white hover:bg-white hover:text-red-500"
                >
                  Book a Trial Class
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
