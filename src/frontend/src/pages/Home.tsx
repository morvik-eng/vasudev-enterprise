import { Link } from "@tanstack/react-router";
import { ArrowRight, Award, Phone, ShieldCheck, Truck } from "lucide-react";

const categories = [
  {
    id: "domestic",
    label: "Domestic Products",
    description:
      "UPVC, CPVC, PVC, G.I. Pipes, G.M. Valves, Bath Fittings, Sanitary Ware & Hardware",
    href: "/products/domestic",
    accent: "bg-primary",
    border: "border-primary/30",
  },
  {
    id: "international",
    label: "International Products",
    description:
      "Flanged Industrial Ball Valves & Threaded (Screwed) Ball Valves for global markets",
    href: "/products/international",
    accent: "bg-accent",
    border: "border-accent/30",
  },
];

const features = [
  {
    icon: ShieldCheck,
    title: "Quality Assured",
    desc: "Every product meets strict industrial standards for reliability and longevity.",
  },
  {
    icon: Truck,
    title: "Timely Delivery",
    desc: "Efficient logistics ensuring your orders reach on time, every time.",
  },
  {
    icon: Award,
    title: "Trusted Brand",
    desc: "Years of experience serving domestic and international clients with excellence.",
  },
  {
    icon: Phone,
    title: "Expert Support",
    desc: "Our team is available to guide you through product selection and specifications.",
  },
];

interface Dealer {
  id: string;
  name: string;
  logoUrl: string;
  tagline: string;
  description: string;
  accentColor: string;
  textColor: string;
}

const dealers: Dealer[] = [
  {
    id: "jeelflow",
    name: "JEELFLOW PIPES",
    logoUrl: "/assets/jeelflow-logo.png",
    tagline: "UPVC | CPVC | Agriculture Pipes & Fittings",
    description:
      "JeelFlow is a leading manufacturer of UPVC, CPVC, and agriculture pipes & fittings since 2010. ISO 9001:2008 certified with a factory spread over 8 acres in Rajkot, Gujarat. Specialises in durable, high-quality piping solutions for plumbing and agricultural use.",
    accentColor: "#1565C0",
    textColor: "#ffffff",
  },
  {
    id: "dutron",
    name: "DUTRON",
    logoUrl: "/assets/dutron-logo.png",
    tagline: "UPVC | CPVC | PVC Pipes & Fittings",
    description:
      "Dutron Group is one of India's most renowned plastic pipe manufacturers with over four decades of expertise. They offer UPVC, CPVC, PVC, and HDPE pipes and fittings for plumbing, pressure, and drainage applications. BSE listed since 1994 and ISO 9001:2015 certified.",
    accentColor: "#E64A19",
    textColor: "#ffffff",
  },
  {
    id: "zoloto",
    name: "ZOLOTO VALVES",
    logoUrl: "/assets/zoloto-logo.jpg",
    tagline: "Ball Valves | Gate Valves | Industrial Valves",
    description:
      "Zoloto Industries, founded in 1966, is one of India's premier valve manufacturers with over 5 decades of experience. The first company in India to indigenously produce Forged Brass Ball Valves. Trusted for plumbing, HVAC, firefighting, and industrial applications.",
    accentColor: "#1A237E",
    textColor: "#FFD700",
  },
  {
    id: "astral",
    name: "ASTRAL PIPES",
    logoUrl: "/assets/astral-logo.png",
    tagline: "UPVC | CPVC | PVC | Agricultural Pipes",
    description:
      "Astral Pipes, founded in 1996, is India's No.1 pipe brand and a pioneer in CPVC piping technology. With 14+ manufacturing facilities and presence in 25+ countries, Astral manufactures world-class UPVC, CPVC, PVC pipes and fittings for plumbing, drainage, agriculture, and industrial applications.",
    accentColor: "#D32F2F",
    textColor: "#ffffff",
  },
];

