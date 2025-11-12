import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { MapPin, Phone, Mail } from "lucide-react"

export default function Contact() {
  return (
    <>
      <Navigation />
      <main className="pt-24">
        <section className="bg-linear-to-br from-primary/25 via-background to-background px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.4em] text-primary">Contact</p>
            <h1 className="mt-4 text-5xl font-bold text-foreground sm:text-6xl">Let's engineer the next generation of tools</h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Share your requirements and our engineering strategists will align a discovery session within one business day.
            </p>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 md:grid-cols-2">
              {/* Contact Information */}
              <div className="space-y-8">
                <div>
                  <h2 className="mb-12 text-3xl font-bold text-foreground">Talk to Gt Construction and Transportation</h2>
                </div>

                <div className="flex gap-4">
                  <MapPin className="mt-1 h-6 w-6 shrink-0 text-primary" />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">Manufacturing campus</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      Unit 151/2, Industrial Automation Park
                      <br />
                      Rampura, Yamunanagar, Haryana 135001
                      <br />
                      India
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Phone className="mt-1 h-6 w-6 shrink-0 text-primary" />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">Direct lines</h3>
                    <ul className="space-y-3">
                      <li>
                        <a href="tel:9896060876" className="text-sm text-muted-foreground transition hover:text-primary">
                          +91 9896060876
                        </a>
                      </li>
                      <li>
                        <a href="tel:9896941876" className="text-sm text-muted-foreground transition hover:text-primary">
                          +91 9896941876
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Mail className="mt-1 h-6 w-6 shrink-0 text-primary" />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">Email</h3>
                    <a href="mailto:engineering@gtconstruction.tools" className="mt-2 inline-block text-sm text-muted-foreground transition hover:text-primary">
                      engineering@gtconstruction.tools
                    </a>
                  </div>
                </div>
              </div>

              {/* Map Placeholder and Hours */}
              <div className="space-y-8">
                <div className="flex h-80 flex-col items-center justify-center rounded-3xl border border-border/70 bg-card/80 p-8 text-center shadow-sm">
                  <MapPin className="mb-4 h-16 w-16 text-primary" />
                  <p className="text-sm text-muted-foreground">
                    On-site engineering labs, automation cells, and Pulse command center are co-located for rapid collaboration.
                  </p>
                </div>

                <div className="rounded-3xl border border-border/70 bg-primary/5 p-8">
                  <h3 className="text-lg font-semibold text-foreground">Response windows</h3>
                  <div className="mt-6 space-y-3 text-sm text-muted-foreground">
                    <div className="flex justify-between">
                      <span>Engineering consultations</span>
                      <span className="font-semibold text-foreground">Mon - Fri / 9 AM - 7 PM IST</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Pulse support desk</span>
                      <span className="font-semibold text-foreground">24/7 globally</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Logistics & spares</span>
                      <span className="font-semibold text-foreground">48 hr dispatch</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-primary/5 px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-2xl font-bold text-foreground">Need immediate tooling support?</h2>
            <p className="mt-4 text-sm text-muted-foreground">
              Call our duty engineer for urgent requirements or to coordinate a rapid deployment kit.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
