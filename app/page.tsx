import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { StatsSection } from "@/components/stats-section"
import { ServicesGrid } from "@/components/services-grid"
import { TestimonialsCarousel } from "@/components/testimonials-carousel"
import { ProcessTimeline } from "@/components/process-timeline"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Navigation />
      <Hero />
      <Features />
      <StatsSection />
      <TestimonialsCarousel />
      <ProcessTimeline />
      <CTA />
      <Footer />
    </>
  )
}
