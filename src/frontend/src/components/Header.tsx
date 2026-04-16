import { Link, useLocation } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const location = useLocation();

  const isProductActive = location.pathname.startsWith("/products");

  return (
    <header
      className="bg-card border-b border-border shadow-sm sticky top-0 z-50"
      data-ocid="header"
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo + Brand */}
        <Link
          to="/"
          className="flex items-center gap-3 group transition-smooth"
          data-ocid="header.home_link"
        >
          <div className="w-11 h-11 rounded-lg overflow-hidden border-2 border-primary/30 shadow-sm flex-shrink-0 logo-3d">
            <img
              src="/assets/ve-logo-3d.png"
              alt="Vasudev Enterprise Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="leading-tight">
            <p className="font-display font-bold text-base text-primary tracking-wide uppercase leading-none">
              Vasudev
            </p>
            <p className="font-display font-semibold text-sm text-foreground tracking-widest uppercase leading-tight">
              Enterprise
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden md:flex items-center gap-1"
          data-ocid="header.nav"
        >
          <Link
            to="/"
            className={`px-4 py-2 rounded-md text-sm font-body font-medium transition-smooth ${
              location.pathname === "/"
                ? "text-primary bg-primary/10"
                : "text-foreground hover:text-primary hover:bg-primary/5"
            }`}
            data-ocid="header.nav.home_link"
          >
            Home
          </Link>

          {/* Products Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              type="button"
              className={`flex items-center gap-1 px-4 py-2 rounded-md text-sm font-body font-medium transition-smooth ${
                isProductActive
                  ? "text-primary bg-primary/10"
                  : "text-foreground hover:text-primary hover:bg-primary/5"
              }`}
              data-ocid="header.nav.products_toggle"
              aria-haspopup="true"
              aria-expanded={productsOpen}
            >
              Products
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${productsOpen ? "rotate-180" : ""}`}
              />
            </button>
            {productsOpen && (
              <div
                className="absolute top-full left-0 mt-1 w-52 bg-card border border-border rounded-lg shadow-lg overflow-hidden z-50"
                data-ocid="header.products_dropdown"
              >
                <Link
                  to="/products/domestic"
                  className="flex items-center gap-2 px-4 py-3 text-sm font-body text-foreground hover:bg-primary/5 hover:text-primary transition-smooth border-b border-border"
                  data-ocid="header.products_dropdown.domestic_link"
                >
                  <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                  Domestic Products
                </Link>
                <Link
                  to="/products/international"
                  className="flex items-center gap-2 px-4 py-3 text-sm font-body text-foreground hover:bg-primary/5 hover:text-primary transition-smooth"
                  data-ocid="header.products_dropdown.international_link"
                >
                  <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                  International Products
                </Link>
              </div>
            )}
          </div>

          <a
            href="/#about"
            className="px-4 py-2 rounded-md text-sm font-body font-medium text-foreground hover:text-primary hover:bg-primary/5 transition-smooth"
            data-ocid="header.nav.about_link"
          >
            About
          </a>
          <a
            href="/#contact"
            className="px-4 py-2 rounded-md text-sm font-body font-medium text-foreground hover:text-primary hover:bg-primary/5 transition-smooth"
            data-ocid="header.nav.contact_link"
          >
            Contact
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden p-2 rounded-md text-foreground hover:bg-muted transition-smooth"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          data-ocid="header.mobile_menu_toggle"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div
          className="md:hidden border-t border-border bg-card px-4 pb-4"
          data-ocid="header.mobile_nav"
        >
          <Link
            to="/"
            className="flex items-center py-3 text-sm font-body text-foreground border-b border-border"
            onClick={() => setMobileOpen(false)}
            data-ocid="header.mobile_nav.home_link"
          >
            Home
          </Link>
          <div className="border-b border-border">
            <button
              type="button"
              className="flex items-center justify-between w-full py-3 text-sm font-body text-foreground"
              onClick={() => setProductsOpen(!productsOpen)}
              data-ocid="header.mobile_nav.products_toggle"
            >
              Products
              <ChevronDown
                size={14}
                className={`transition-transform ${productsOpen ? "rotate-180" : ""}`}
              />
            </button>
            {productsOpen && (
              <div className="pl-4 pb-2 flex flex-col gap-1">
                <Link
                  to="/products/domestic"
                  className="py-2 text-sm text-primary font-body"
                  onClick={() => setMobileOpen(false)}
                  data-ocid="header.mobile_nav.domestic_link"
                >
                  Domestic Products
                </Link>
                <Link
                  to="/products/international"
                  className="py-2 text-sm text-accent font-body"
                  onClick={() => setMobileOpen(false)}
                  data-ocid="header.mobile_nav.international_link"
                >
                  International Products
                </Link>
              </div>
            )}
          </div>
          <button
            type="button"
            className="flex items-center py-3 text-sm font-body text-foreground border-b border-border w-full text-left"
            onClick={() => {
              setMobileOpen(false);
              window.location.href = "/#about";
            }}
          >
            About
          </button>
          <button
            type="button"
            className="flex items-center py-3 text-sm font-body text-foreground w-full text-left"
            onClick={() => {
              setMobileOpen(false);
              window.location.href = "/#contact";
            }}
          >
            Contact
          </button>
        </div>
      )}
    </header>
  );
}
