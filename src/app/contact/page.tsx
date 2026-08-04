import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ContactForm from "@/components/ContactForm";
import { Phone, Mail, MapPin, Clock, MessageCircle, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | Shoty Homes",
  description:
    "Contact Shoty Homes for a free consultation and project quote. Reach us by phone, WhatsApp, email or visit our office in Lagos, Nigeria.",
};

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    value: "+234 806 992 2181",
    description: "Mon–Fri, 8am–6pm",
    href: "tel:+2348069922181",
    cta: "Call Us Now",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "+234 806 992 2181",
    description: "Quick responses, anytime",
    href: "https://wa.me/2348069922181",
    cta: "Open WhatsApp",
  },
  {
    icon: Mail,
    title: "Email",
    value: "info@shotyhomes.com",
    description: "We reply within 24 hours",
    href: "mailto:info@shotyhomes.com",
    cta: "Send Email",
  },
  {
    icon: MapPin,
    title: "Office",
    value: "Lagos, Nigeria",
    description: "Visit us by appointment",
    href: "#map",
    cta: "Get Directions",
  },
];

export default function ContactPage() {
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
              Get In Touch
            </span>
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-white mb-6">
              Let&apos;s Talk About
              <br />
              <span className="text-[#e4b05a]">Your Project</span>
            </h1>
            <p className="text-neutral-300 text-xl leading-relaxed max-w-2xl mx-auto">
              Ready to start your project? Have a question? We would love to hear from you. Reach
              out and our team will respond promptly.
            </p>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-16 px-6 bg-white">
          <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info) => (
              <a
                key={info.title}
                href={info.href}
                target={info.href.startsWith("http") ? "_blank" : undefined}
                rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="bg-[#fafaf9] border border-neutral-100 rounded-2xl p-6 text-center card-hover group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#1a3c5e] flex items-center justify-center mx-auto mb-4 group-hover:bg-[#c8913a] transition-colors">
                  <info.icon size={20} className="text-[#e4b05a] group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-semibold text-[#1a3c5e] mb-1">{info.title}</h3>
                <p className="text-neutral-700 text-sm font-medium mb-1">{info.value}</p>
                <p className="text-neutral-500 text-xs mb-3">{info.description}</p>
                <span className="text-[#c8913a] text-xs font-semibold group-hover:underline">
                  {info.cta} →
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* Form + Info */}
        <section className="py-16 px-6 bg-[#fafaf9]">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3 bg-white rounded-2xl shadow-sm border border-neutral-100 p-8">
              <h2 className="font-heading text-2xl font-bold text-[#0f2540] mb-2">
                Send Us a Message
              </h2>
              <p className="text-neutral-500 text-sm mb-8">
                Fill in the form below and we&apos;ll get back to you within 24 hours with a
                detailed response.
              </p>
              <ContactForm />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              {/* Working hours */}
              <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#1a3c5e] flex items-center justify-center">
                    <Clock size={18} className="text-[#e4b05a]" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#1a3c5e]">Working Hours</h3>
                </div>
                <div className="space-y-3">
                  {[
                    { day: "Monday – Friday", hours: "8:00am – 6:00pm" },
                    { day: "Saturday", hours: "9:00am – 2:00pm" },
                    { day: "Sunday", hours: "Closed" },
                  ].map((item) => (
                    <div key={item.day} className="flex justify-between items-center text-sm border-b border-neutral-50 pb-2 last:border-0">
                      <span className="text-neutral-600">{item.day}</span>
                      <span className={`font-semibold ${item.hours === "Closed" ? "text-red-500" : "text-[#1a3c5e]"}`}>
                        {item.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick actions */}
              <div className="bg-[#1a3c5e] rounded-2xl p-6 text-white">
                <h3 className="font-heading text-lg font-bold mb-4">Need a Quick Response?</h3>
                <p className="text-neutral-300 text-sm mb-5">
                  For urgent enquiries, WhatsApp or call us directly for a faster response.
                </p>
                <div className="space-y-3">
                  <a
                    href="https://wa.me/2348069922181?text=Hello%20Shoty%20Homes%2C%20I%27d%20like%20to%20discuss%20a%20project"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between bg-[#25D366] text-white px-4 py-3 rounded-xl font-semibold text-sm hover:bg-green-500 transition-colors w-full"
                  >
                    <span>WhatsApp Chat</span>
                    <ArrowRight size={16} />
                  </a>
                  <a
                    href="tel:+2348000000000"
                    className="flex items-center justify-between bg-[#c8913a] text-white px-4 py-3 rounded-xl font-semibold text-sm hover:bg-[#a8742a] transition-colors w-full"
                  >
                    <span>Call +234 800 000 0000</span>
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>

              {/* Why contact us */}
              <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-6">
                <h3 className="font-heading text-lg font-bold text-[#1a3c5e] mb-4">
                  What Happens Next?
                </h3>
                <div className="space-y-4">
                  {[
                    { step: "1", text: "We review your enquiry and assign a project specialist." },
                    { step: "2", text: "You receive a call or email within 24 hours to discuss your project." },
                    { step: "3", text: "We arrange a site visit and prepare your free, detailed project quote." },
                  ].map((item) => (
                    <div key={item.step} className="flex gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#c8913a] text-white text-xs font-bold flex items-center justify-center shrink-0">
                        {item.step}
                      </div>
                      <p className="text-neutral-600 text-sm leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Google Maps Placeholder */}
        <section id="map" className="py-0">
          <div className="h-96 bg-neutral-200 relative overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.7286442944967!2d3.3584613!3d6.4549946!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b2ae68280c1%3A0xdc9e87a367c3d9cb!2sLagos!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Shoty Homes location"
            />
          </div>
        </section>

        {/* FAQ CTA */}
        <section className="py-16 px-6 bg-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-heading text-3xl font-bold text-[#0f2540] mb-4">
              Have Questions First?
            </h2>
            <p className="text-neutral-600 mb-6">
              Check our FAQ section for answers to the most common questions about our services,
              pricing and process.
            </p>
            <Link
              href="/faqs"
              className="inline-flex items-center gap-2 border-2 border-[#1a3c5e] text-[#1a3c5e] px-6 py-3 rounded-xl font-semibold hover:bg-[#1a3c5e] hover:text-white transition-colors"
            >
              View FAQs <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
