import { Factory, Layers, ShieldCheck, LineChart } from "lucide-react"

const features = [
  {
    icon: Factory,
    title: "Precision manufacturing",
    description: "High-throughput CNC machining, forging, and finishing optimized for extreme construction loads.",
  },
  {
  icon: Layers,
    title: "Modular ecosystems",
    description: "Interchangeable power cores and attachments keep every jobsite application under one platform.",
  },
  {
    icon: ShieldCheck,
    title: "Lifecycle reliability",
    description: "Thermal coatings, impact dampening, and telematics deliver 5-year uptime guarantees out of the box.",
  },
  {
    icon: LineChart,
    title: "Data-driven uptime",
  description: "Onboard sensors feed into Gt Construction and Transportation Pulse to forecast maintenance windows and prevent downtime.",
  },
]

export function Features() {
  return (
    <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.4em] text-primary">Why Gt Construction and Transportation</p>
          <h2 className="mt-4 text-balance text-4xl font-bold text-foreground sm:text-5xl">Built for crews who cannot stop</h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="group relative overflow-hidden rounded-2xl border border-border/70 bg-card/80 p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-2xl"
              >
                <div className="absolute -right-10 -top-16 h-40 w-40 rounded-full bg-primary/10 blur-2xl transition group-hover:bg-primary/20" aria-hidden />
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-card-foreground">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                <div className="mt-8 h-px w-full bg-linear-to-r from-transparent via-border/80 to-transparent" aria-hidden />
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground/70">
                  Field-proven advantage
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
