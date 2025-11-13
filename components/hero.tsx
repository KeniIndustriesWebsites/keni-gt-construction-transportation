import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"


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
        </div>

      </div>
    </section>
  )
}
