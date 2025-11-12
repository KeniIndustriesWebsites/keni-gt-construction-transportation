"use client"

import { useState } from "react"
import { Cog, Hammer, Sparkles, Cpu, Radar, Globe2 } from "lucide-react"

export function ServicesGrid() {
  const [hoveredService, setHoveredService] = useState<number | null>(null)

  const services = [
    {
      image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80",
      title: "Cordless Impact Drill",
      description: "High-torque, brushless motor drill with interchangeable lithium battery. Built for heavy-duty construction.",
      features: ["Brushless motor", "2x Li-ion batteries", "LED work light", "Carrying case included"],
    },
    {
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
      title: "Heavy-Duty Work Gloves",
      description: "Cut-resistant, breathable gloves for maximum grip and comfort on any jobsite.",
      features: ["Cut-resistant", "Breathable fabric", "Reinforced palm", "Machine washable"],
    },
    {
      image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
      title: "Laser Distance Measurer",
      description: "Accurate digital laser measurer with backlit display and Bluetooth data export.",
      features: ["Range: 0.05-60m", "Bluetooth export", "Backlit display", "Rechargeable"],
    },
    {
      image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80",
      title: "Multi-Tool Oscillating Kit",
      description: "Versatile oscillating tool with attachments for cutting, sanding, and scraping.",
      features: ["12 attachments", "Variable speed", "Carrying bag", "Quick-change system"],
    },
  ]

  return (
    <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h2 className="text-balance text-4xl font-bold text-foreground sm:text-5xl">Our Products</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Explore our latest, most reliable tools and gear for professionals.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const isHovered = hoveredService === index;
            return (
              <div
                key={index}
                onMouseEnter={() => setHoveredService(index)}
                onMouseLeave={() => setHoveredService(null)}
                onClick={() => setHoveredService(isHovered ? null : index)}
                aria-expanded={isHovered}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border/70 bg-card/80 p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-2xl"
              >
                <div className="absolute -right-10 -top-12 h-32 w-32 rounded-full bg-primary/10 blur-2xl transition group-hover:bg-primary/25" aria-hidden />
                <img
                  src={service.image}
                  alt={service.title}
                  className="mb-5 h-24 w-full object-cover rounded-lg shadow"
                />
                <h3 className="text-xl font-semibold text-card-foreground">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{service.description}</p>

                {isHovered && (
                  <div className="mt-6 rounded-2xl border border-dashed border-primary/50 bg-primary/5 p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Key features</p>
                    <ul className="mt-4 space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  )
}
