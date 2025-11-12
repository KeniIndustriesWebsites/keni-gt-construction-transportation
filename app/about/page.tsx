import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { StatsSection } from "@/components/stats-section"
import { ProcessTimeline } from "@/components/process-timeline"
import { Cpu, Target, ShieldCheck, LineChart } from "lucide-react"

export default function About() {
  const highlights = [
    {
      icon: Target,
      title: "Our vision",
      description: "Empower builders with tool ecosystems that amplify productivity while eliminating unplanned downtime.",
    },
    {
      icon: ShieldCheck,
      title: "Quality systems",
      description: "ISO 9001 and ISO 14001 certified production with digital traceability at every station.",
    },
    {
      icon: Cpu,
      title: "Integrated R&D",
      description: "Materials scientists, firmware engineers, and machinists collaborating inside one campus.",
    },
    {
      icon: LineChart,
      title: "Data-first support",
      description: "Telematics-driven service programs aligned to your project cadence and asset goals.",
    },
  ]

  return (
    <>
      <Navigation />
      <main className="pt-24">
        <section className="bg-linear-to-br from-primary/20 via-background to-background px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.4em] text-primary">About Gt Construction and Transportation</p>
            <h1 className="mt-4 text-balance text-5xl font-bold text-foreground sm:text-6xl">
              Building the future of construction tooling ecosystems
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Gt Construction and Transportation unites advanced engineering, precision manufacturing, and real-time analytics to deliver
              equipment that thrives on the toughest job sites.
            </p>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground">Our story</h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Founded in Yamunanagar's industrial heartland, Gt Construction and Transportation evolved from a specialized machine shop
                into a vertically integrated tooling partner for global builders. The catalysts: relentless curiosity,
                an obsession with uptime, and deep collaboration with the crews who rely on our platforms every shift.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                Over the past decade we have invested heavily in automation, materials science, and embedded systems,
                allowing us to deliver modular ecosystems that scale from metro rail expansions to mega tower builds.
                Our production floors now run 24/7 with live telemetry feeding into Gt Construction and Transportation Pulse, ensuring every tool
                we ship stays mission-ready.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground">Our mission</h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Deliver precision construction tools that extend productivity, heighten safety, and integrate seamlessly
                with digital jobsite operations. We achieve this by owning the entire lifecycle, from design validation to
                predictive service, so that every client gains a measurable edge in the field.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground">Our values</h2>
              <ul className="mt-6 space-y-5">
                {[
                  {
                    title: "Engineering without compromise",
                    desc: "Every component is validated beyond specification so crews never question durability.",
                  },
                  {
                    title: "Partnership in the field",
                    desc: "We co-create with operators, foremen, and maintenance leads to solve the problems they feel daily.",
                  },
                  {
                    title: "Safety as a system",
                    desc: "Ergonomics, vibration control, and compliance are designed into each product from day zero.",
                  },
                  {
                    title: "Data as leverage",
                    desc: "Real-time insights keep your fleet predictable, budgeted, and ready for the next shift.",
                  },
                  {
                    title: "Sustainable fabrication",
                    desc: "Closed-loop processes and energy-efficient cells reduce environmental impact without sacrificing output.",
                  },
                ].map((value, index) => (
                  <li key={index} className="text-lg text-muted-foreground">
                    <span className="mb-1 block font-semibold text-primary">{value.title}</span>
                    <p className="text-base text-muted-foreground/90">{value.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-12 text-center text-4xl font-bold text-foreground">Why partner with Gt Construction and Transportation</h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {highlights.map((highlight, index) => {
                const Icon = highlight.icon
                return (
                  <div key={index} className="rounded-2xl border border-border/70 bg-card/80 p-8 text-center shadow-sm">
                    <Icon className="mx-auto mb-4 h-12 w-12 text-primary" />
                    <h3 className="text-lg font-semibold text-card-foreground">{highlight.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{highlight.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <StatsSection />
        <ProcessTimeline />
      </main>
      <Footer />
    </>
  )
}
