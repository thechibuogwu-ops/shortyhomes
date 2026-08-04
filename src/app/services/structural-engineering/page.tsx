import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Structural Engineering Services | Shoty Homes",
  description:
    "Professional structural engineering services in Nigeria. Shoty Homes provides expert structural design, analysis, supervision and certification for all building types.",
  keywords: ["structural engineering Nigeria", "structural engineer Lagos", "building design", "structural analysis", "civil engineering Lagos"],
};

const data = {
  heroImage: "https://images.pexels.com/photos/31197870/pexels-photo-31197870.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1400",
  heroTag: "Structural Engineering",
  heroTitle: "Engineering Safety, Strength & Durability.",
  heroSubtitle: "Professional structural engineering services that ensure your building stands strong, meets all regulatory requirements and is built to withstand the test of time.",
  overviewTitle: "Expert Structural Engineering for Every Build",
  overviewText: [
    "Structural integrity is the foundation of every great building. Without expert structural engineering, even the most beautiful design can be compromised by hidden weaknesses that pose serious safety risks and costly long-term consequences. At Shoty Homes, our certified structural engineers provide comprehensive engineering services that guarantee your building is safe, strong and built to last.",
    "Our structural engineering team has extensive experience across residential, commercial and industrial building types. We apply rigorous engineering principles, modern analysis tools and a deep understanding of local soil conditions, climate and building codes to design and supervise structures that meet the highest standards of safety and performance.",
    "Whether you need structural design for a new build, an assessment of an existing structure, or expert engineering oversight during construction — Shoty Homes provides the technical expertise and professional certification your project requires.",
  ],
  overviewImage: "https://images.pexels.com/photos/38427437/pexels-photo-38427437.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800",
  benefits: [
    { title: "Guaranteed Structural Safety", description: "Our certified engineers ensure your building is designed and built to withstand all load combinations safely and reliably." },
    { title: "Regulatory Compliance", description: "All our designs comply with Nigerian Building Code and relevant international standards — ensuring smooth approval processes." },
    { title: "Cost Optimisation", description: "Expert structural design eliminates over-specification and waste, delivering the most efficient structure for your budget." },
    { title: "Risk Mitigation", description: "Early identification and resolution of structural risks prevents costly problems, delays and potential disasters down the line." },
    { title: "Professional Certification", description: "All our structural designs and inspections come with full professional certification from licensed structural engineers." },
    { title: "Long-Term Durability", description: "Properly engineered structures require less maintenance, have longer service lives and maintain their value over time." },
  ],
  serviceDetails: [
    { title: "Structural Design & Calculations", description: "Comprehensive structural design including foundation design, beam and column sizing, slab design and full structural calculations." },
    { title: "Foundation Engineering & Design", description: "Expert foundation analysis and design including strip, raft, pile and specialist foundations based on soil investigation data." },
    { title: "Structural Analysis & Modelling", description: "Advanced computer-aided structural analysis and modelling to verify structural performance under all load conditions." },
    { title: "Structural Assessment & Inspection", description: "Detailed assessment of existing structures including condition surveys, load capacity analysis and fitness-for-purpose reports." },
    { title: "Construction Supervision & Oversight", description: "On-site engineering supervision to ensure construction is carried out in strict accordance with the approved structural design." },
    { title: "Structural Reinforcement & Remediation", description: "Engineering solutions for strengthening, repairing or upgrading existing structures that are deficient or damaged." },
    { title: "Retaining Wall & Basement Design", description: "Specialist design of retaining walls, basement structures and underground elements for both residential and commercial projects." },
    { title: "Project Certification & Sign-Off", description: "Professional engineer certification for building plans, construction sign-off and statutory submissions to regulatory bodies." },
  ],
  whyUs: [
    "COREN-registered structural engineers with 15+ years of design and site experience",
    "Advanced structural analysis software including STAAD.Pro, SAP2000 and ETABS",
    "Deep knowledge of Lagos and Nigerian soil conditions, climate and building regulations",
    "Collaborative approach — working closely with architects, contractors and clients",
    "Rigorous quality assurance process for all structural calculations and drawings",
    "Proven track record across residential, commercial and industrial building types",
    "Fast turnaround on structural designs without compromising on quality or safety",
  ],
  process: [
    { step: "01", title: "Brief & Scope", description: "We review your architectural drawings, project brief and site conditions to define the full scope of engineering services required." },
    { step: "02", title: "Structural Design", description: "Our engineers produce comprehensive structural design, calculations and detailed drawings for all structural elements." },
    { step: "03", title: "Review & Approval", description: "Structural drawings and calculations are reviewed, approved and submitted for regulatory approval where required." },
    { step: "04", title: "Site Supervision", description: "Regular site visits and supervision to ensure the structure is built exactly to the approved engineering design." },
  ],
  testimonials: [
    { name: "Arch. Tunde Bakare", role: "Architect, Lagos", content: "Shoty Homes provides consistently excellent structural engineering support. Their designs are thorough, creative and always delivered on time. My go-to structural engineering partner.", rating: 5 },
    { name: "Mr Obi Onyekwere", role: "Real Estate Developer", content: "The structural team at Shoty Homes designed the foundations for my 8-storey residential tower. Their expertise and thoroughness gave me complete confidence throughout the project.", rating: 5 },
    { name: "Engr. Musa Abdullahi", role: "Project Contractor", content: "As a contractor, working with Shoty Homes' structural engineers is a pleasure. Their drawings are detailed, practical and the site support is excellent.", rating: 5 },
  ],
  faqs: [
    { q: "Do I need a structural engineer for my residential project?", a: "Yes — all buildings, regardless of size, require proper structural engineering to ensure safety. In Lagos, structural engineer certification is also required for building plan approval. We strongly recommend engaging a structural engineer from the earliest design stage." },
    { q: "Can you assess and certify an existing building?", a: "Absolutely. We conduct detailed structural assessments of existing buildings and provide written reports and professional certification. This is common for older buildings, buildings under change of use, or properties being purchased or sold." },
    { q: "How long does structural design take?", a: "A typical 3–5 storey residential building structural design is completed within 2–4 weeks. More complex commercial or industrial projects require 4–8 weeks. We provide accurate timelines at the outset of every project." },
    { q: "Are your engineers COREN registered?", a: "Yes. All our structural engineers are registered with the Council for the Regulation of Engineering in Nigeria (COREN) and fully qualified to sign and certify structural drawings for regulatory submission." },
  ],
  relatedProjects: [
    { title: "8-Storey Residential Tower", category: "Structural Engineering", location: "Lekki, Lagos", imageUrl: "https://images.pexels.com/photos/31197870/pexels-photo-31197870.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600" },
    { title: "Commercial Office Complex", category: "Structural Engineering", location: "Victoria Island, Lagos", imageUrl: "https://images.pexels.com/photos/38427437/pexels-photo-38427437.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600" },
    { title: "Industrial Warehouse", category: "Structural Engineering", location: "Apapa, Lagos", imageUrl: "https://images.pexels.com/photos/31375781/pexels-photo-31375781.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600" },
  ],
  ctaTitle: "Need Expert Structural Engineering?",
  ctaText: "Protect your investment with professional structural engineering from Lagos's most trusted certified engineers.",
};

export default function StructuralEngineeringPage() {
  return (
    <>
      <Header />
      <ServicePageTemplate {...data} />
      <Footer />
      <WhatsAppButton />
    </>
  );
}
