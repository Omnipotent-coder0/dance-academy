"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play, X } from "lucide-react"

export function VideoGallery() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null)

  const videos = [
    {
      id: "1",
      title: "Ballet Performance - Swan Lake",
      thumbnail: "/ballet-dancers-performing-swan-lake.jpg",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },
    {
      id: "2",
      title: "Hip-Hop Battle Championship",
      thumbnail: "/hip-hop-dancers-in-battle-formation.jpg",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },
    {
      id: "3",
      title: "Contemporary Dance Showcase",
      thumbnail: "/contemporary-dancers-in-flowing-motion.jpg",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },
    {
      id: "4",
      title: "Salsa Night Performance",
      thumbnail: "/salsa-dancers-in-colorful-costumes.jpg",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },
    {
      id: "5",
      title: "Jazz Dance Recital",
      thumbnail: "/jazz-dancers-in-synchronized-routine.jpg",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },
    {
      id: "6",
      title: "Tap Dance Workshop",
      thumbnail: "/tap-dancers-with-metal-shoes.jpg",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },
  ]

  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Video Gallery</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Watch our students and instructors in action. From performances to practice sessions, see the passion and
            skill that defines our dance academy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <Card key={video.id} className="group cursor-pointer overflow-hidden">
              <CardContent className="p-0 relative">
                <div className="relative overflow-hidden">
                  <img
                    src={video.thumbnail || "/placeholder.svg"}
                    alt={video.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Button size="lg" className="rounded-full" onClick={() => setSelectedVideo(video.videoUrl)}>
                      <Play className="h-6 w-6 ml-1" />
                    </Button>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-foreground">{video.title}</h3>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Video Modal */}
        {selectedVideo && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="relative w-full max-w-4xl aspect-video">
              <Button
                variant="ghost"
                size="sm"
                className="absolute -top-12 right-0 text-white hover:text-white"
                onClick={() => setSelectedVideo(null)}
              >
                <X className="h-6 w-6" />
              </Button>
              <iframe src={selectedVideo} className="w-full h-full rounded-lg" allowFullScreen title="Dance Video" />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