function DealerCard({ dealer }: { dealer: Dealer }) {
  return (
    <div
      className="bg-card rounded-2xl border border-border overflow-hidden flex flex-col card-3d card-glow hover:border-accent/30 hover:shadow-lg transition-smooth"
      data-ocid={`home.dealers_section.item.${dealer.id}`}
    >
      {/* Logo area */}
      <div className="h-28 flex items-center justify-center px-6 py-4 bg-white rounded-t-2xl">
        <img
          src={dealer.logoUrl}
          alt={`${dealer.name} logo`}
          className={
            dealer.id === "astral"
              ? "max-h-24 max-w-[240px] object-contain"
              : "max-h-16 max-w-[200px] object-contain"
          }
        />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col gap-3 flex-1">
        <div>
          <h3 className="font-display font-bold text-lg text-foreground leading-tight">
            {dealer.name}
          </h3>
          <p
            className="text-xs font-body font-semibold tracking-wide mt-1"
            style={{ color: dealer.accentColor }}
          >
            {dealer.tagline}
          </p>
        </div>
        <p className="text-sm font-body text-muted-foreground leading-relaxed flex-1">
          {dealer.description}
        </p>
        <div className="pt-3 border-t border-border">
          <p className="text-xs font-body text-muted-foreground italic">
            Vasudev Enterprise is an authorised dealer of{" "}
            <span className="font-semibold text-foreground not-italic">
              {dealer.name}
            </span>{" "}
            products.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div data-ocid="home.page">
      {/* Hero */}
      <section
        className="relative min-h-[80vh] flex items-center overflow-hidden bg-primary"
        data-ocid="home.hero_section"
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-industrial.dim_1400x600.jpg')",
          }}
          aria-hidden="true"
        />
        {/* Hex overlay pattern */}
        <div
          className="absolute inset-0 opacity-5"
          aria-hidden="true"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='52' viewBox='0 0 60 52' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L60 17.3v17.4L30 52 0 34.7V17.3z' fill='none' stroke='%23ffffff' stroke-width='1'/%3E%3C/svg%3E")`,
            backgroundSize: "60px 52px",
          }}
        />
        <div className="relative container mx-auto px-4 py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary-foreground/30 bg-primary-foreground/10 text-primary-foreground text-xs font-body font-medium tracking-widest uppercase mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              Established in Ahmedabad
            </div>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-6">
              VASUDEV
              <br />
              ENTERPRISE.
              <span className="block text-2xl sm:text-3xl lg:text-4xl text-accent mt-2 font-semibold tracking-wide">
                Premier B2B Industrial Supplier
              </span>
            </h1>
            <p className="text-white text-lg font-body leading-relaxed mb-10 max-w-xl">
              Delivering quality UPVC, CPVC, PVC Pipes &amp; Fittings, G.I.
              Pipes, G.M. Valves, Bath Fittings, Sanitary Ware and Hardware
              solutions across domestic and international markets.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/products/domestic"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-accent text-card font-display font-semibold text-sm tracking-wide hover:bg-accent/90 transition-smooth shadow-lg btn-3d"
                data-ocid="home.hero_section.domestic_cta"
              >
                Domestic Products
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/products/international"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/40 text-white font-display font-semibold text-sm tracking-wide hover:bg-white/10 transition-smooth btn-3d"
                data-ocid="home.hero_section.international_cta"
              >
                International Products
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section
        className="py-20 bg-background section-parallax"
        data-ocid="home.categories_section"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-xs font-body font-medium tracking-widest uppercase text-muted-foreground mb-2">
              Our Range
            </p>
            <h2 className="font-display font-bold text-3xl text-foreground">
              Browse Our Products
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {categories.map((cat, idx) => (
              <Link
                key={cat.id}
                to={cat.href}
                className={`group relative overflow-hidden rounded-2xl border-2 ${cat.border} bg-card p-8 flex flex-col gap-4 hover:shadow-lg transition-smooth card-3d card-glow`}
                data-ocid={`home.categories_section.item.${idx + 1}`}
              >
                <div className={`w-12 h-1 rounded-full ${cat.accent}`} />
                <h3 className="font-display font-bold text-2xl text-foreground group-hover:text-primary transition-smooth">
                  {cat.label}
                </h3>
                <p className="text-sm font-body text-muted-foreground leading-relaxed">
                  {cat.description}
                </p>
                <div className="flex items-center gap-2 text-sm font-body font-medium text-primary mt-auto">
                  View Products
                  <ArrowRight
                    size={14}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-muted/40" data-ocid="home.features_section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-xs font-body font-medium tracking-widest uppercase text-muted-foreground mb-2">
              Why Choose Us
            </p>
            <h2 className="font-display font-bold text-3xl text-foreground">
              Our Commitment to You
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat, idx) => (
              <div
                key={feat.title}
                className="bg-card rounded-xl p-6 border border-border flex flex-col gap-3 card-3d card-glow"
                data-ocid={`home.features_section.item.${idx + 1}`}
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <feat.icon size={20} className="text-primary" />
                </div>
                <h3 className="font-display font-semibold text-base text-foreground">
                  {feat.title}
                </h3>
                <p className="text-sm font-body text-muted-foreground leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="py-20 bg-background"
        data-ocid="home.about_section"
      >
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div>
              <p className="text-xs font-body font-medium tracking-widest uppercase text-muted-foreground mb-2">
                About Us
              </p>
              <h2 className="font-display font-bold text-3xl text-foreground mb-6">
                Vasudev Enterprise —<br />
                Your Industrial Partner
              </h2>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Based in Ahmedabad, Vasudev Enterprise is a trusted dealer and
                supplier of a wide range of industrial products including UPVC,
                CPVC, and PVC pipes &amp; fittings, G.I. pipe &amp; fittings,
                G.M. valves, Chrome Plated bath fittings, C.I./FRP/PVC manhole
                covers, sanitary ware, and hardware.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-8">
                We serve both domestic markets across India and international
                clients with specialized industrial valve solutions including
                flanged and threaded ball valves.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-1 h-12 rounded-full bg-primary" />
                <div>
                  <p className="font-display font-semibold text-foreground">
                    2649, Nani Lodhwad
                  </p>
                  <p className="text-sm font-body text-muted-foreground">
                    Near Dariapur Tower, Ahmedabad – 380001
                  </p>
                </div>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] card-3d">
              <img
                src="/assets/generated/hero-industrial.dim_1400x600.jpg"
                alt="Industrial pipes and fittings"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/20" />
            </div>
          </div>
        </div>
      </section>

      {/* Our Dealers */}
      <section
        id="dealers"
        className="py-20 bg-muted/40"
        data-ocid="home.dealers_section"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-xs font-body font-medium tracking-widest uppercase text-muted-foreground mb-2">
              Our Partners
            </p>
            <h2 className="font-display font-bold text-3xl text-foreground">
              Our Trusted Brands
            </h2>
            <p className="text-sm font-body text-muted-foreground mt-3 max-w-xl mx-auto">
              We are proud authorised dealers for India's leading manufacturers
              in pipes, fittings, and valve solutions.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {dealers.map((dealer) => (
              <DealerCard key={dealer.id} dealer={dealer} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="py-20 bg-primary text-primary-foreground"
        data-ocid="home.contact_section"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-xs font-body font-medium tracking-widest uppercase text-white/60 mb-2">
              Get In Touch
            </p>
            <h2 className="font-display font-bold text-3xl text-white">
              Contact Us
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <div
              className="bg-white/10 border border-white/20 rounded-xl p-6 card-3d"
              data-ocid="home.contact_section.card.1"
            >
              <p className="text-xs font-body tracking-widest uppercase text-white/60 mb-3">
                Address
              </p>
              <p className="font-body text-white leading-relaxed">
                2649, Nani Lodhwad,
                <br />
                Near Dariapur Tower, Jorden Road,
                <br />
                Dariapur, Ahmedabad – 380001
              </p>
            </div>
            <div
              className="bg-white/10 border border-white/20 rounded-xl p-6 card-3d"
              data-ocid="home.contact_section.card.2"
            >
              <p className="text-xs font-body tracking-widest uppercase text-white/60 mb-3">
                Phone Numbers
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href="tel:+919825586275"
                  className="font-body text-white hover:text-accent transition-smooth"
                >
                  +91 98255 86275
                </a>
                <a
                  href="tel:+918401995275"
                  className="font-body text-white hover:text-accent transition-smooth"
                >
                  +91 84019 95275
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
