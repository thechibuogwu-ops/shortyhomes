import Link from "next/link";
import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";

const services = [
  { name: "Interior Decoration", href: "/services/interior-decoration" },
  { name: "House Finishing", href: "/services/house-finishing" },
  { name: "Painting Services", href: "/services/painting-services" },
  { name: "Structural Engineering", href: "/services/structural-engineering" },
];

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Blog", href: "/blog" },
  { name: "FAQs", href: "/faqs" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0a1f35] text-white">
      {/* CTA Banner */}
      <div className="bg-[#c8913a] py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-white text-2xl font-bold font-heading">
              Ready to Transform Your Space?
            </h3>
            <p className="text-amber-100 mt-1 text-sm">
              Get a free consultation and project quote today.
            </p>
          </div>
          <div className="flex gap-4">
            <Link
              href="/contact"
              className="bg-white text-[#c8913a] px-6 py-3 rounded-lg font-bold hover:bg-amber-50 transition-colors text-sm"
            >
              Get Free Quote
            </Link>
            <a
              href="https://wa.me/2348069922181"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] text-white px-6 py-3 rounded-lg font-bold hover:bg-green-500 transition-colors text-sm"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-[#c8913a] flex items-center justify-center">
                <span className="text-white font-bold text-lg font-heading">S</span>
              </div>
              <div>
                <span className="text-white font-bold text-xl font-heading leading-none block">
                  SHOTY
                </span>
                <span className="text-[#c8913a] text-xs font-semibold tracking-widest uppercase">
                  HOMES
                </span>
              </div>
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed mb-6">
              We transform spaces and build dreams with precision, creativity, and unwavering commitment to quality. Your vision. Our expertise. Exceptional results.
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com/shotyhomes"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-[#c8913a] transition-colors"
                aria-label="Instagram"
              >
                <ExternalLink size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-[#c8913a] transition-colors"
                aria-label="Facebook"
              >
                <ExternalLink size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-[#c8913a] transition-colors"
                aria-label="Twitter/X"
              >
                <ExternalLink size={16} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
              Our Services
            </h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-neutral-400 hover:text-[#e4b05a] transition-colors text-sm flex items-center gap-2"
                  >
                    <span className="w-1 h-1 bg-[#c8913a] rounded-full" />
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-neutral-400 hover:text-[#e4b05a] transition-colors text-sm flex items-center gap-2"
                  >
                    <span className="w-1 h-1 bg-[#c8913a] rounded-full" />
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#c8913a] mt-0.5 shrink-0" />
                <span className="text-neutral-400 text-sm leading-relaxed">
                  Lagos, Nigeria
                </span>
              </li>
              <li>
                <a
                  href="tel:+2348069922181"
                  className="flex items-center gap-3 text-neutral-400 hover:text-[#e4b05a] transition-colors text-sm"
                >
                  <Phone size={16} className="text-[#c8913a] shrink-0" />
                  +234 806 992 2181
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@shotyhomes.com"
                  className="flex items-center gap-3 text-neutral-400 hover:text-[#e4b05a] transition-colors text-sm"
                >
                  <Mail size={16} className="text-[#c8913a] shrink-0" />
                  info@shotyhomes.com
                </a>
              </li>
            </ul>
            <div className="mt-6 p-4 bg-white/5 rounded-xl border border-white/10">
              <p className="text-xs text-neutral-400 mb-1">Working Hours</p>
              <p className="text-sm text-white font-medium">Mon – Fri: 8am – 6pm</p>
              <p className="text-sm text-white font-medium">Saturday: 9am – 2pm</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-neutral-500 text-sm">
            © {new Date().getFullYear()} Shoty Homes. All rights reserved. Website Developed By{""}
            <a
            href="https://wa.me/2348139537470"
            target="-blank"
            rel="noopener noreferrer"
            className="text-red-400 font-semibold hover:text-white hover:underline transition-colors"
            >
              Faith Chibuogwu
            </a>
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-neutral-500 hover:text-white text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-neutral-500 hover:text-white text-sm transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
