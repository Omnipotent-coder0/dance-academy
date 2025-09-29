import { Button } from "@/components/ui/button"
import Link from "next/link"

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-card to-background"
    >
      <div className="absolute inset-0 bg-[url('/elegant-dancers-in-motion-silhouettes.jpg')] bg-cover bg-center opacity-10"></div>
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 text-balance">
          Where Rhythm Meets <span className="text-primary">Passion</span>
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
          Discover the art of movement at our premier dance academy. From classical ballet to contemporary hip-hop, we
          nurture creativity and inspire excellence in every step.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/contact">
            <Button size="lg" className="text-lg px-8 py-3">
              Join Us Today
            </Button>
          </Link>
          <Link href="/gallery">
            <Button variant="outline" size="lg" className="text-lg px-8 py-3 bg-transparent">
              Watch Classes
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
