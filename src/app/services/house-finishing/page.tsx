import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "House Finishing Services | Shoty Homes",
  description:
    "Professional house finishing services in Lagos. Expert screeding, tiling, plastering, ceiling, and all finishing works that give your building a flawless, lasting look.",
  keywords: ["house finishing", "building finishing Nigeria", "tiling services Lagos", "plastering services", "house renovation"],
};

const data = {
  heroImage: "https://images.pexels.com/photos/32383134/pexels-photo-32383134.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1400",
  heroTag: "House Finishing",
  heroTitle: "Flawless Finishing. Lasting Impressions.",
  heroSubtitle: "Expert house finishing services that transform rough structures into polished, beautiful buildings. Every surface, every detail, finished to perfection.",
  overviewTitle: "Premium House Finishing That Elevates Every Building",
  overviewText: [
    "House finishing is where a building truly comes to life. It is the stage where craftsmanship meets artistry — where rough concrete and brickwork are transformed into smooth, elegant surfaces that define how a space looks and feels for decades to come. At Shoty Homes, we treat every finishing project as a work of craft, not just construction.",
    "Our house finishing services cover every aspect of interior and exterior finishing, from screeding and plastering through to tiling, ceiling works, door and window installations, and all final surface treatments. We use premium materials sourced from trusted suppliers, applied by skilled craftsmen with years of hands-on expertise.",
    "Whether you are finishing a new build, renovating an existing property, or upgrading specific areas of your home or commercial building, Shoty Homes delivers finishing works that are flawless, durable and designed to maintain their quality for years to come.",
  ],
  overviewImage: "https://images.pexels.com/photos/7031604/pexels-photo-7031604.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800",
  benefits: [
    { title: "Significantly Increased Property Value", description: "Superior finishing work dramatically increases the market value and saleability of any residential or commercial property." },
    { title: "Durability That Lasts Decades", description: "We use only premium materials and tested techniques that ensure your finishing work remains pristine for years." },
    { title: "Flawless Surface Quality", description: "Our team of master craftsmen delivers perfectly smooth, level surfaces with no cracks, chips or inconsistencies." },
    { title: "Comprehensive Coverage", description: "From floors and walls to ceilings and exteriors — we handle every surface and finishing element in your building." },
    { title: "Premium Material Specifications", description: "Access to high-grade tiles, plaster, coatings and finishing materials at competitive rates through our supplier network." },
    { title: "Project Management Included", description: "Dedicated project management to coordinate all trades, maintain quality and ensure your project stays on schedule." },
  ],
  serviceDetails: [
    { title: "Floor Screeding & Levelling", description: "Precision screeding to create perfectly level, smooth floor surfaces ready for any final floor finish." },
    { title: "Wall Plastering & Rendering", description: "Expert plastering of interior and exterior walls to achieve smooth, durable surfaces ready for painting or tiling." },
    { title: "Floor & Wall Tiling", description: "Meticulous tiling installation using premium tiles in any style — ceramic, porcelain, marble, granite and more." },
    { title: "Ceiling Works (POP & Gypsum)", description: "Beautiful suspended ceilings, POP designs, cove mouldings and recessed lighting installations." },
    { title: "Door & Window Installation", description: "Precision fitting of all internal and external doors, frames, windows and ironmongery." },
    { title: "Skirting & Coving", description: "Detailed installation of floor skirting boards and ceiling coving for a polished, finished look." },
    { title: "External Rendering & Cladding", description: "Durable exterior renders, textured coatings and cladding systems that protect and beautify your building facade." },
    { title: "Bathroom & Kitchen Fitting", description: "Complete fitting of bathroom suites, kitchen units, worktops, fixtures and all associated plumbing finishing works." },
  ],
  whyUs: [
    "Certified master craftsmen with 10+ years of specialised house finishing experience",
    "Strict quality control process at every stage — no surface leaves our team without approval",
    "Premium material procurement — we never compromise on material quality",
    "Detailed project scheduling to minimise disruption and ensure on-time delivery",
    "Comprehensive site clean-up and waste disposal included in every contract",
    "Warranty provided on all our finishing works",
    "Transparent progress updates so you always know exactly where your project stands",
  ],
  process: [
    { step: "01", title: "Site Assessment", description: "Detailed inspection of the building to assess scope, identify requirements and produce an accurate quotation." },
    { step: "02", title: "Material Specification", description: "We work with you to select the right materials, finishes and specifications that meet your vision and budget." },
    { step: "03", title: "Phased Execution", description: "Our skilled teams work methodically through each phase of finishing with rigorous quality checks at every stage." },
    { step: "04", title: "Snagging & Handover", description: "Thorough snagging inspection, final touch-ups and a comprehensive handover to your complete satisfaction." },
  ],
  testimonials: [
    { name: "Emeka Okonkwo", role: "Property Developer, Lekki", content: "Shoty Homes finished all 24 units of my apartment complex to an exceptional standard. The tiling work alone was worth every naira — perfectly laid, perfectly grouted.", rating: 5 },
    { name: "Mrs Afolabi Ogunlade", role: "Homeowner, Ajah", content: "My house had terrible finishing from the original builder. Shoty Homes came in and completely remedied everything. The transformation is unbelievable.", rating: 5 },
    { name: "Sule Danladi", role: "Commercial Developer", content: "We used Shoty Homes for the finishing of our new office complex. The quality, professionalism and attention to detail was exactly what our project required.", rating: 5 },
  ],
  faqs: [
    { q: "What is included in your house finishing service?", a: "Our house finishing service covers all surface finishing works including screeding, plastering, tiling, ceilings, doors, windows, skirting and exterior rendering. We provide a comprehensive scope document for every project." },
    { q: "Can you fix poor finishing work from a previous contractor?", a: "Yes — remedial finishing works are one of our specialties. We assess the existing work, identify all defects and implement a structured remediation plan to bring the finishing up to our high standard." },
    { q: "Do you supply the materials or should I?", a: "We can work either way. Many clients prefer us to supply all materials as part of our service — this ensures quality and consistency. We can also work with client-supplied materials if preferred." },
    { q: "How long does house finishing take?", a: "A typical 3-bedroom home finishing project takes 6–10 weeks. Larger properties and commercial projects are scheduled on a case-by-case basis. We always provide a detailed timeline before starting." },
  ],
  relatedProjects: [
    { title: "Luxury Estate – Finishing Package", category: "House Finishing", location: "Lekki Phase 1, Lagos", imageUrl: "https://images.pexels.com/photos/31572938/pexels-photo-31572938.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600" },
    { title: "Commercial Office Complex", category: "House Finishing", location: "Victoria Island, Lagos", imageUrl: "https://images.pexels.com/photos/7031604/pexels-photo-7031604.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600" },
    { title: "Residential Duplex – Complete Finishing", category: "House Finishing", location: "Ajah, Lagos", imageUrl: "https://images.pexels.com/photos/32383134/pexels-photo-32383134.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600" },
  ],
  ctaTitle: "Ready for Flawless Finishing?",
  ctaText: "Get a detailed quotation for your house finishing project from Nigeria's most trusted finishing specialists.",
};

export default function HouseFinishingPage() {
  return (
    <>
      <Header />
      <ServicePageTemplate {...data} />
      <Footer />
      <WhatsAppButton />
    </>
  );
}
