import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { ArrowRight, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Projects | Shoty Homes Portfolio",
  description:
    "Explore Shoty Homes' portfolio of completed construction, interior decoration, house finishing and structural engineering projects across Nigeria.",
};

const categories = ["All", "Interior Decoration", "House Finishing", "Painting Services", "Structural Engineering"];

const projects = [
  {
    title: "Contemporary Villa Interior",
    category: "Interior Decoration",
    location: "Lekki Phase 1, Lagos",
    year: "2024",
    description: "A complete interior transformation of a 5-bedroom luxury villa featuring custom furniture, bespoke lighting and premium material selections.",
    imageUrl: "/images/projects/project-1.jpg",
    featured: true,
  },
  {
    title: "Luxury Penthouse Suite",
    category: "Interior Decoration",
    location: "Victoria Island, Lagos",
    year: "2024",
    description: "An elegant penthouse interior design combining modern minimalism with rich textures and bespoke artwork.",
    imageUrl: "/images/projects/project-2.jpg",
    featured: true,
  },
  {
    title: "Modern Family Residence",
    category: "Interior Decoration",
    location: "Ikoyi, Lagos",
    year: "2023",
    description: "A warm, family-centred interior design project combining functionality with sophisticated aesthetics.",
    imageUrl: "/images/projects/project-3.jpg",
    featured: false,
  },
  {
    title: "24-Unit Apartment Complex",
    category: "House Finishing",
    location: "Sangotedo, Lagos",
    year: "2024",
    description: "Complete house finishing for a 24-unit residential apartment complex including tiling, plastering, ceilings and all surface works.",
    imageUrl: "/images/projects/project-4.jpg",
    featured: true,
  },
  {
    title: "Commercial Office Complex",
    category: "House Finishing",
    location: "Victoria Island, Lagos",
    year: "2023",
    description: "Premium finishing of a 5-storey commercial office building, including feature reception lobby and executive suite finishing.",
    imageUrl: "/images/projects/project-5.jpg",
    featured: false,
  },
  {
    title: "Luxury Villa – Full Paint",
    category: "Painting Services",
    location: "Banana Island, Lagos",
    year: "2024",
    description: "Comprehensive interior and exterior painting of a 6-bedroom luxury villa using Dulux premium paint range.",
    imageUrl: "/images/projects/project-2.jpg",
    featured: false,
  },
  {
    title: "Office Complex – Exterior",
    category: "Painting Services",
    location: "Ikeja GRA, Lagos",
    year: "2023",
    description: "Full exterior repainting of a 6-storey commercial building using weatherproof coating systems.",
    imageUrl: "/images/projects/project-1.jpg",
    featured: false,
  },
  {
    title: "8-Storey Residential Tower",
    category: "Structural Engineering",
    location: "Lekki, Lagos",
    year: "2024",
    description: "Full structural design, foundation engineering and construction supervision for a premium 8-storey residential tower.",
    imageUrl: "/images/projects/project-4.jpg",
    featured: true,
  },
  {
    title: "Industrial Warehouse",
    category: "Structural Engineering",
    location: "Apapa, Lagos",
    year: "2023",
    description: "Structural design and site supervision for a large-span industrial warehouse including specialist portal frame design.",
    imageUrl: "/images/projects/project-2.jpg",
    featured: false,
  },
];

export default function ProjectsPage() {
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
              Our Portfolio
            </span>
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-white mb-6">
              Projects & Portfolio
            </h1>
            <p className="text-neutral-300 text-xl leading-relaxed max-w-3xl mx-auto">
              Every project in our portfolio represents a commitment to excellence. Browse our work
              and see the Shoty Homes difference for yourself.
            </p>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 px-6 bg-white border-b border-neutral-100">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "500+", label: "Projects Completed" },
              { value: "12+", label: "Years Experience" },
              { value: "200+", label: "Happy Clients" },
              { value: "98%", label: "Satisfaction Rate" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-[#c8913a] font-bold text-3xl font-heading">{s.value}</p>
                <p className="text-neutral-600 text-sm mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-24 px-6 bg-[#fafaf9]">
          <div className="max-w-7xl mx-auto">
            {/* Category filter - decorative only (static) */}
            <div className="flex flex-wrap gap-3 mb-12">
              {categories.map((cat, i) => (
                <button
                  key={cat}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                    i === 0
                      ? "bg-[#1a3c5e] text-white"
                      : "bg-white text-[#1a3c5e] border border-neutral-200 hover:border-[#1a3c5e]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <div key={project.title} className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-neutral-100 card-hover">
                  <div className="relative h-60 overflow-hidden">
                    <Image
                      src={project.imageUrl}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {project.featured && (
                      <div className="absolute top-3 left-3 bg-[#c8913a] text-white text-xs font-bold px-3 py-1 rounded-full">
                        Featured
                      </div>
                    )}
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-[#1a3c5e] text-xs font-semibold px-3 py-1 rounded-full">
                      {project.category}
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-neutral-500 text-xs mb-2">
                      <MapPin size={12} />
                      <span>{project.location}</span>
                      <span className="ml-auto">{project.year}</span>
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[#1a3c5e] mb-2">{project.title}</h3>
                    <p className="text-neutral-600 text-sm leading-relaxed">{project.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-6 bg-[#1a3c5e]">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-heading text-4xl font-bold text-white mb-5">
              Your Project Could Be Next
            </h2>
            <p className="text-neutral-300 text-lg mb-8">
              Let us bring the same level of quality and care to your project. Get in touch today
              for a free consultation.
            </p>
            <Link href="/contact" className="bg-[#c8913a] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#a8742a] transition-colors inline-flex items-center gap-2">
              Start Your Project <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
