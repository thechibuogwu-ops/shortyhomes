import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { ChevronDown, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Shoty Homes",
  description:
    "Find answers to the most common questions about Shoty Homes' construction, interior decoration, house finishing, painting and structural engineering services.",
};

const faqCategories = [
  {
    category: "General",
    faqs: [
      { q: "What services does Shoty Homes offer?", a: "Shoty Homes offers four core services: Interior Decoration, House Finishing, Painting Services and Structural Engineering. We provide these services for residential, commercial and industrial properties across Lagos and Nigeria." },
      { q: "What areas does Shoty Homes serve?", a: "We currently operate across Lagos State, including Lekki, Victoria Island, Ikoyi, Ikeja, Ajah, Sangotedo, Banana Island and surrounding areas. We also take on projects across Nigeria for large-scale developments." },
      { q: "How do I get a project quote?", a: "Getting a quote is simple. Contact us via our website contact form, call us directly, or send us a WhatsApp message describing your project. We will arrange a free consultation and site visit to prepare a detailed, itemised quote at no cost to you." },
      { q: "How long has Shoty Homes been in business?", a: "Shoty Homes was founded in 2012. We have over 12 years of experience and have successfully completed 500+ projects across residential and commercial sectors." },
    ],
  },
  {
    category: "Pricing & Contracts",
    faqs: [
      { q: "Are there any hidden costs in your quotes?", a: "Absolutely not. We believe in complete transparency. Our quotes are detailed and itemised, covering all materials, labour, project management and any other costs. What we quote is what you pay — no surprises." },
      { q: "Do you require a deposit before starting work?", a: "Yes. A deposit is required before work commences, which is industry standard. The deposit amount and payment schedule are clearly outlined in our contract. We work to a payment structure tied to project milestones." },
      { q: "What payment methods do you accept?", a: "We accept bank transfers and other standard payment methods. Full details are provided in your project contract." },
      { q: "Can you work within a tight budget?", a: "Yes. We have experience delivering excellent results across a wide range of budgets. We can advise on where to invest for maximum impact and where to make savings without compromising quality." },
    ],
  },
  {
    category: "Project Process",
    faqs: [
      { q: "How long does a typical project take?", a: "Timelines depend on the type and scale of work. Interior decoration of a single room: 2–4 weeks. Full home interior decoration: 8–16 weeks. House finishing (3-bedroom): 6–10 weeks. Painting (residential): 1–3 weeks. Structural engineering design: 2–6 weeks. We always provide a detailed project schedule before work begins." },
      { q: "Will I get regular updates on my project?", a: "Yes. We assign a dedicated project manager to every project who provides regular progress updates. You will always know exactly where your project stands." },
      { q: "What happens if there are delays?", a: "We take project timelines seriously and have strong project management processes to minimise delays. If delays do occur due to unforeseen circumstances, we communicate proactively and work to minimise the impact." },
      { q: "Do I need to vacate my property during works?", a: "This depends on the type and scale of work. For minor works, you can typically remain in your property. For major works, we advise on the best approach during the consultation stage." },
    ],
  },
  {
    category: "Quality & Warranty",
    faqs: [
      { q: "What quality standards do you work to?", a: "All our work is carried out in accordance with relevant Nigerian building standards and equivalent international best practices. We have a rigorous internal quality control process at every stage of every project." },
      { q: "Do you offer a warranty on your work?", a: "Yes. We provide warranty coverage on all our work. Specific warranty terms depend on the type of work and are clearly stated in your project contract." },
      { q: "What if I am not happy with the work?", a: "Client satisfaction is our top priority. If you are not completely satisfied with any aspect of the work, we will address it promptly at no additional cost. We do not consider a project complete until you are 100% happy." },
      { q: "Are your contractors and subcontractors vetted?", a: "Yes. All our workers, craftsmen and subcontractors are vetted, trained and supervised by our project management team. We take full responsibility for every person working on your project." },
    ],
  },
  {
    category: "Interior Decoration",
    faqs: [
      { q: "Do I need to have a design idea before contacting you?", a: "Not at all. Many of our clients come to us with no specific design ideas — just a feeling or a desired outcome. Our designers will guide you through the entire creative process and help you discover what you truly want." },
      { q: "Do you procure furniture and materials or do I supply them?", a: "We offer a full-service approach that includes furniture procurement, material sourcing and installation. However, we can also work with client-supplied items if preferred. The choice is entirely yours." },
      { q: "Can you work on just one room?", a: "Absolutely. We take on projects of all sizes — from a single room refresh to a complete home transformation. Every project receives the same level of care and attention to detail." },
    ],
  },
  {
    category: "Structural Engineering",
    faqs: [
      { q: "What is COREN and are your engineers registered?", a: "COREN is the Council for the Regulation of Engineering in Nigeria. It is the statutory body that regulates engineering practice in Nigeria. Yes — all our structural engineers are fully COREN registered and qualified to sign and certify structural drawings for regulatory submission." },
      { q: "Do I need a structural engineer for building plan approval?", a: "Yes. Building plan approval in Lagos and most Nigerian states requires certified structural drawings signed by a COREN-registered structural engineer. Shoty Homes provides this service as part of our structural engineering package." },
      { q: "Can you assess an existing building?", a: "Yes. Structural assessments of existing buildings are a core part of our service offering. We provide detailed structural condition reports, load capacity analyses and safety certifications." },
    ],
  },
];

