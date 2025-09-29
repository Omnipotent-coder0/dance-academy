import { Navigation } from "@/components/navigation"
import { ScheduleSection } from "@/components/schedule-section"
import { Footer } from "@/components/footer"

export default function SchedulePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-16">
        <ScheduleSection />
      </main>
      <Footer />
    </div>
  )
}
