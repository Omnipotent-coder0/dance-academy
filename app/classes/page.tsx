import { Navigation } from "@/components/navigation"
import { ClassesSection } from "@/components/classes-section"
import { Footer } from "@/components/footer"

export default function ClassesPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-16">
        <ClassesSection />
      </main>
      <Footer />
    </div>
  )
}
