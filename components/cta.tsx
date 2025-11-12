import Link from "next/link"
import { Button } from "@/components/ui/button"

export function CTA() {
  return (
    <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-10 bg-linear-to-br from-primary/15 via-transparent to-accent/20" aria-hidden />
      <div className="mx-auto max-w-5xl rounded-3xl border border-border/70 bg-card/80 p-12 text-center shadow-xl">
        <p className="text-sm font-semibold uppercase tracking-[0.4em] text-primary">Bring your next tool to life</p>
        <h2 className="mt-4 text-balance text-4xl font-bold text-foreground sm:text-5xl">
          Ready for a custom tooling program built around your crew?
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          Partner with Gt Construction and Transportation to co-engineer the next generation of high-impact construction tools. Our production
          cells, analytics platform, and field teams are ready to deploy.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/contact">
            <Button className="h-12 rounded-full bg-primary px-8 text-lg font-semibold text-primary-foreground shadow-lg shadow-primary/30 hover:bg-primary/90">
              Request a discovery call
            </Button>
          </Link>
          <Link href="/projects" className="inline-flex h-12 items-center rounded-full border border-primary/40 px-6 text-sm font-semibold text-primary hover:bg-primary/10">
            View product portfolio
          </Link>
        </div>
      </div>
    </section>
  )
}
