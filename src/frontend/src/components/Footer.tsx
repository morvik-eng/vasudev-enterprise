import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";

  return (
    <footer className="bg-primary text-primary-foreground" data-ocid="footer">
      {/* Hex accent stripe */}
      <div className="h-1 bg-accent w-full" />

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg overflow-hidden border-2 border-primary-foreground/30 logo-3d">
                <img
                  src="/assets/ve-logo-3d.png"
                  alt="Vasudev Enterprise"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-display font-bold text-lg uppercase tracking-wide leading-none">
                  Vasudev
                </p>
                <p className="font-display font-medium text-sm uppercase tracking-widest opacity-90">
                  Enterprise
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed opacity-80 font-body max-w-xs">
              Premier dealers in UPVC, CPVC, PVC Pipe & Fittings, G.I. Pipe,
              G.M. Valves, Sanitary Ware and Hardware since establishment.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-sm uppercase tracking-widest mb-5 opacity-60">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-sm opacity-80 hover:opacity-100 transition-smooth font-body"
                  data-ocid="footer.home_link"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/products/domestic"
                  className="text-sm opacity-80 hover:opacity-100 transition-smooth font-body"
                  data-ocid="footer.domestic_link"
                >
                  Domestic Products
                </Link>
              </li>
              <li>
                <Link
                  to="/products/international"
                  className="text-sm opacity-80 hover:opacity-100 transition-smooth font-body"
                  data-ocid="footer.international_link"
                >
                  International Products
                </Link>
              </li>
              <li>
                <a
                  href="/#about"
                  className="text-sm opacity-80 hover:opacity-100 transition-smooth font-body"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/#contact"
                  className="text-sm opacity-80 hover:opacity-100 transition-smooth font-body"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-sm uppercase tracking-widest mb-5 opacity-60">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 flex-shrink-0 opacity-70" />
                <p className="text-sm opacity-80 font-body leading-relaxed">
                  2649, Nani Lodhwad, Near Dariapur Tower,
                  <br />
                  Jorden Road, Dariapur,
                  <br />
                  Ahmedabad – 380001
                </p>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="flex-shrink-0 opacity-70" />
                <a
                  href="tel:+919825586275"
                  className="text-sm opacity-80 hover:opacity-100 font-body transition-smooth"
                >
                  +91 98255 86275
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="flex-shrink-0 opacity-70" />
                <a
                  href="mailto:info@vasudeventerprise.com"
                  className="text-sm opacity-80 hover:opacity-100 font-body transition-smooth"
                >
                  info@vasudeventerprise.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-primary-foreground/20 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs opacity-60 font-body">
            © {year} Vasudev Enterprise. All rights reserved.
          </p>
          <p className="text-xs opacity-50 font-body">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:opacity-80 transition-smooth"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
