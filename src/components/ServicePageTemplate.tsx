import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle, Star, ChevronDown } from "lucide-react";

interface ServiceDetail {
  title: string;
  description: string;
}

interface Benefit {
  title: string;
  description: string;
}

interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

interface Testimonial {
  name: string;
  role: string;
  content: string;
  rating: number;
}

interface FAQ {
  q: string;
  a: string;
}

interface RelatedProject {
  title: string;
  category: string;
  location: string;
  imageUrl: string;
}

export interface ServicePageProps {
  heroImage: string;
  heroTitle: string;
  heroSubtitle: string;
  heroTag: string;
  overviewTitle: string;
  overviewText: string[];
  overviewImage: string;
  benefits: Benefit[];
  serviceDetails: ServiceDetail[];
  whyUs: string[];
  process: ProcessStep[];
  testimonials: Testimonial[];
  faqs: FAQ[];
  relatedProjects: RelatedProject[];
  ctaTitle: string;
  ctaText: string;
}

export default function ServicePageTemplate({
  heroImage,
  heroTitle,
  heroSubtitle,
  heroTag,
  overviewTitle,
  overviewText,
  overviewImage,
  benefits,
  serviceDetails,
  whyUs,
  process,
  testimonials,
  faqs,
  relatedProjects,
  ctaTitle,
  ctaText,
}: ServicePageProps) {
  return (
    <main>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[480px] flex items-center overflow-hidden">
        <Image
          src={heroImage}
          alt={heroTitle}
          fill
          className="object-cover object-center"
          priority
          quality={85}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f2540]/90 to-[#0f2540]/50" />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-[#c8913a] rounded-full" />
              <span className="text-white/90 text-sm font-medium">{heroTag}</span>
            </div>
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-white leading-tight mb-5">
              {heroTitle}
            </h1>
            <p className="text-white/80 text-xl leading-relaxed mb-8">{heroSubtitle}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="bg-[#c8913a] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#a8742a] transition-colors flex items-center justify-center gap-2"
              >
                Get Free Quote <ArrowRight size={18} />
              </Link>
              <a
                href="https://wa.me/2348069922181"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white px-8 py-4 rounded-xl font-bold hover:bg-green-500 transition-colors flex items-center justify-center gap-2"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="bg-[#fafaf9] border-b border-neutral-100 py-3 px-6">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-sm text-neutral-500">
          <Link href="/" className="hover:text-[#c8913a] transition-colors">Home</Link>
          <span>/</span>
          <Link href="/services" className="hover:text-[#c8913a] transition-colors">Services</Link>
          <span>/</span>
          <span className="text-[#1a3c5e] font-medium">{heroTitle}</span>
        </div>
      </div>

      {/* Overview */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[#c8913a] text-sm font-semibold uppercase tracking-widest mb-3 block">
              Service Overview
            </span>
            <h2 className="font-heading text-4xl font-bold text-[#0f2540] mb-6 leading-tight">
              {overviewTitle}
            </h2>
            <div className="space-y-4">
              {overviewText.map((para, i) => (
                <p key={i} className="text-neutral-600 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[420px]">
            <Image
              src={overviewImage}
              alt={overviewTitle}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 px-6 bg-[#fafaf9]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#c8913a] text-sm font-semibold uppercase tracking-widest mb-3 block">
              Why This Service Matters
            </span>
            <h2 className="font-heading text-4xl font-bold text-[#0f2540]">
              Key Benefits
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, i) => (
              <div key={benefit.title} className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100 card-hover">
                <div className="w-10 h-10 rounded-xl bg-[#1a3c5e] flex items-center justify-center text-[#e4b05a] font-bold font-heading text-sm mb-4">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="font-heading text-lg font-bold text-[#1a3c5e] mb-2">{benefit.title}</h3>
                <p className="text-neutral-600 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#c8913a] text-sm font-semibold uppercase tracking-widest mb-3 block">
              What&apos;s Included
            </span>
            <h2 className="font-heading text-4xl font-bold text-[#0f2540]">
              Detailed Services
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {serviceDetails.map((detail) => (
              <div key={detail.title} className="flex gap-4 p-5 bg-[#fafaf9] rounded-xl border border-neutral-100">
                <CheckCircle size={20} className="text-[#c8913a] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-[#1a3c5e] mb-1">{detail.title}</h4>
                  <p className="text-neutral-600 text-sm leading-relaxed">{detail.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6 bg-[#0f2540]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#c8913a] text-sm font-semibold uppercase tracking-widest mb-3 block">
                Our Difference
              </span>
              <h2 className="font-heading text-4xl font-bold text-white mb-8 leading-tight">
                Why Choose Shoty Homes for This Service?
              </h2>
              <div className="space-y-4">
                {whyUs.map((point) => (
                  <div key={point} className="flex gap-3">
                    <CheckCircle size={18} className="text-[#c8913a] shrink-0 mt-0.5" />
                    <p className="text-neutral-300 text-sm leading-relaxed">{point}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex gap-4">
                <Link href="/contact" className="bg-[#c8913a] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#a8742a] transition-colors text-sm flex items-center gap-2">
                  Get Free Quote <ArrowRight size={16} />
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "500+", label: "Projects Completed" },
                { value: "12+", label: "Years Experience" },
                { value: "98%", label: "Satisfaction Rate" },
                { value: "200+", label: "Happy Clients" },
              ].map((stat) => (
                <div key={stat.label} className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
                  <p className="text-[#e4b05a] font-bold text-3xl font-heading">{stat.value}</p>
                  <p className="text-neutral-400 text-xs mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#c8913a] text-sm font-semibold uppercase tracking-widest mb-3 block">
              How It Works
            </span>
            <h2 className="font-heading text-4xl font-bold text-[#0f2540]">
              Our Process
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, i) => (
              <div key={step.step} className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1a3c5e] to-[#2d5a8e] flex items-center justify-center text-[#e4b05a] font-bold text-xl font-heading mx-auto mb-5 shadow-lg">
                  {step.step}
                </div>
                <h3 className="font-heading text-lg font-bold text-[#1a3c5e] mb-2">{step.title}</h3>
                <p className="text-neutral-600 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Projects */}
      <section className="py-24 px-6 bg-[#fafaf9]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <span className="text-[#c8913a] text-sm font-semibold uppercase tracking-widest mb-3 block">
                Recent Work
              </span>
              <h2 className="font-heading text-4xl font-bold text-[#0f2540]">Recent Projects</h2>
            </div>
            <Link href="/projects" className="flex items-center gap-2 text-[#1a3c5e] font-semibold hover:text-[#c8913a] transition-colors text-sm">
              View All Projects <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedProjects.map((project) => (
              <div key={project.title} className="group relative rounded-2xl overflow-hidden h-72 shadow-lg card-hover">
                <Image
                  src={project.imageUrl}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <span className="text-[#e4b05a] text-xs font-semibold uppercase tracking-wider mb-1 block">{project.category}</span>
                  <h3 className="text-white font-bold text-lg font-heading">{project.title}</h3>
                  <p className="text-white/70 text-xs mt-1">{project.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#c8913a] text-sm font-semibold uppercase tracking-widest mb-3 block">
              Client Reviews
            </span>
            <h2 className="font-heading text-4xl font-bold text-[#0f2540]">
              What Clients Say
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-[#fafaf9] border border-neutral-100 rounded-2xl p-7 card-hover">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={15} className="text-[#c8913a] fill-[#c8913a]" />
                  ))}
                </div>
                <p className="text-neutral-700 leading-relaxed text-sm mb-6 italic">&#34;{t.content}&#34;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1a3c5e] to-[#c8913a] flex items-center justify-center text-white font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-[#1a3c5e] text-sm">{t.name}</p>
                    <p className="text-neutral-500 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 px-6 bg-[#fafaf9]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#c8913a] text-sm font-semibold uppercase tracking-widest mb-3 block">
              Got Questions?
            </span>
            <h2 className="font-heading text-4xl font-bold text-[#0f2540]">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="bg-white border border-neutral-100 rounded-xl p-6 shadow-sm group">
                <summary className="font-semibold text-[#1a3c5e] cursor-pointer flex justify-between items-center text-sm md:text-base list-none">
                  {faq.q}
                  <ChevronDown size={18} className="text-[#c8913a] group-open:rotate-180 transition-transform shrink-0 ml-4" />
                </summary>
                <p className="mt-4 text-neutral-600 leading-relaxed text-sm">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-[#1a3c5e]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading text-4xl font-bold text-white mb-5">{ctaTitle}</h2>
          <p className="text-neutral-300 text-lg mb-8">{ctaText}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-[#c8913a] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#a8742a] transition-colors flex items-center justify-center gap-2">
              Get Free Quote <ArrowRight size={18} />
            </Link>
            <a href="https://wa.me/2348069922181" target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-white px-8 py-4 rounded-xl font-bold hover:bg-green-500 transition-colors flex items-center justify-center gap-2">
              WhatsApp Us Now
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
