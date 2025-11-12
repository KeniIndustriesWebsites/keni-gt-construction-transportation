import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="rounded-full border border-background/30 bg-background/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em]">
                Gt Construction and Transportation
              </span>
              <span className="text-lg font-semibold">Tools</span>
            </Link>
            <p className="max-w-md text-sm text-background/80">
              We engineer, manufacture, and support high-impact construction tooling platforms. From alloy science to
              analytics, Gt Construction and Transportation keeps crews productive in the toughest environments.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-background/70">Navigate</h4>
            <ul className="mt-4 space-y-3 text-sm text-background/80">
              <li>
                <Link href="/about" className="transition hover:text-background">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-background">
                  Capabilities
                </Link>
              </li>
              <li>
                <Link href="/projects" className="transition hover:text-background">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-background">
                  Request a quote
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-background/70">Contact</h4>
              <ul className="mt-4 space-y-2 text-sm text-background/80">
                <li>
                  <a href="tel:9896060876" className="transition hover:text-background">
                    +91 98960 60876
                  </a>
                </li>
                <li>
                  <a href="tel:9896941876" className="transition hover:text-background">
                    +91 98969 41876
                  </a>
                </li>
                <li>
                  <a href="mailto:engineering@gtconstruction.tools" className="transition hover:text-background">
                    engineering@gtconstruction.tools
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-background/70">Manufacturing hub</h4>
              <p className="mt-4 text-sm text-background/80">
                Unit 151/2, Industrial Automation Park
                <br />
                Rampura, Yamunanagar, Haryana 135001
                <br />
                India
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-background/20 pt-6 text-center text-xs text-background/70">
          <p>&copy; 2025 Gt Construction and Transportation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