export default function FAQsPage() {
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
              Got Questions?
            </span>
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-white mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-neutral-300 text-xl leading-relaxed max-w-3xl mx-auto">
              Everything you need to know about working with Shoty Homes. Can&#39;t find your answer?
              Contact us directly.
            </p>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-24 px-6 bg-white">
          <div className="max-w-4xl mx-auto space-y-16">
            {faqCategories.map((cat) => (
              <div key={cat.category}>
                <div className="flex items-center gap-3 mb-8">
                  <div className="h-px flex-1 bg-neutral-100" />
                  <h2 className="font-heading text-2xl font-bold text-[#1a3c5e] whitespace-nowrap px-2">
                    {cat.category}
                  </h2>
                  <div className="h-px flex-1 bg-neutral-100" />
                </div>
                <div className="space-y-3">
                  {cat.faqs.map((faq) => (
                    <details
                      key={faq.q}
                      className="bg-[#fafaf9] border border-neutral-100 rounded-xl p-6 group"
                    >
                      <summary className="font-semibold text-[#1a3c5e] cursor-pointer flex justify-between items-center text-sm md:text-base list-none">
                        {faq.q}
                        <ChevronDown size={18} className="text-[#c8913a] group-open:rotate-180 transition-transform shrink-0 ml-4" />
                      </summary>
                      <p className="mt-4 text-neutral-600 leading-relaxed text-sm">{faq.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Still have questions */}
        <section className="py-20 px-6 bg-[#fafaf9]">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-heading text-3xl font-bold text-[#0f2540] mb-4">
              Still Have Questions?
            </h2>
            <p className="text-neutral-600 text-lg mb-8">
              Our team is ready to answer any question you have. Reach out through any channel that
              works best for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="bg-[#1a3c5e] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#0f2540] transition-colors flex items-center justify-center gap-2">
                Contact Us <ArrowRight size={18} />
              </Link>
              <a href="https://wa.me/2348069922181" target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-white px-8 py-4 rounded-xl font-bold hover:bg-green-500 transition-colors flex items-center justify-center gap-2">
                WhatsApp Chat
              </a>
              <a href="tel:+2348069922181" className="border-2 border-[#1a3c5e] text-[#1a3c5e] px-8 py-4 rounded-xl font-bold hover:bg-[#1a3c5e] hover:text-white transition-colors">
                Call Us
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
