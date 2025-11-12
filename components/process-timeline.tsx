"use client"

export function ProcessTimeline() {
  const steps = [
    {
      number: "01",
      title: "Discovery sprint",
      description: "Capture crew feedback, jobsite conditions, and performance targets with our engineering team.",
    },
    {
      number: "02",
      title: "Rapid prototyping",
      description: "Digital twins and small-batch builds validate ergonomics, safety, and durability in real conditions.",
    },
    {
      number: "03",
      title: "Pilot manufacturing",
      description: "Tooling, automation, and quality plans go live with instrumentation for every critical tolerance.",
    },
    {
      number: "04",
      title: "Lifecycle validation",
      description: "Stress, vibration, and environmental testing certify the platform for global field deployment.",
    },
    {
      number: "05",
      title: "Deployment & support",
      description: "Rollout, training, and analytics dashboards keep uptime high and service intervals predictable.",
    },
  ]

  return (
    <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h2 className="text-balance text-4xl font-bold text-foreground sm:text-5xl">From concept to jobsite-ready</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A transparent production cadence keeps your tooling program aligned with schedules and compliance milestones.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-5 md:gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connecting line for desktop */}
              {index < steps.length - 1 && (
                <div className="absolute left-[60%] top-12 hidden h-0.5 w-[calc(100%-60px)] bg-linear-to-r from-primary/40 via-primary/10 to-transparent md:block" />
              )}

              <div className="relative z-10 flex h-full flex-col rounded-2xl border border-border/70 bg-card/80 p-6 shadow-sm">
                <div className="mb-4 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-sm font-semibold text-primary">
                  {step.number}
                </div>
                <h3 className="text-lg font-semibold text-card-foreground">{step.title}</h3>
                <p className="mt-2 grow text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
