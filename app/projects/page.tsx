import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { MapPin, Calendar, Zap } from "lucide-react"

export default function Products() {
  const products = [
  

  // --- Products from provided image ---
  {
    title: "Combination Wrench",
    category: "Hand Tools",
    description: "Durable chrome-vanadium combination wrench set for general fastening tasks.",
    year: "2025",
    location: "Global",
    scale: "Sizes: 8mm–24mm (set)",
    status: "In production",
    details: "Polished finish, corrosion resistant.",
    image: "https://res.cloudinary.com/rsc/image/upload/b_rgb:FFFFFF,c_pad,dpr_1.0,f_auto,q_auto,w_700/c_pad,w_700/Y1923695-01",
  },
  {
    title: "Pipe Wrench",
    category: "Plumbing Tools",
    description: "Heavy-duty pipe wrench with serrated jaws for secure pipe grip.",
    year: "2024",
    location: "Global",
    scale: "Length: 14\" / 36cm",
    status: "In production",
    details: "Replaceable jaw inserts.",
    image: "https://m.media-amazon.com/images/I/51bGPHHOoNL.jpg",
  },
  {
    title: "TwinGrip Pliers",
    category: "Hand Tools",
    description: "Multi-purpose pliers for cutting, gripping and bending with cushioned handles.",
    year: "2025",
    location: "Global",
    scale: "Length: 200 mm",
    status: "In production",
    details: "Forged steel, insulated grips.",
    image: "https://m.media-amazon.com/images/I/41xrg89zZ9S._AC_UF350,350_QL80_.jpg",
  },
  {
    title: "Mason's Trowel",
    category: "Masonry Tools",
    description: "High-carbon steel trowel with comfortable handle for smooth mortar application.",
    year: "2024",
    location: "Global",
    scale: "Blade: 220 x 100 mm",
    status: "In production",
    details: "Rust-resistant coating.",
    image: "https://cpimg.tistatic.com/6322571/b/1/mason-brick-trowel.jpg",
  },
  {
    title: "Claw Hammer",
    category: "Hand Tools",
    description: "Balanced claw hammer for framing and general carpentry with shock-absorbing handle.",
    year: "2025",
    location: "Global",
    scale: "Weight: 16 oz",
    status: "In production",
    details: "Fiberglass shaft and anti-vibration grip.",
    image: "https://static.vecteezy.com/system/resources/previews/055/686/852/non_2x/a-classic-claw-hammer-on-transparent-background-free-png.png",
  },
  {
    title: "SoftStrike Mallet",
    category: "Hand Tools",
    description: "Rubber-headed mallet for finishing work and delicate assembly tasks.",
    year: "2024",
    location: "Global",
    scale: "Head Diameter: 60 mm",
    status: "In production",
    details: "Non-marring, comfortable handle.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSu4ACUzTVt7geZdaEBhQfSuBWNslfTicmP6A&s",
  },
  {
    title: "Chisel",
    category: "Woodworking Tools",
    description: "Hardened steel chisel for carving, trimming and joinery with protective cap.",
    year: "2025",
    location: "Global",
    scale: "Blade Widths: 6–32 mm (various)",
    status: "In production",
    details: "Ergonomic handle, polished blade.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Wood_chisels.jpg/500px-Wood_chisels.jpg",
  },
  {
    title: "Paintbrush",
    category: "Painting Tools",
    description: "Professional paintbrush with tapered synthetic bristles for smooth finishes.",
    year: "2024",
    location: "Global",
    scale: "Widths: 25mm, 50mm, 75mm",
    status: "In production",
    details: "Easy-clean synthetic fibers, rust-proof ferrule.",
    image: "https://png.pngtree.com/png-vector/20240831/ourmid/pngtree-paintbrush-clipart-wooden-handle-and-metal-ferrule-digital-painting-illustration-png-image_13685935.png",
  },
  {
    title: "Paint Roller",
    category: "Painting Tools",
    description: "High-density roller cover and ergonomic frame for even paint application.",
    year: "2024",
    location: "Global",
    scale: "Roller Widths: 9\" / 230mm",
    status: "In production",
    details: "Replaceable covers, smooth finish on walls and ceilings.",
    image: "https://m.media-amazon.com/images/I/51q5bbwnGnL.jpg",
  },
  {
    title: "Utility Knife",
    category: "Cutting Tools",
    description: "Retractable utility knife with quick-change blade system and safety lock.",
    year: "2025",
    location: "Global",
    scale: "Blade Type: 18mm snap-off",
    status: "In production",
    details: "Rubberized grip and blade storage.",
    image: "https://clarkehandtools.com/wp-content/uploads/2020/05/UKC-01-scaled.jpg",
  },
  {
    title: "Allen Key Set",
    category: "Hand Tools",
    description: "Foldable hex key set with metric sizes and magnetic holder.",
    year: "2024",
    location: "Global",
    scale: "Sizes: 1.5mm–10mm",
    status: "In production",
    details: "Hardened steel, color-coded sizes.",
    image: "https://lpsis.co.in/images/ProductImages/large/hex-allen-key-set-500x500-1627289734.jpg",
  },
  {
    title: "L-Square",
    category: "Measuring Tools",
    description: "Precision L-square for layout and right-angle verification.",
    year: "2024",
    location: "Global",
    scale: "Length: 300mm / 12\"",
    status: "In production",
    details: "Aluminium body with etched measurements.",
    image: "https://m.media-amazon.com/images/I/511yO3XvsfL.jpg",
  },
  {
    title: "Safety Cone",
    category: "Site Safety",
    description: "High-visibility traffic/safety cone for site demarcation.",
    year: "2025",
    location: "Global",
    scale: "Height: 750 mm",
    status: "In production",
    details: "Reflective bands, UV-stable PVC.",
    image: "https://rukminim2.flixcart.com/image/480/480/knhsgi80/emergency-sign/u/l/w/ldw-2-8kg-trafficcone-pk2-ladwa-original-imag25s6eczr6yup.jpeg?q=90",
  },
  {
    title: "Tape Measure",
    category: "Measuring Tools",
    description: "Robust retractable tape measure with belt clip and lock button.",
    year: "2025",
    location: "Global",
    scale: "Length: 5m / 16ft",
    status: "In production",
    details: "Shockproof case and magnetic hook.",
    image: "https://res.cloudinary.com/rsc/image/upload/b_rgb:FFFFFF,c_pad,dpr_1.0,f_auto,q_auto,w_700/c_pad,w_700/Y7769784-01",
  },
  {
    title: "Spirit Level",
    category: "Measuring Tools",
    description: "Aluminium spirit level with vials for horizontal, vertical and 45° checks.",
    year: "2024",
    location: "Global",
    scale: "Lengths: 600mm / 1200mm",
    status: "In production",
    details: "Shock-absorbing end caps and easy-read vials.",
    image: "https://www.liontoolsmart.com/cdn/shop/products/Freemans-spirit-level-red-1ft-z_51aaccfd-3bbd-4e36-a6f1-f5e23687373f.jpg?v=1612522665",
  },
  {
    title: "C-Clamp",
    category: "Clamping Tools",
    description: "Heavy-duty C-clamp for securing materials during assembly and welding.",
    year: "2024",
    location: "Global",
    scale: "Capacity: 100 mm throat",
    status: "In production",
    details: "Forged steel body with swivel pad.",
    image: "https://images-cdn.ubuy.co.in/633ab555f5f6d67dc83ee159-tekton-1-inch-malleable-iron-c-clamp.jpg",
  },
  {
    title: "Bench Vise",
    category: "Clamping & Workholding",
    description: "Cast-iron bench vise for heavy-duty clamping and machining operations.",
    year: "2025",
    location: "Global",
    scale: "Jaw Width: 125 mm, Throat: 80 mm",
    status: "In production",
    details: "Swivel base and replaceable jaw plates.",
    image: "https://technocart.com/cdn/shop/files/N-160_1.jpg?v=1711340583",
  },
  {
    title: "Handsaw",
    category: "Cutting Tools",
    description: "Premium handsaw with hardened teeth for fast, clean crosscuts.",
    year: "2024",
    location: "Global",
    scale: "Length: 22\" / 560 mm",
    status: "In production",
    details: "Comfort grip handle and rust-resistant blade.",
    image: "https://m.media-amazon.com/images/I/61KUn4TvxbL.jpg",
  },
  {
    title: "Hacksaw",
    category: "Cutting Tools",
    description: "Adjustable hacksaw frame for metal cutting with quick-tension system.",
    year: "2025",
    location: "Global",
    scale: "Blade Length: 300 mm",
    status: "In production",
    details: "Refillable blade and ergonomic handle.",
    image: "https://www.collinsdictionary.com/images/full/hacksaw_565781134_1000.jpg",
  },
  {
    title: "Angle Grinder",
    category: "Power Tools",
    description: "Versatile grinder for cutting, grinding and polishing with safety guard.",
    year: "2025",
    location: "Global",
    scale: "Disc Size: 115mm / 125mm",
    status: "In production",
    details: "Overload protection and soft-start motor.",
    image: "https://cdn.shopify.com/s/files/1/0789/9525/9692/files/EDG-100Nc_5b32af9f-3ecc-4c95-aabe-07d47286deca.jpg?v=1755949250",
  },
  {
    title: "Corded Drill",
    category: "Drilling Tools",
    description: "Reliable corded drill for workshop and site use with variable speed control.",
    year: "2024",
    location: "Global",
    scale: "Power: 650W",
    status: "In production",
    details: "Keyed chuck and forward/reverse control.",
    image: "https://cdn.moglix.com/p/ca4aqn0M5UQ9u-xxlarge.jpg",
  },
  {
    title: "Hand Plane",
    category: "Woodworking Tools",
    description: "Precision bench plane for surface smoothing and trimming.",
    year: "2024",
    location: "Global",
    scale: "Sole Length: 250 mm",
    status: "In production",
    details: "Adjustable mouth and high-carbon blade.",
    image: "https://images-cdn.ubuy.co.in/633fed09a9aeed4f175a554e-kapaini-woodworking-plane-hand.jpg",
  },
  {
    title: "Safety Glasses",
    category: "Personal Protective Equipment",
    description: "Impact-rated safety glasses with anti-fog coating and adjustable temples.",
    year: "2025",
    location: "Global",
    scale: "Lens Rating: ANSI Z87.1",
    status: "In production",
    details: "UV protection and scratch-resistant lens.",
    image: "https://www.eiscolabs.com/cdn/shop/products/qzck33yh0u21gyhomxx0_fe74d6dd-3e5a-4f9c-9064-4284ef57401a_1220x700.jpg?v=1614175650",
  },
  {
    title: "Construction Hard Hat",
    category: "Personal Protective Equipment",
    description: "Durable safety helmet with ratchet suspension and accessory slots.",
    year: "2025",
    location: "Global",
    scale: "Classification: Type I - Class C",
    status: "In production",
    details: "Chin strap ready and sweatband included.",
    image: "https://m.media-amazon.com/images/I/61PH7CsyoML.jpg",
  },
  {
    title: "Earmuffs",
    category: "Personal Protective Equipment",
    description: "Noise-reduction earmuffs for hearing protection on loud sites.",
    year: "2024",
    location: "Global",
    scale: "NRR: 25 dB",
    status: "In production",
    details: "Adjustable headband and comfortable cushions.",
    image: "https://m.media-amazon.com/images/I/61ApeRbqRhL.jpg",
  },
  {
    title: "Stepladder",
    category: "Access Equipment",
    description: "Lightweight fiberglass stepladder with slip-resistant rungs and tool tray.",
    year: "2025",
    location: "Global",
    scale: "Heights: 4ft, 6ft, 8ft",
    status: "In production",
    details: "Non-conductive rails, rated for 150 kg.",
    image: "https://ushaelevators.com/wp-content/uploads/2018/08/product_04_01.jpg",
  },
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
                      className="mb-4 h-80 w-full object-cover rounded-lg shadow"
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
