import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { CheckCircle, Award, Users, Clock, Star, ArrowRight, Target, Eye, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Shoty Homes",
  description:
    "Learn about Shoty Homes — our story, mission, values and the expert team behind every successful construction, finishing and engineering project.",
};

const values = [
  {
    icon: Target,
    title: "Mission",
    description:
      "To deliver exceptional construction, finishing and engineering services that transform spaces, create lasting value and exceed every client's expectations.",
  },
  {
    icon: Eye,
    title: "Vision",
    description:
      "To be the most trusted and respected construction and engineering company in Nigeria, recognised for our quality, innovation and client satisfaction.",
  },
  {
    icon: Heart,
    title: "Core Values",
    description:
      "Quality, integrity, innovation and attention to detail guide every decision we make and every project we undertake.",
  },
];

const team = [
  {
    name: "Oluwasegun Shoty",
    role: "Founder & CEO",
    description:
      "With over 15 years in construction and engineering, Oluwasegun founded Shoty Homes to redefine quality standards in the Nigerian construction industry.",
  },
  {
    name: "Amaka Obi",
    role: "Lead Interior Designer",
    description:
      "An award-winning interior designer with a passion for creating spaces that beautifully balance aesthetics, functionality and the client's unique personality.",
  },
  {
    name: "Biodun Adeyemi",
    role: "Senior Structural Engineer",
    description:
      "A certified structural engineer with expertise in residential and commercial construction, ensuring every build meets the highest safety and quality standards.",
  },
  {
    name: "Chinedu Okafor",
    role: "Project Manager",
    description:
      "A meticulous project manager who ensures every project is delivered on time, within budget and to the exact specifications agreed with the client.",
  },
];

