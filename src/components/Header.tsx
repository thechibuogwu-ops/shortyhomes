"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { clsx } from "clsx";

const services = [
  { name: "Interior Decoration", href: "/services/interior-decoration" },
  { name: "House Finishing", href: "/services/house-finishing" },
  { name: "Painting Services", href: "/services/painting-services" },
  { name: "Structural Engineering", href: "/services/structural-engineering" },
];

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services", children: services },
  { name: "Projects", href: "/projects" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top bar */}
      <div className="bg-[#0f2540] text-white text-sm py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <p className="text-neutral-300">
            Quality. Creativity. Integrity. Excellence — That&#39;s the Shoty Homes Promise.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="tel:+2348069922181"
              className="flex items-center gap-2 text-[#e4b05a] hover:text-white transition-colors"
            >
              <Phone size={14} />
              <span>+234 806 992 2181</span>
            </a>
            <a
              href="https://wa.me/2348069922181"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] text-white px-3 py-1 rounded text-xs font-medium hover:bg-green-500 transition-colors"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header
        className={clsx(
          "sticky top-0 z-50 w-full transition-all duration-300",
          isScrolled
            ? "bg-white shadow-lg shadow-black/5"
            : "bg-white/95 backdrop-blur-sm"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-[#1a3c5e] flex items-center justify-center">
              <span className="text-[#e4b05a] font-bold text-lg font-heading">S</span>
            </div>
            <div>
              <span className="text-[#1a3c5e] font-bold text-xl font-heading leading-none block">
                SHOTY
              </span>
              <span className="text-[#c8913a] text-xs font-semibold tracking-widest uppercase">
                HOMES
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.name}
                  className="relative group"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button className="flex items-center gap-1 text-[#1a3c5e] font-medium hover:text-[#c8913a] transition-colors underline-anim">
                    {link.name}
                    <ChevronDown
                      size={16}
                      className={clsx(
                        "transition-transform duration-200",
                        servicesOpen && "rotate-180"
                      )}
                    />
                  </button>
                  <div
                    className={clsx(
                      "absolute top-full left-1/2 -translate-x-1/2 pt-2 transition-all duration-200",
                      servicesOpen
                        ? "opacity-100 translate-y-0 pointer-events-auto"
                        : "opacity-0 -translate-y-2 pointer-events-none"
                    )}
                  >
                    <div className="bg-white rounded-xl shadow-2xl shadow-black/10 border border-neutral-100 overflow-hidden min-w-[240px]">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-5 py-3.5 text-[#1a3c5e] hover:bg-[#1a3c5e] hover:text-white transition-colors text-sm font-medium border-b border-neutral-50 last:border-0"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-[#1a3c5e] font-medium hover:text-[#c8913a] transition-colors underline-anim"
                >
                  {link.name}
                </Link>
              )
            )}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact"
              className="bg-[#1a3c5e] text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-[#0f2540] transition-colors text-sm"
            >
              Get Free Quote
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden text-[#1a3c5e] p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={clsx(
            "lg:hidden overflow-hidden transition-all duration-300 bg-white border-t border-neutral-100",
            mobileOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
          )}
        >
          <nav className="px-6 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <div key={link.name}>
                <Link
                  href={link.href}
                  className="block py-3 text-[#1a3c5e] font-medium border-b border-neutral-50 hover:text-[#c8913a] transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.name}
                </Link>
                {link.children && (
                  <div className="pl-4 flex flex-col gap-1 py-2">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="py-2 text-sm text-neutral-600 hover:text-[#c8913a] transition-colors"
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              <Link
                href="/contact"
                className="bg-[#1a3c5e] text-white px-5 py-3 rounded-lg font-semibold text-center hover:bg-[#0f2540] transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                Get Free Quote
              </Link>
              <a
                href="https://wa.me/2348069922181"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white px-5 py-3 rounded-lg font-semibold text-center hover:bg-green-600 transition-colors"
              >
                WhatsApp Us
              </a>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
