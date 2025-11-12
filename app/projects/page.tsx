import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { MapPin, Calendar, Zap } from "lucide-react"

export default function Products() {
  const products = [
  // Existing products...
  {
    title: "ProMax Cordless Hammer Drill",
    category: "Drilling Tools",
    description: "Heavy-duty cordless hammer drill with brushless motor, 2-speed gearbox, and LED work light.",
    year: "2025",
    location: "Global",
    scale: "Torque: 2,100 Nm",
    status: "In production",
    details: "Includes 2x 5.0Ah Li-ion batteries and fast charger.",
    image: "https://m.media-amazon.com/images/I/51S6FlAljNL._AC_UF1000,1000_QL80_.jpg",
  },
  {
    title: "TitanCut Circular Saw",
    category: "Cutting Tools",
    description: "Precision circular saw with laser guide, dust extraction, and magnesium base plate.",
    year: "2024",
    location: "Europe, North America",
    scale: "Blade: 185mm, 5,200 RPM",
    status: "In production",
    details: "Comes with carbide-tipped blade and carrying case.",
    image: "https://media.diy.com/is/image/Kingfisher/titan-2000w-230v-235mm-corded-circular-saw-ttb287csw~01067354_02c?$MOB_PREV$&$width=284&$height=284",
  },
  {
    title: "SteelGuard Rotary Demolition Hammer",
    category: "Demolition Tools",
    description: "Rotary hammer with active vibration control, SDS-Max chuck, and variable speed trigger.",
    year: "2025",
    location: "APAC, EMEA",
    scale: "Impact Energy: 12.5 J",
    status: "In production",
    details: "Ideal for concrete breaking and heavy demolition.",
    image: "https://m.media-amazon.com/images/I/61Al1p1oADL._AC_UF350,350_QL80_.jpg",
  },
  {
    title: "FlexiLift Electric Hoist",
    category: "Lifting Equipment",
    description: "Compact electric hoist with wireless remote, overload protection, and 12m steel cable.",
    year: "2023",
    location: "Global",
    scale: "Capacity: 1,000 kg",
    status: "In production",
    details: "Remote control range up to 30m, easy ceiling mount.",
    image: "https://m.media-amazon.com/images/I/31vBHCK3GOL._AC_UF1000,1000_QL80_.jpg",
  },
  {
    title: "SiteMaster Laser Distance Measurer",
    category: "Measuring Tools",
    description: "Digital laser measurer with Bluetooth, backlit display, and memory for 50 measurements.",
    year: "2025",
    location: "Global",
    scale: "Range: 0.05-80m",
    status: "In production",
    details: "Rechargeable battery, USB-C charging, app integration.",
    image: "https://www.chandcompany.in/cdn/shop/files/Screenshot2024-01-27142316_700x.png?v=1706345638",
  },

  // --- New Additions ---
  {
    title: "EcoMix Concrete Mixer Pro",
    category: "Mixing Equipment",
    description: "High-efficiency electric concrete mixer with adjustable drum speed and self-cleaning mode.",
    year: "2025",
    location: "Global",
    scale: "Capacity: 160 L",
    status: "In production",
    details: "Foldable frame for easy transport, heavy-duty steel drum.",
    image: "https://www.ecomix.in/wp-content/uploads/2025/03/Group-1000007122.png",
  },
  {
    title: "BladeRunner Angle Grinder 9000",
    category: "Grinding & Polishing",
    description: "Compact angle grinder with anti-kickback technology and auto-stop carbon brushes.",
    year: "2024",
    location: "Global",
    scale: "Disc Size: 125mm, Speed: 12,000 RPM",
    status: "In production",
    details: "Includes dust guard, side handle, and wrench.",
    image: "https://aegonpower.com/cdn/shop/files/61o0bTUCeqL._SL1500.jpg?v=1707384465&width=1445",
  },
  {
    title: "PowerJack Hydraulic Bottle Jack",
    category: "Lifting Equipment",
    description: "Hydraulic jack for lifting heavy vehicles or equipment, precision valve system for smooth descent.",
    year: "2025",
    location: "Europe, APAC",
    scale: "Load Capacity: 20 Ton",
    status: "In production",
    details: "Rugged steel construction, overload protection valve.",
    image: "https://5.imimg.com/data5/SELLER/Default/2022/9/NW/HV/NB/11064116/45-ton-hydraulic-bottle-jack-500x500.jpg",
  },
  {
    title: "VoltMax Portable Power Station",
    category: "Power Tools Accessories",
    description: "Compact power station for on-site tool charging and emergency power backup.",
    year: "2025",
    location: "North America, EMEA",
    scale: "Output: 1,500W continuous / 3,000W peak",
    status: "In production",
    details: "Multiple AC/DC/USB outputs, solar charging supported.",
    image: "https://outbax.com.au/cdn/shop/files/vps-h2000-1920_a.jpg?v=1716356333&width=1214",
  },
  {
    title: "SmartGuard Safety Helmet",
    category: "Safety Gear",
    description: "Next-gen safety helmet with built-in camera, GPS, and impact alert sensors.",
    year: "2025",
    location: "Pilot programs",
    scale: "Battery: 12 hrs active use",
    status: "Pilot",
    details: "Compatible with mobile app for live monitoring and alerts.",
    image: "https://safetyware.com/wp-content/uploads/2024/12/PROGUARD-Advantage-II-Safety-Helmet-Ratchet-System.png",
  },
  {
    title: "DustZero Industrial Vacuum",
    category: "Site Maintenance",
    description: "Heavy-duty industrial vacuum for dust control and site cleaning with HEPA filtration.",
    year: "2024",
    location: "Global",
    scale: "Suction Power: 3.8 kPa, Capacity: 40L",
    status: "In production",
    details: "Wet/dry dual mode, stainless steel tank, automatic filter cleaning.",
    image: "https://m.media-amazon.com/images/I/61RBqPY+zRL._AC_UF894,1000_QL80_.jpg",
  }
];


  return (
    <>
      <Navigation />
      <main className="pt-24">
        <section className="bg-linear-to-br from-primary/25 via-background to-background px-4 py-20 text-foreground sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.4em] text-primary">Product portfolio</p>
            <h1 className="mt-4 text-5xl font-bold sm:text-6xl">Tooling platforms engineered for relentless uptime</h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Explore the flagship systems, analytics, and ergonomics solutions trusted by high-performance jobsite teams.
            </p>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {products.map((product, index) => (
                <div
                  key={index}
                  className="group flex h-full flex-col rounded-2xl border border-border/70 bg-card/80 p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-2xl"
                >
                  {product.image && (
                    <img
                      src={product.image}
                      alt={product.title}
                      className="mb-4 h-40 w-full object-cover rounded-lg shadow"
                    />
                  )}
                  <div className="mb-4 flex items-start justify-between">
                    <span className="text-sm font-semibold uppercase tracking-[0.3em] text-primary/80">{product.category}</span>
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {product.status}
                    </span>
                  </div>

                  <h3 className="mb-2 text-xl font-semibold text-card-foreground transition group-hover:text-primary">
                    {product.title}
                  </h3>

                  <p className="mb-6 grow text-sm leading-relaxed text-muted-foreground">{product.description}</p>

                  <div className="space-y-3 border-t border-border/70 pt-6 text-sm">
                    <div className="flex items-center gap-3">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">{product.year}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">{product.location}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Zap className="h-4 w-4 text-primary" />
                      <span className="font-semibold text-muted-foreground">{product.scale}</span>
                    </div>
                    <p className="pt-2 text-xs italic text-primary/80">{product.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-4xl font-bold text-foreground">Product impact</h2>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {[
                { number: "275+", label: "Active SKUs", icon: "⚙️" },
                { number: "38%", label: "Average lifespan gain", icon: "⚡️" },
                { number: "42", label: "Countries served", icon: "🌍" },
              ].map((stat, idx) => (
                <div key={idx} className="rounded-2xl border border-border/70 bg-card/80 p-8">
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <div className="mb-2 text-3xl font-bold text-primary">{stat.number}</div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
