import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const highlights = [
  "Alloy-engineered impact systems built for extreme jobsite loads",
  "Modular battery and pneumatic ecosystems across every platform",
  "Predictive maintenance dashboards ready out of the box",
]

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden px-4 pt-32 pb-24 sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-10 bg-linear-to-br from-primary/10 via-transparent to-accent/15" aria-hidden />
      <div className="absolute left-1/2 top-24 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-accent/20 blur-3xl" aria-hidden />
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[minmax(0,1fr)_420px]">
        <div className="space-y-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
            Construction tooling reinvented
          </div>
          <div className="space-y-6">
            <h1 className="text-balance text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
              Precision tools engineered for tougher builds
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Gt Construction and Transportation designs, manufactures, and monitors heavy-duty equipment that empowers field teams to
              build faster, safer, and smarter. From demolition systems to finishing tools, every platform is tuned for
              relentless uptime.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/projects">
              <Button className="h-12 rounded-full bg-primary px-6 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition hover:bg-primary/90">
                Explore product portfolio
              </Button>
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary">
              Talk with engineering
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {highlights.map((point) => (
              <div key={point} className="flex items-start gap-3 rounded-2xl border border-border/70 bg-card/70 p-4 shadow-sm">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-primary" aria-hidden />
                <p className="text-sm text-muted-foreground">{point}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-20 -z-10 rounded-full bg-primary/15 blur-3xl" aria-hidden />
          <div className="rounded-3xl border border-border/60 bg-card/80 p-8 shadow-2xl backdrop-blur">
            <div className="mb-8 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Flagship System</span>
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">TitanX Platform</span>
            </div>
            <h2 className="text-2xl font-semibold text-card-foreground">TitanX Modular Drill Platform</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Adaptive torque delivery with smart load balancing keeps crews cutting through dense aggregate without
              overheating or premature bit wear.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-6 text-sm text-muted-foreground">
              <div>
                <dt className="font-semibold text-card-foreground">Runtime</dt>
                <dd>Up to 14 hrs / charge</dd>
              </div>
              <div>
                <dt className="font-semibold text-card-foreground">Torque</dt>
                <dd>1,900 Nm peak</dd>
              </div>
              <div>
                <dt className="font-semibold text-card-foreground">Telemetry</dt>
                <dd>IoT diagnostics live</dd>
              </div>
              <div>
                <dt className="font-semibold text-card-foreground">Warranty</dt>
                <dd>5-year uptime</dd>
              </div>
            </dl>
            <div className="mt-8 rounded-2xl border border-dashed border-primary/50 bg-primary/5 p-4">
              <p className="text-xs font-semibold uppercase text-primary">Next release</p>
              <p className="mt-1 text-sm text-muted-foreground">Hydraulic core drill with autonomous depth control landing Q1 2026.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
