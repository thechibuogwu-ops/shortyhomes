import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  ArrowRight,
  CheckCircle,
  Star,
  Award,
  Users,
  Clock,
  TrendingUp,
  ChevronDown,
  Phone,
  Mail,
} from "lucide-react";

const services = [
  {
    title: "Interior Decoration",
    description:
      "We transform interiors into beautiful, functional and inspiring spaces that reflect your unique style and personality.",
    icon: "🛋️",
    href: "/services/interior-decoration",
    image:
      "https://images.pexels.com/photos/8082312/pexels-photo-8082312.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
  },
  {
    title: "House Finishing",
    description:
      "Expert finishing services that give your building a flawless, elegant and lasting look — from screeding to tiling.",
    icon: "🏠",
    href: "/services/house-finishing",
    image:
      "https://images.pexels.com/photos/32383134/pexels-photo-32383134.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
  },
  {
    title: "Painting Services",
    description:
      "High-quality painting solutions for homes, offices and industrial spaces delivered with precision and excellence.",
    icon: "🎨",
    href: "/services/painting-services",
    image:
      "https://images.pexels.com/photos/36153946/pexels-photo-36153946.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
  },
  {
    title: "Structural Engineering",
    description:
      "Professional structural engineering services that ensure safety, strength and durability for every build.",
    icon: "🏗️",
    href: "/services/structural-engineering",
    image:
      "https://images.pexels.com/photos/31197870/pexels-photo-31197870.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
  },
];

const stats = [
  { value: "500+", label: "Projects Completed", icon: Award },
  { value: "12+", label: "Years Experience", icon: Clock },
  { value: "98%", label: "Client Satisfaction", icon: Star },
  { value: "200+", label: "Happy Clients", icon: Users },
];

const whyUs = [
  {
    title: "Engineering Excellence",
    description:
      "Our team of certified engineers and experienced craftsmen deliver precision-built solutions that stand the test of time.",
  },
  {
    title: "Premium Materials Only",
    description:
      "We source and use only the finest materials, ensuring durability, aesthetics and long-term value for every project.",
  },
  {
    title: "On-Time Delivery",
    description:
      "We respect your timeline. Our project management system ensures every milestone is hit and deadlines are met.",
  },
  {
    title: "Transparent Pricing",
    description:
      "No hidden costs, no surprises. We provide detailed quotes and maintain open communication throughout your project.",
  },
  {
    title: "End-to-End Service",
    description:
      "From initial consultation and design to final handover, we manage every aspect of your project with care.",
  },
  {
    title: "Post-Project Support",
    description:
      "Our relationship doesn't end at handover. We offer follow-up support and warranty coverage for all our work.",
  },
];

const process = [
  {
    step: "01",
    title: "Free Consultation",
    description:
      "We begin with a detailed consultation to understand your vision, requirements and budget.",
  },
  {
    step: "02",
    title: "Design & Planning",
    description:
      "Our experts create comprehensive designs, 3D renderings and detailed project plans for your approval.",
  },
  {
    step: "03",
    title: "Project Execution",
    description:
      "Our skilled team begins construction/finishing with full quality control and regular progress updates.",
  },
  {
    step: "04",
    title: "Final Handover",
    description:
      "We conduct thorough inspection, final touches and hand over your completed project to your full satisfaction.",
  },
];

const testimonials = [
  {
    name: "Adewale Okonkwo",
    role: "Property Developer",
    content:
      "Shoty Homes completely transformed my 6-unit apartment complex. The finishing work was immaculate — every detail was handled with such precision and care. Highly recommend their services.",
    rating: 5,
  },
  {
    name: "Ngozi Adeleke",
    role: "Homeowner",
    content:
      "The interior decoration team at Shoty Homes turned my house into a dream home. They truly listened to my vision and executed it beyond my expectations. Worth every naira.",
    rating: 5,
  },
  {
    name: "Emeka Eze",
    role: "Real Estate Developer",
    content:
      "Professional, punctual and perfectionist. Shoty Homes delivered our structural engineering project on time and within budget. Their technical expertise is unmatched.",
    rating: 5,
  },
];