const milestones = [
  { year: "2012", title: "Founded", desc: "Shoty Homes was established with a vision to transform Nigerian construction standards." },
  { year: "2015", title: "100 Projects", desc: "Completed our 100th project — a milestone that cemented our reputation for quality." },
  { year: "2018", title: "Team Expansion", desc: "Grew our team to 50+ professionals including engineers, designers and craftsmen." },
  { year: "2021", title: "Award Recognition", desc: "Recognised as one of Nigeria's leading construction and finishing companies." },
  { year: "2024", title: "500+ Projects", desc: "Delivered over 500 successful projects across residential and commercial sectors." },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-[#0f2540] py-24 px-6 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
          </div>
          <div className="max-w-7xl mx-auto relative">
            <div className="max-w-3xl">
              <span className="text-[#c8913a] text-sm font-semibold uppercase tracking-widest mb-4 block">
                Our Story
              </span>
              <h1 className="font-heading text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                Building Excellence
                <br />
                <span className="text-[#e4b05a]">Since 2012</span>
              </h1>
              <p className="text-neutral-300 text-xl leading-relaxed mb-8">
                Shoty Homes was born from a simple but powerful belief: that every Nigerian deserves
                a beautifully built, expertly finished space. We set out to change the standard —
                and we have never looked back.
              </p>
              <div className="flex gap-4">
                <Link
                  href="/contact"
                  className="bg-[#c8913a] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#a8742a] transition-colors flex items-center gap-2"
                >
                  Work With Us <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="py-24 px-6 bg-white">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl h-[500px] relative">
                <Image
                  src="/images/about/about-team.jpg"
                  alt="Shoty Homes team at work"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#c8913a] text-white p-6 rounded-2xl shadow-xl">
                <p className="text-4xl font-bold font-heading">98%</p>
                <p className="text-sm font-medium opacity-90">Client Satisfaction Rate</p>
              </div>
            </div>

            <div>
              <span className="text-[#c8913a] text-sm font-semibold uppercase tracking-widest mb-3 block">
                Our Story
              </span>
              <h2 className="font-heading text-4xl font-bold text-[#0f2540] mb-6 leading-tight">
                From Humble Beginnings to Industry Leadership
              </h2>
              <p className="text-neutral-600 leading-relaxed mb-5">
                Shoty Homes was founded in 2012 by Oluwasegun Shoty with a team of five dedicated
                craftsmen and a burning commitment to quality. Starting with residential house
                finishing projects in Lagos, we quickly built a reputation that set us apart — not
                just for the quality of our work, but for how we treated our clients.
              </p>
              <p className="text-neutral-600 leading-relaxed mb-5">
                Word spread fast. Homeowners told property developers. Developers told real estate
                companies. Within three years, we had grown to a team of 30, added interior
                decoration and painting services, and were completing projects across Lagos State.
              </p>
              <p className="text-neutral-600 leading-relaxed mb-8">
                Today, Shoty Homes is a full-service construction, finishing and engineering firm
                with over 500 completed projects, 200+ satisfied clients, and a team of 80+
                certified professionals. But our core values remain exactly the same as day one:
                Quality. Creativity. Integrity. Excellence.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "500+", label: "Projects Completed" },
                  { value: "12+", label: "Years of Experience" },
                  { value: "200+", label: "Happy Clients" },
                  { value: "80+", label: "Team Members" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-[#fafaf9] rounded-xl p-4 text-center border border-neutral-100">
                    <p className="text-[#c8913a] font-bold text-2xl font-heading">{stat.value}</p>
                    <p className="text-neutral-600 text-xs mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-24 px-6 bg-[#fafaf9]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-[#c8913a] text-sm font-semibold uppercase tracking-widest mb-3 block">
                What Drives Us
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#0f2540]">
                Mission, Vision & Values
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {values.map((v) => (
                <div key={v.title} className="bg-white rounded-2xl p-8 shadow-sm border border-neutral-100 card-hover text-center">
                  <div className="w-14 h-14 rounded-2xl bg-[#1a3c5e] flex items-center justify-center mx-auto mb-5">
                    <v.icon size={24} className="text-[#e4b05a]" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-[#1a3c5e] mb-3">{v.title}</h3>
                  <p className="text-neutral-600 text-sm leading-relaxed">{v.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Trust Us */}
        <section className="py-24 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-[#c8913a] text-sm font-semibold uppercase tracking-widest mb-3 block">
                  Our Standards
                </span>
                <h2 className="font-heading text-4xl font-bold text-[#0f2540] mb-8 leading-tight">
                  Quality You Can Trust, Results You Can See
                </h2>
                <div className="space-y-5">
                  {[
                    { icon: Award, title: "Certified Professionals", desc: "Our engineers and craftsmen hold relevant professional certifications and undergo continuous training to stay at the forefront of the industry." },
                    { icon: Users, title: "Client-Centric Approach", desc: "Your satisfaction is our measure of success. We listen carefully, communicate transparently and tailor every solution to your specific needs." },
                    { icon: Clock, title: "Proven Track Record", desc: "12+ years, 500+ projects and 200+ satisfied clients speak louder than any promise. Our portfolio tells the story of our consistent excellence." },
                    { icon: Star, title: "Premium Craftsmanship", desc: "We hold ourselves to the highest standards of workmanship. Every joint, finish and fitting is inspected to ensure perfection." },
                  ].map((item) => (
                    <div key={item.title} className="flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#1a3c5e]/10 flex items-center justify-center shrink-0">
                        <item.icon size={18} className="text-[#1a3c5e]" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-[#1a3c5e] mb-1">{item.title}</h4>
                        <p className="text-neutral-600 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Milestones */}
              <div>
                <h3 className="font-heading text-2xl font-bold text-[#1a3c5e] mb-8">Our Journey</h3>
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-px bg-[#c8913a]/30" />
                  <div className="space-y-8">
                    {milestones.map((m) => (
                      <div key={m.year} className="flex gap-6 relative">
                        <div className="w-8 h-8 rounded-full bg-[#c8913a] flex items-center justify-center shrink-0 relative z-10">
                          <span className="w-3 h-3 bg-white rounded-full" />
                        </div>
                        <div className="pb-2">
                          <span className="text-[#c8913a] text-xs font-bold uppercase tracking-widest">{m.year}</span>
                          <h4 className="font-bold text-[#1a3c5e] mt-0.5">{m.title}</h4>
                          <p className="text-neutral-600 text-sm mt-1 leading-relaxed">{m.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-24 px-6 bg-[#fafaf9]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-[#c8913a] text-sm font-semibold uppercase tracking-widest mb-3 block">
                Meet The Experts
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#0f2540] mb-5">
                The People Behind Every Project
              </h2>
              <p className="text-neutral-600 text-lg max-w-2xl mx-auto">
                Our team of certified professionals brings passion, skill and dedication to every
                project, no matter the size.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member) => (
                <div key={member.name} className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100 card-hover text-center">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#1a3c5e] to-[#c8913a] flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold font-heading">
                    {member.name.charAt(0)}
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#1a3c5e] mb-1">{member.name}</h3>
                  <p className="text-[#c8913a] text-xs font-semibold uppercase tracking-wider mb-3">{member.role}</p>
                  <p className="text-neutral-600 text-sm leading-relaxed">{member.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-6 bg-[#1a3c5e]">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-heading text-4xl font-bold text-white mb-5">
              Ready to Start Your Project?
            </h2>
            <p className="text-neutral-300 text-lg mb-8">
              Let&#39;s have a conversation about your vision. We offer free consultations and
              no-obligation project quotes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="bg-[#c8913a] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#a8742a] transition-colors flex items-center justify-center gap-2">
                Get Free Quote <ArrowRight size={18} />
              </Link>
              <Link href="/projects" className="border-2 border-white/30 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors">
                View Our Work
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
