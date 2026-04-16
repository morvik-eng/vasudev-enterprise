import { Link } from "@tanstack/react-router";
import { ArrowLeft, Globe, Phone } from "lucide-react";

const internationalProducts = [
  {
    id: 1,
    name: "Threaded (Screwed) Ball Valves",
    description:
      "Precision-engineered threaded ball valves in brass, stainless steel, and carbon steel for pipeline systems requiring reliable shut-off and flow control. BSP and NPT thread options available. Ideal for instrumentation, HVAC, oil & gas, and process industries globally.",
    image: "/assets/generated/product-threaded-ball-valves.dim_600x400.jpg",
    tags: ["Threaded", "Screwed", "Ball Valve", "BSP", "NPT"],
    specs: [
      "Design: 2-Piece, 3-Piece Reduced Bore",
      'Size Range: 1/2" to 4" (DN15–DN100)',
      "Pressure Rating: 800–1000 PSI",
      "Temperature Range: -20°C to 150°C (approx.)",
    ],
  },
  {
    id: 2,
    name: "Flanged Industrial Ball Valves",
    description:
      "Heavy-duty flanged ball valves designed for demanding industrial pipeline systems. Available in stainless steel, carbon steel, and alloy materials with ANSI, DIN, and JIS flange standards. Suitable for high-pressure, high-temperature applications in oil & gas, chemical, and water treatment industries.",
    image: "/assets/generated/product-flanged-ball-valves.dim_600x400.jpg",
    tags: [
      "Flanged",
      "Ball Valve",
      "Industrial",
      "High Pressure",
      "ANSI/DIN/JIS",
    ],
    specs: [
      "Design: 2-Piece, 3-Piece Reduced Bore",
      'Size Range: 1/2" to 4" (DN15–DN100)',
      "Pressure Rating: Up to 1000 PSI",
      "Temperature Range: -20°C to 150°C (approx.)",
    ],
  },
];

const contacts = [
  { name: "Shalin Patel", number: "+91 94299 33977" },
  { name: "Krish Patel", number: "+91 84019 95275" },
];

export default function InternationalProducts() {
  return (
    <div data-ocid="international.page">
      {/* Page Header */}
      <div
        className="bg-primary text-primary-foreground py-16 relative overflow-hidden"
        data-ocid="international.page_header"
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
            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm font-body transition-smooth mb-6"
            data-ocid="international.back_link"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-1 rounded-full bg-accent" />
            <Globe size={20} className="text-accent" />
          </div>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white mb-4">
            International Products
          </h1>
          <p className="font-body text-white/80 text-lg max-w-2xl">
            Specialized industrial valve solutions for global markets —
            engineered for performance in demanding environments across oil
            &amp; gas, chemical, and process industries.
          </p>
        </div>
      </div>

      {/* Products */}
      <section
        className="py-16 bg-background"
        data-ocid="international.products_section"
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col gap-12 max-w-4xl mx-auto">
            {internationalProducts.map((product, idx) => (
              <div
                key={product.id}
                className="grid md:grid-cols-2 gap-8 bg-card rounded-2xl border border-border overflow-hidden hover:border-accent/30 hover:shadow-lg transition-smooth card-3d card-glow"
                data-ocid={`international.products_section.item.${idx + 1}`}
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8 flex flex-col gap-4">
                  <div>
                    <div className="w-8 h-1 rounded-full bg-accent mb-3" />
                    <h2 className="font-display font-bold text-2xl text-foreground leading-tight">
                      {product.name}
                    </h2>
                  </div>
                  <p className="text-sm font-body text-muted-foreground leading-relaxed">
                    {product.description}
                  </p>
                  <div className="bg-muted/60 rounded-lg p-4">
                    <p className="text-xs font-body font-medium tracking-widest uppercase text-muted-foreground mb-3">
                      Specifications
                    </p>
                    <ul className="space-y-1.5">
                      {product.specs.map((spec) => (
                        <li
                          key={spec}
                          className="flex items-center gap-2 text-sm font-body text-foreground"
                        >
                          <span className="w-1 h-1 rounded-full bg-accent flex-shrink-0" />
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-body px-2 py-0.5 rounded-full bg-accent/10 text-accent font-medium"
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

      {/* International Contact */}
      <section
        className="py-16 bg-muted/40"
        data-ocid="international.contact_section"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <p className="text-xs font-body font-medium tracking-widest uppercase text-muted-foreground mb-2">
                International Enquiries
              </p>
              <h2 className="font-display font-bold text-2xl text-foreground">
                Contact Our International Team
              </h2>
              <p className="text-sm font-body text-muted-foreground mt-2">
                For export enquiries, pricing, and international orders
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {contacts.map((c, idx) => (
                <div
                  key={c.number}
                  className="bg-card border border-border rounded-xl p-6 flex flex-col items-center text-center gap-3 card-3d card-glow"
                  data-ocid={`international.contact_section.item.${idx + 1}`}
                >
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <Phone size={20} className="text-accent" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-foreground">
                      {c.name}
                    </p>
                    <a
                      href={`tel:${c.number.replace(/\s/g, "")}`}
                      className="text-sm font-body text-accent hover:text-accent/80 transition-smooth"
                    >
                      {c.number}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-primary text-primary-foreground rounded-xl p-6 text-center">
              <p className="font-display font-semibold text-lg mb-2">
                Vasudev Enterprise
              </p>
              <p className="text-sm font-body text-white/80 leading-relaxed">
                2649, Nani Lodhwad, Near Dariapur Tower,
                <br />
                Jorden Road, Dariapur, Ahmedabad – 380001, India
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