const faqs = [
  {
    q: "How much does a typical project cost?",
    a: "Project costs vary based on size, scope and specifications. We provide free, detailed quotes after an initial consultation. There are no hidden fees — the price we quote is the price you pay.",
  },
  {
    q: "How long does a typical project take?",
    a: "Timelines depend on the project type and scale. Interior decoration typically takes 2–6 weeks, house finishing 4–12 weeks, and larger structural projects are planned on a case-by-case basis.",
  },
  {
    q: "Do you offer a warranty on your work?",
    a: "Yes. We stand behind the quality of our work and offer warranty coverage on all our projects. Specific warranty terms are included in your project contract.",
  },
  {
    q: "What areas do you cover?",
    a: "We currently operate in Lagos and surrounding areas, with capacity to take on projects across Nigeria for large-scale developments.",
  },
];

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        {/* ─── HERO ─── */}
        <section className="relative min-h-[92vh] flex items-center overflow-hidden">
          <Image
            src="/images/hero/hero-bg.jpg"
            alt="Shoty Homes premium construction and finishing"
            fill
            className="object-cover object-center"
            priority
            quality={90}
          />
          <div className="absolute inset-0 hero-overlay" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
                <span className="w-2 h-2 bg-[#c8913a] rounded-full animate-pulse" />
                <span className="text-white/90 text-sm font-medium">
                  Premium Construction & Engineering
                </span>
              </div>

              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
                We Build Spaces
                <br />
                <span className="text-[#e4b05a]">That Inspire.</span>
              </h1>

              <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl">
                Shoty Homes delivers world-class interior decoration, precision house finishing,
                expert painting and structural engineering — transforming your vision into
                extraordinary reality.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-16">
                <Link
                  href="/contact"
                  className="bg-[#c8913a] text-white px-8 py-4 rounded-xl font-bold text-base hover:bg-[#a8742a] transition-all hover:scale-105 flex items-center justify-center gap-2 shadow-xl shadow-amber-900/30"
                >
                  Get Free Quote
                  <ArrowRight size={18} />
                </Link>
                <Link
                  href="/projects"
                  className="bg-white/10 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-xl font-bold text-base hover:bg-white/20 transition-all flex items-center justify-center gap-2"
                >
                  View Our Work
                </Link>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 text-center"
                  >
                    <p className="text-[#e4b05a] font-bold text-2xl font-heading">
                      {stat.value}
                    </p>
                    <p className="text-white/70 text-xs mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 flex flex-col items-center gap-2 animate-bounce">
            <ChevronDown size={20} />
          </div>
        </section>

        {/* ─── INTRO ─── */}
        <section className="py-24 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-[#c8913a] text-sm font-semibold uppercase tracking-widest">
                  Who We Are
                </span>
                <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#0f2540] mt-3 mb-6 leading-tight">
                  Building Trust, One
                  <br />
                  Project at a Time
                </h2>
                <p className="text-neutral-600 text-lg leading-relaxed mb-6">
                  Shoty Homes is a premier construction, finishing and engineering company committed
                  to delivering exceptional quality across every project we undertake. With over a
                  decade of experience, we have built our reputation on precision, reliability and
                  an unwavering attention to detail.
                </p>
                <p className="text-neutral-600 leading-relaxed mb-8">
                  Whether you are a homeowner looking to renovate your living space, a property
                  developer requiring large-scale finishing, or a business owner seeking structural
                  engineering expertise — Shoty Homes is your trusted partner from concept to
                  completion.
                </p>

                <div className="flex flex-col gap-3 mb-10">
                  {[
                    "Certified engineers and master craftsmen",
                    "Premium materials sourced from trusted suppliers",
                    "Comprehensive project management",
                    "Transparent pricing with no hidden costs",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle
                        size={20}
                        className="text-[#c8913a] shrink-0 mt-0.5"
                      />
                      <span className="text-neutral-700">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="flex gap-4">
                  <Link
                    href="/about"
                    className="bg-[#1a3c5e] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#0f2540] transition-colors text-sm"
                  >
                    Learn More About Us
                  </Link>
                  <a
                    href="tel:+2348069922181"
                    className="border-2 border-[#1a3c5e] text-[#1a3c5e] px-6 py-3 rounded-xl font-semibold hover:bg-[#1a3c5e] hover:text-white transition-colors text-sm flex items-center gap-2"
                  >
                    <Phone size={16} />
                    Call Us
                  </a>
                </div>
              </div>

              <div className="relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[500px]">
                  <Image
                    src="/images/team/shorty.jpg"
                    alt="Shoty Homes professional team"
                    fill
                    className="object-cover"
                  />
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-6 -left-6 bg-[#c8913a] text-white p-6 rounded-2xl shadow-xl">
                  <p className="text-3xl font-bold font-heading">12+</p>
                  <p className="text-sm font-medium opacity-90">Years of Excellence</p>
                </div>
                <div className="absolute -top-6 -right-6 bg-[#1a3c5e] text-white p-5 rounded-2xl shadow-xl">
                  <TrendingUp size={28} className="text-[#e4b05a]" />
                  <p className="text-xs mt-1 font-medium">Growing Stronger</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── SERVICES ─── */}
        <section className="py-24 px-6 bg-[#fafaf9]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-[#c8913a] text-sm font-semibold uppercase tracking-widest">
                What We Do
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#0f2540] mt-3 mb-5">
                Our Core Services
              </h2>
              <p className="text-neutral-600 text-lg leading-relaxed">
                From structural foundations to exquisite interiors, we offer a comprehensive suite
                of construction and finishing services designed to exceed your expectations.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {services.map((service) => (
                <Link
                  key={service.title}
                  href={service.href}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-neutral-100 card-hover"
                >
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <span className="absolute bottom-4 left-4 text-3xl">{service.icon}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-xl font-bold text-[#1a3c5e] mb-2 group-hover:text-[#c8913a] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-neutral-600 text-sm leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <div className="flex items-center gap-2 text-[#c8913a] font-semibold text-sm">
                      Learn More
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 border-2 border-[#1a3c5e] text-[#1a3c5e] px-8 py-3.5 rounded-xl font-semibold hover:bg-[#1a3c5e] hover:text-white transition-colors"
              >
                View All Services
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* ─── WHY CHOOSE US ─── */}
        <section className="py-24 px-6 bg-[#0f2540] relative overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
          </div>
          <div className="max-w-7xl mx-auto relative">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-[#c8913a] text-sm font-semibold uppercase tracking-widest">
                Our Advantage
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mt-3 mb-5">
                Why Choose Shoty Homes?
              </h2>
              <p className="text-neutral-400 text-lg leading-relaxed">
                We don&#39;t just build — we create lasting value. Here is what sets Shoty Homes apart
                from the competition.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {whyUs.map((item, i) => (
                <div
                  key={item.title}
                  className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#c8913a] flex items-center justify-center text-white font-bold font-heading text-sm mb-4">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2 font-heading">
                    {item.title}
                  </h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── PROCESS ─── */}
        <section className="py-24 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-[#c8913a] text-sm font-semibold uppercase tracking-widest">
                How We Work
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#0f2540] mt-3 mb-5">
                Our Simple 4-Step Process
              </h2>
              <p className="text-neutral-600 text-lg leading-relaxed">
                A clear, structured approach that ensures your project is delivered on time, within
                budget, and to the highest standard.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {process.map((step, i) => (
                <div key={step.step} className="relative">
                  {i < process.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-[#c8913a] to-transparent z-0" />
                  )}
                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1a3c5e] to-[#2d5a8e] flex items-center justify-center text-[#e4b05a] font-bold text-xl font-heading mb-5 shadow-lg">
                      {step.step}
                    </div>
                    <h3 className="font-heading text-xl font-bold text-[#1a3c5e] mb-3">
                      {step.title}
                    </h3>
                    <p className="text-neutral-600 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── STATS BANNER ─── */}
        <section className="py-20 px-6 bg-gradient-to-r from-[#c8913a] to-[#e4b05a]">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-white font-bold text-4xl md:text-5xl font-heading mb-2">
                    {stat.value}
                  </p>
                  <p className="text-white/80 font-medium text-sm uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── FEATURED PROJECTS ─── */}
        <section className="py-24 px-6 bg-[#fafaf9]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
              <div>
                <span className="text-[#c8913a] text-sm font-semibold uppercase tracking-widest">
                  Our Portfolio
                </span>
                <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#0f2540] mt-3">
                  Featured Projects
                </h2>
              </div>
              <Link
                href="/projects"
                className="flex items-center gap-2 text-[#1a3c5e] font-semibold hover:text-[#c8913a] transition-colors"
              >
                View All Projects <ArrowRight size={18} />
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "Luxury Villa – Lekki",
                  category: "Interior Decoration",
                  img: "https://images.pexels.com/photos/8082227/pexels-photo-8082227.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
                },
                {
                  title: "Commercial Complex – VI",
                  category: "House Finishing",
                  img: "https://images.pexels.com/photos/7031604/pexels-photo-7031604.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
                },
                {
                  title: "Residential Estate – Ajah",
                  category: "Structural Engineering",
                  img: "https://images.pexels.com/photos/31197870/pexels-photo-31197870.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
                },
              ].map((project) => (
                <div
                  key={project.title}
                  className="group relative rounded-2xl overflow-hidden h-80 shadow-lg card-hover"
                >
                  <Image
                    src={project.img}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="text-[#e4b05a] text-xs font-semibold uppercase tracking-wider mb-2 block">
                      {project.category}
                    </span>
                    <h3 className="text-white font-bold text-xl font-heading">{project.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── TESTIMONIALS ─── */}
        <section className="py-24 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-[#c8913a] text-sm font-semibold uppercase tracking-widest">
                Client Stories
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#0f2540] mt-3 mb-5">
                What Our Clients Say
              </h2>
              <p className="text-neutral-600 text-lg">
                Don&#39;t take our word for it — hear from the people we&#39;ve had the privilege of
                serving.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((t) => (
                <div
                  key={t.name}
                  className="bg-[#fafaf9] border border-neutral-100 rounded-2xl p-7 card-hover"
                >
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={16} className="text-[#c8913a] fill-[#c8913a]" />
                    ))}
                  </div>
                  <p className="text-neutral-700 leading-relaxed text-sm mb-6 italic">
                    &#34;{t.content}&#34;
                  </p>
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

        {/* ─── FAQs ─── */}
        <section className="py-24 px-6 bg-[#fafaf9]">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-[#c8913a] text-sm font-semibold uppercase tracking-widest">
                Got Questions?
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#0f2540] mt-3 mb-5">
                Frequently Asked Questions
              </h2>
              <p className="text-neutral-600 text-lg">
                Answers to the questions we hear most often from new clients.
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="bg-white border border-neutral-100 rounded-xl p-6 shadow-sm group"
                >
                  <summary className="font-semibold text-[#1a3c5e] cursor-pointer flex justify-between items-center text-sm md:text-base list-none">
                    {faq.q}
                    <ChevronDown size={18} className="text-[#c8913a] group-open:rotate-180 transition-transform shrink-0 ml-4" />
                  </summary>
                  <p className="mt-4 text-neutral-600 leading-relaxed text-sm">{faq.a}</p>
                </details>
              ))}
            </div>

            <div className="text-center mt-10">
              <Link
                href="/faqs"
                className="text-[#1a3c5e] font-semibold hover:text-[#c8913a] transition-colors flex items-center gap-2 justify-center"
              >
                View All FAQs <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* ─── FINAL CTA ─── */}
        <section className="py-24 px-6 bg-[#1a3c5e] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#c8913a]/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#c8913a]/10 rounded-full blur-2xl" />
          <div className="max-w-4xl mx-auto text-center relative">
            <span className="text-[#e4b05a] text-sm font-semibold uppercase tracking-widest mb-4 block">
              Start Your Project
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Ready to Build Something
              <span className="text-[#e4b05a]"> Extraordinary?</span>
            </h2>
            <p className="text-neutral-300 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
              Take the first step towards your dream space. Contact us today for a free consultation
              and no-obligation project quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-[#c8913a] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#a8742a] transition-all hover:scale-105 flex items-center justify-center gap-2 shadow-xl"
              >
                Get Free Quote <ArrowRight size={18} />
              </Link>
              <a
                href="https://wa.me/2348069922181"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white px-8 py-4 rounded-xl font-bold hover:bg-green-500 transition-all hover:scale-105 flex items-center justify-center gap-2"
              >
                WhatsApp Us Now
              </a>
              <a
                href="mailto:info@shotyhomes.com"
                className="bg-white/10 border border-white/30 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-colors flex items-center justify-center gap-2"
              >
                <Mail size={18} />
                Email Us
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
