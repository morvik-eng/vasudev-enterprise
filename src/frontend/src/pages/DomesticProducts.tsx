import { Link } from "@tanstack/react-router";
import { ArrowLeft, Phone } from "lucide-react";

const domesticProducts = [
  {
    id: 1,
    name: "UPVC, CPVC, PVC Pipe & Fittings",
    description:
      "High-quality UPVC, CPVC, and PVC pipes and fittings for domestic and industrial water supply, drainage systems, irrigation, and chemical handling applications. Available in all standard sizes.",
    image: "/assets/generated/product-upvc-pipes.dim_600x400.jpg",
    tags: ["UPVC", "CPVC", "PVC", "Pipes", "Fittings"],
  },
  {
    id: 3,
    name: "G.I. Pipe & Fittings",
    description:
      "Galvanized Iron pipes and fittings for water supply lines, scaffolding, and structural applications. Known for strength, durability, and resistance to rust.",
    image: "/assets/generated/product-gi-pipes.dim_600x400.jpg",
    tags: ["G.I.", "Galvanized", "Steel", "Fittings"],
  },
  {
    id: 4,
    name: "G.M. Valve",
    description:
      "Gunmetal valves in various types including gate valves, globe valves, and ball valves. Ideal for water, steam, oil, and other fluid control applications.",
    image: "/assets/generated/product-gm-valves.dim_600x400.jpg",
    tags: ["Valve", "Gunmetal", "Ball Valve", "Gate Valve"],
  },
  {
    id: 5,
    name: "C.P. Bath Fittings",
    description:
      "Chrome Plated bath fittings including taps, shower sets, towel bars, and accessories. Combining functional performance with elegant aesthetics for modern bathrooms.",
    image: "/assets/generated/product-cp-fittings.dim_600x400.jpg",
    tags: ["Chrome", "Bath", "Taps", "Shower"],
  },
  {
    id: 6,
    name: "C.I. / FRP / PVC Manhole Cover",
    description:
      "Cast Iron, Fiber Reinforced Plastic, and PVC manhole covers for roads, pavements, and industrial floors. Heavy-duty load ratings for all traffic conditions.",
    image: "/assets/generated/product-manhole-covers.dim_600x400.jpg",
    tags: ["Manhole", "C.I.", "FRP", "PVC"],
  },
  {
    id: 7,
    name: "Sanitary Ware",
    description:
      "Premium ceramic sanitary ware including wash basins, water closets, urinals, and related accessories from leading brands for residential and commercial projects.",
    image: "/assets/generated/product-sanitary-ware.dim_600x400.jpg",
    tags: ["Sanitary", "Ceramic", "Basin", "Toilet"],
  },
  {
    id: 8,
    name: "Hardware",
    description:
      "Comprehensive range of construction and plumbing hardware including nuts, bolts, anchors, clamps, screws, and miscellaneous fittings for all applications.",
    image: "/assets/generated/product-hardware.dim_600x400.jpg",
    tags: ["Hardware", "Bolts", "Nuts", "Clamps"],
  },
];

const contacts = [
  { name: "Dilipbhai Patel", numbers: ["+91 98255 86275", "+91 93167 55768"] },
  { name: "Manojbhai Patel", numbers: ["+91 98245 40490", "+91 90164 43499"] },
];

export default function DomesticProducts() {
  return (
    <div data-ocid="domestic.page">
      {/* Page Header */}
      <div
        className="bg-primary text-primary-foreground py-16 relative overflow-hidden"
        data-ocid="domestic.page_header"
      >
        <div
          className="absolute inset-0 opacity-5"
          aria-hidden="true"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='52' viewBox='0 0 60 52' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L60 17.3v17.4L30 52 0 34.7V17.3z' fill='none' stroke='%23ffffff' stroke-width='1'/%3E%3C/svg%3E")`,
            backgroundSize: "60px 52px",
          }}
        />
        <div className="container mx-auto px-4 relative">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground text-sm font-body transition-smooth mb-6"
            data-ocid="domestic.back_link"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          <div className="w-12 h-1 rounded-full bg-accent mb-4" />
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-primary-foreground mb-4">
            Domestic Products
          </h1>
          <p className="font-body text-primary-foreground/80 text-lg max-w-2xl">
            We supply a comprehensive range of plumbing, sanitary, and
            industrial products for residential, commercial, and infrastructure
            projects across India.
          </p>
        </div>
      </div>

      {/* Products Grid */}
      <section
        className="py-16 bg-background"
        data-ocid="domestic.products_section"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {domesticProducts.map((product, idx) => (
              <div
                key={product.id}
                className="group bg-card rounded-xl border border-border overflow-hidden hover:shadow-md hover:border-primary/30 transition-smooth flex flex-col"
                data-ocid={`domestic.products_section.item.${idx + 1}`}
              >
                <div className="aspect-[3/2] overflow-hidden bg-muted">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex flex-col gap-3 flex-1">
                  <h3 className="font-display font-semibold text-base text-foreground leading-tight">
                    {product.name}
                  </h3>
                  <p className="text-sm font-body text-muted-foreground leading-relaxed flex-1">
                    {product.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-body px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        className="py-16 bg-muted/40"
        data-ocid="domestic.contact_section"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <p className="text-xs font-body font-medium tracking-widest uppercase text-muted-foreground mb-2">
                Domestic Enquiries
              </p>
              <h2 className="font-display font-bold text-2xl text-foreground">
                Get in Touch with Our Team
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {contacts.map((c, idx) => (
                <div
                  key={c.name}
                  className="bg-card border border-border rounded-xl p-5 flex items-center gap-4"
                  data-ocid={`domestic.contact_section.item.${idx + 1}`}
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-body text-muted-foreground mb-1">
                      {c.name}
                    </p>
                    {c.numbers.map((num) => (
                      <a
                        key={num}
                        href={`tel:${num.replace(/\s/g, "")}`}
                        className="block font-display font-semibold text-foreground hover:text-primary transition-smooth text-sm"
                      >
                        {num}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <p className="text-xs font-body font-medium tracking-widest uppercase text-muted-foreground mb-3">
                Visit Us
              </p>
              <p className="font-body text-foreground leading-relaxed">
                2649, Nani Lodhwad, Near Dariapur Tower,
                <br />
                Jorden Road, Dariapur,
                <br />
                Ahmedabad – 380001
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
