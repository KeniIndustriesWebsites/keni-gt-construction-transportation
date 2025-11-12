"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

export function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  const testimonials = [
    {
      name: "Ananya Rao",
      company: "SkyRise Developers",
      role: "Procurement Director",
  text: "Gt Construction and Transportation's torque platforms cut our core drilling time by 33%. The telemetry feed means zero surprise downtime on high-rise pours.",
      rating: 5,
    },
    {
      name: "Liam Schneider",
      company: "Nordic Infrastructure Group",
      role: "Head of Tooling",
      text: "Rapid prototyping to production in eight weeks. Their team iterated with our crews until the ergonomics were flawless.",
      rating: 5,
    },
    {
      name: "Juhi Malhotra",
      company: "Vertex Mega Projects",
      role: "Site Operations Lead",
      text: "The Pulse analytics suite gave us predictive alerts that extended our breaker fleet lifespan by almost 40%.",
      rating: 5,
    },
    {
      name: "Noah Fernandez",
      company: "Atlas Rail Systems",
      role: "Maintenance Manager",
      text: "Their modular power cores slot directly into our maintenance windows. Swap kits arrive before we need them.",
      rating: 5,
    },
    {
      name: "Sofia Martins",
      company: "Constructiva SA",
      role: "Regional Director",
  text: "From coatings to training, every touchpoint feels engineered. We trust Gt Construction and Transportation whenever the stakes are highest.",
      rating: 5,
    },
  ]

  useEffect(() => {
    if (!isAutoPlay) return

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [isAutoPlay, testimonials.length])

  const next = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length)
    setIsAutoPlay(false)
  }

  const prev = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlay(false)
  }

  const testimonial = testimonials[current]

  return (
    <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-16 text-center">
          <h2 className="text-balance text-4xl font-bold text-foreground sm:text-5xl">Feedback from the field</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Global builders rely on Gt Construction and Transportation platforms to keep their crews producing without compromise.
          </p>
        </div>

        <div
          className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-3xl border border-border/70 bg-card/80 p-10 shadow-xl"
          onMouseEnter={() => setIsAutoPlay(false)}
          onMouseLeave={() => setIsAutoPlay(true)}
        >
          <div className="absolute inset-0 -z-10 bg-linear-to-br from-primary/10 via-transparent to-accent/15" aria-hidden />
          <div>
            <div className="mb-8 flex gap-1">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-primary text-primary" />
              ))}
            </div>
            <p className="text-lg leading-relaxed text-card-foreground">"{testimonial.text}"</p>
          </div>

          <div className="mt-10 grid gap-1 border-t border-border/70 pt-6 text-sm">
            <p className="text-base font-semibold text-card-foreground">{testimonial.name}</p>
            <p className="text-muted-foreground">{testimonial.role}</p>
            <p className="text-primary font-semibold">{testimonial.company}</p>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={prev}
            className="h-12 w-12 rounded-full border-primary/40 bg-transparent text-primary hover:bg-primary/10"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>

          <div className="flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrent(index)
                  setIsAutoPlay(false)
                }}
                className={`h-2 rounded-full transition-all duration-300 ${index === current ? "w-10 bg-primary" : "w-2 bg-muted"}`}
                aria-label={`Show testimonial ${index + 1}`}
              />
            ))}
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={next}
            className="h-12 w-12 rounded-full border-primary/40 bg-transparent text-primary hover:bg-primary/10"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
