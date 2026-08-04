import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Services | Shoty Homes",
  description:
    "Explore Shoty Homes' comprehensive range of construction, finishing and engineering services — interior decoration, house finishing, painting and structural engineering.",
};

const services = [
  {
    title: "Interior Decoration",
    description:
      "We create beautiful, functional and inspiring interiors that reflect your unique style and enhance your quality of life. From full home makeovers to individual room redesigns.",
    href: "/services/interior-decoration",
    image: "https://images.pexels.com/photos/8082312/pexels-photo-8082312.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900",
    features: ["Space Planning", "Colour Consultation", "Furniture Procurement", "Lighting Design", "3D Visualisation", "Custom Joinery"],
  },
  {
    title: "House Finishing",
    description:
      "Expert finishing services covering every surface — from screeding and plastering to tiling, ceilings and all final works that give your building a flawless, lasting look.",
    href: "/services/house-finishing",
    image: "https://images.pexels.com/photos/32383134/pexels-photo-32383134.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900",
    features: ["Floor Screeding", "Wall Plastering", "Tiling (Floor & Wall)", "POP Ceilings", "Door & Window Fitting", "External Rendering"],
  },
  {
    title: "Painting Services",
    description:
      "High-quality interior and exterior painting using premium products and professional techniques that deliver smooth, durable finishes that transform every surface.",
    href: "/services/painting-services",
    image: "https://images.pexels.com/photos/36153946/pexels-photo-36153946.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900",
    features: ["Interior Painting", "Exterior Painting", "Surface Preparation", "Decorative Finishes", "Feature Walls", "Wood & Metal Finishing"],
  },
  {
    title: "Structural Engineering",
    description:
      "Professional structural engineering services providing safe, code-compliant designs, assessments and site supervision for residential and commercial buildings.",
    href: "/services/structural-engineering",
    image: "https://images.pexels.com/photos/31197870/pexels-photo-31197870.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900",
    features: ["Structural Design", "Foundation Engineering", "Structural Analysis", "Site Supervision", "Building Certification", "Structural Assessment"],
  },
];

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-[#0f2540] py-24 px-6 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
          </div>
          <div className="max-w-7xl mx-auto relative text-center">
            <span className="text-[#c8913a] text-sm font-semibold uppercase tracking-widest mb-4 block">
              What We Offer
            </span>
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-white mb-6">
              Our Services
            </h1>
            <p className="text-neutral-300 text-xl leading-relaxed max-w-3xl mx-auto">
              From structural foundations to exquisite interiors, Shoty Homes provides a
              comprehensive range of construction and finishing services — all under one roof.
            </p>
          </div>
        </section>

        {/* Services */}
        <section className="py-24 px-6 bg-white">
          <div className="max-w-7xl mx-auto space-y-24">
            {services.map((service, i) => (
              <div
                key={service.title}
                className={`grid lg:grid-cols-2 gap-16 items-center ${i % 2 !== 0 ? "lg:grid-flow-col-dense" : ""}`}
              >
                <div className={i % 2 !== 0 ? "lg:col-start-2" : ""}>
                  <span className="text-[#c8913a] text-xs font-semibold uppercase tracking-widest mb-3 block">
                    Service {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-heading text-4xl font-bold text-[#0f2540] mb-5 leading-tight">
                    {service.title}
                  </h2>
                  <p className="text-neutral-600 leading-relaxed mb-6 text-lg">{service.description}</p>
                  <div className="grid grid-cols-2 gap-3 mb-8">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2 text-sm text-neutral-700">
                        <span className="w-1.5 h-1.5 bg-[#c8913a] rounded-full shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-2 bg-[#1a3c5e] text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-[#0f2540] transition-colors"
                  >
                    Explore This Service <ArrowRight size={18} />
                  </Link>
                </div>

                <div className={`relative rounded-2xl overflow-hidden shadow-2xl h-[420px] ${i % 2 !== 0 ? "lg:col-start-1" : ""}`}>
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-6 bg-gradient-to-r from-[#c8913a] to-[#e4b05a]">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-heading text-4xl font-bold text-white mb-5">
              Not Sure Which Service You Need?
            </h2>
            <p className="text-white/90 text-lg mb-8">
              Let us help. Contact us for a free consultation and we will recommend the best
              approach for your specific project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="bg-white text-[#c8913a] px-8 py-4 rounded-xl font-bold hover:bg-amber-50 transition-colors flex items-center justify-center gap-2">
                Get Free Consultation <ArrowRight size={18} />
              </Link>
              <a href="https://wa.me/2348069922181" target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-white px-8 py-4 rounded-xl font-bold hover:bg-green-500 transition-colors">
                WhatsApp Us
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
