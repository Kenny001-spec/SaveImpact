
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Dashboard } from "@/components/dashboard"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Dashboard />
      </main>
      <Footer />
    </div>
  )
}