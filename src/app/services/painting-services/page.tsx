import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Painting Services | Shoty Homes",
  description:
    "Professional interior and exterior painting services in Lagos. Shoty Homes delivers flawless, durable paint finishes for homes, offices and commercial properties.",
  keywords: ["painting services Nigeria", "house painting Lagos", "professional painters", "interior painting", "exterior painting services"],
};

const data = {
  heroImage: "https://images.pexels.com/photos/36153946/pexels-photo-36153946.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1400",
  heroTag: "Painting Services",
  heroTitle: "Colour That Transforms. Quality That Lasts.",
  heroSubtitle: "Professional interior and exterior painting services delivered with precision, care and the finest materials — giving every surface a beautiful, durable finish.",
  overviewTitle: "Professional Painting Services That Redefine Your Space",
  overviewText: [
    "The right paint job does more than colour a wall — it protects surfaces, defines atmosphere, creates mood and makes a powerful statement about the quality and character of your property. At Shoty Homes, our professional painting team treats every project with the same level of care and precision, whether it is a single bedroom or a multi-storey commercial building.",
    "We specialise in both interior and exterior painting, using premium paint brands and proven application techniques that deliver smooth, even, long-lasting finishes every time. Our painters are trained professionals who understand surface preparation, paint chemistry, application methods and quality control.",
    "Every painting project begins with thorough surface preparation — filling, sanding, priming and protecting adjacent surfaces. This meticulous approach is what separates a professional paint job from an ordinary one, and it is the foundation of the superior results our clients consistently experience.",
  ],
  overviewImage: "https://images.pexels.com/photos/5799051/pexels-photo-5799051.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800",
  benefits: [
    { title: "Instant Property Transformation", description: "A fresh, professional paint job is one of the most cost-effective ways to dramatically improve the appearance and feel of any property." },
    { title: "Long-Lasting Protection", description: "Quality exterior painting protects your building from the harsh effects of UV rays, moisture, dust and tropical weather conditions." },
    { title: "Premium Finish Quality", description: "Our professional application techniques deliver consistently smooth, even finishes with no brush marks, runs or inconsistencies." },
    { title: "Expert Colour Consultation", description: "Our colour consultants help you choose the perfect palette for your space, combining aesthetics with your brand or personal style." },
    { title: "Minimal Disruption", description: "We work efficiently and cleanly, protecting your furniture, floors and fixtures throughout the painting process." },
    { title: "Durable, Low-Maintenance Finishes", description: "We recommend and apply the right paint products for every application, ensuring finishes that are easy to clean and maintain." },
  ],
  serviceDetails: [
    { title: "Interior Wall & Ceiling Painting", description: "Professional interior painting of all wall and ceiling surfaces using premium emulsion paints with flawless finish quality." },
    { title: "Exterior Painting & Weather Coating", description: "Durable exterior painting using weatherproof coatings that protect and beautify your building's facade for years." },
    { title: "Surface Preparation & Repair", description: "Comprehensive preparation including filling cracks, sanding, priming and treating all surfaces before painting begins." },
    { title: "Decorative Finishes & Textures", description: "Specialty finishes including textured coatings, skim plaster, venetian plaster and other decorative paint effects." },
    { title: "Feature Wall & Accent Painting", description: "Bold, impactful feature wall designs using specialist techniques and carefully curated colour combinations." },
    { title: "Wood Staining & Varnishing", description: "Expert staining, lacquering and varnishing of timber surfaces including doors, windows, skirting and furniture." },
    { title: "Metal & Structural Painting", description: "Anti-rust priming and finish painting of all metal elements including gates, grills, railings and structural steelwork." },
    { title: "Commercial & Industrial Painting", description: "Large-scale painting for offices, factories, warehouses and industrial buildings using specialist commercial-grade coatings." },
  ],
  whyUs: [
    "Trained and certified professional painters with 10+ years of field experience",
    "We use only premium paint brands — Dulux, Crown, Berger and equivalent quality products",
    "Meticulous surface preparation that is the foundation of a lasting, quality finish",
    "Colour consultation service to help you make confident, beautiful choices",
    "Clean, professional working practices — we protect and respect your property",
    "Competitive pricing with no compromise on quality or materials",
    "Satisfaction guarantee — we do not consider the job done until you are 100% happy",
  ],
  process: [
    { step: "01", title: "Colour Consultation", description: "We discuss your colour preferences, review samples and help you finalise the perfect palette for your space." },
    { step: "02", title: "Surface Preparation", description: "Thorough preparation including cleaning, filling, sanding and priming all surfaces to ensure a perfect foundation." },
    { step: "03", title: "Painting Execution", description: "Professional application of agreed paint products using the right tools and techniques for every surface type." },
    { step: "04", title: "Quality Inspection", description: "Thorough inspection of all painted surfaces, touch-ups where required and clean-up before handover." },
  ],
  testimonials: [
    { name: "Bose Olatunji", role: "Homeowner, Ikeja", content: "My home looks brand new. The team was incredibly professional — the surface preparation they did before painting made all the difference. The finish is absolutely smooth and perfect.", rating: 5 },
    { name: "Mr Kayode Fashola", role: "Commercial Building Owner", content: "Shoty Homes painted our entire 5-floor office building. The work was completed on schedule with zero disruption to business. The quality is exceptional.", rating: 5 },
    { name: "Nkechi Eze", role: "Interior Design Client", content: "The decorative feature walls they created in my living room are breathtaking. Real artistic skill and incredibly clean execution. I have never seen such a perfect finish.", rating: 5 },
  ],
  faqs: [
    { q: "What paint brands do you use?", a: "We use premium brands including Dulux, Crown, Berger and equivalent quality products. We can also work with client-specified brands. We never compromise on paint quality." },
    { q: "How long does exterior paint last?", a: "With proper surface preparation and high-quality exterior paint, a professional paint job typically lasts 5–8 years in Nigerian climate conditions. We recommend weather-resistant formulations for all exterior projects." },
    { q: "Do I need to move my furniture before painting?", a: "We handle all furniture protection and movement as part of our service. Our team covers and protects everything in the work area before starting." },
    { q: "Can you match an existing paint colour?", a: "Yes. We can colour-match any existing paint using our colour matching service. This is particularly useful for repair works or expanding a previously painted area." },
  ],
  relatedProjects: [
    { title: "Luxury Villa – Complete Interior", category: "Painting Services", location: "Banana Island, Lagos", imageUrl: "https://images.pexels.com/photos/5799051/pexels-photo-5799051.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600" },
    { title: "Office Complex – Exterior Recoat", category: "Painting Services", location: "Victoria Island, Lagos", imageUrl: "https://images.pexels.com/photos/5798972/pexels-photo-5798972.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600" },
    { title: "Residential Estate – Full Painting", category: "Painting Services", location: "Sangotedo, Lagos", imageUrl: "https://images.pexels.com/photos/36153946/pexels-photo-36153946.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600" },
  ],
  ctaTitle: "Ready for a Fresh, Beautiful Finish?",
  ctaText: "Get a free painting consultation and competitive quote for your project from Lagos's most trusted professional painters.",
};

export default function PaintingServicesPage() {
  return (
    <>
      <Header />
      <ServicePageTemplate {...data} />
      <Footer />
      <WhatsAppButton />
    </>
  );
}
