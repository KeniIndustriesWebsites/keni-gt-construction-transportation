"use client"

import { useEffect, useState } from "react"
import { Factory, Gauge, ShieldCheck, Globe2 } from "lucide-react"

type AnimatedCounterProps = {
  target: number
  decimals?: number
}

function AnimatedCounter({ target, decimals = 0 }: AnimatedCounterProps) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const increment = target / 50
    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        const factor = 10 ** decimals
        setCount(Math.round(start * factor) / factor)
      }
    }, 30)

    return () => clearInterval(timer)
  }, [decimals, target])

  return typeof decimals === "number" && decimals > 0 ? count.toFixed(decimals) : Math.round(count).toString()
}

export function StatsSection() {
  const stats = [
    {
      icon: Factory,
      value: 275,
      suffix: "+",
      label: "SKUs in active production",
    },
    {
      icon: Gauge,
      value: 38,
      suffix: "%",
      label: "Average increase in tool lifespan",
    },
    {
      icon: ShieldCheck,
      value: 99.6,
      decimals: 1,
      suffix: "%",
      label: "Smart uptime guarantee",
    },
    {
      icon: Globe2,
      value: 42,
      suffix: "+",
  label: "Countries with Gt Construction and Transportation distribution",
    },
  ]

  return (
    <section className="relative overflow-hidden bg-primary px-4 py-20 text-primary-foreground sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-10 bg-linear-to-br from-white/10 via-transparent to-primary/40 opacity-70" aria-hidden />
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.4em] text-primary-foreground/80">Impact metrics</p>
          <h2 className="mt-4 text-balance text-4xl font-bold sm:text-5xl">Manufacturing throughput that keeps crews ahead</h2>
          <p className="mt-4 text-base text-primary-foreground/80">
            Advanced automation, telemetry, and service networks ensure every tool delivers measurable productivity on day one.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="rounded-2xl border border-white/30 bg-white/5 p-8 text-center shadow-lg shadow-black/10 backdrop-blur">
                <Icon className="mx-auto mb-6 h-12 w-12 text-white" />
                <div className="text-4xl font-bold sm:text-5xl">
                  <AnimatedCounter target={stat.value} decimals={stat.decimals} />
                  {stat.suffix}
                </div>
                <p className="mt-3 text-sm text-primary-foreground/80">{stat.label}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
