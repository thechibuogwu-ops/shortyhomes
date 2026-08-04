import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Interior Decoration Services | Shoty Homes",
  description:
    "Transform your home or office with Shoty Homes' premium interior decoration services. Expert designers creating beautiful, functional spaces that reflect your style.",
  keywords: ["interior decoration", "interior design Nigeria", "home decoration Lagos", "interior decorator", "luxury interior design"],
};

const data = {
  heroImage: "https://images.pexels.com/photos/8082312/pexels-photo-8082312.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1400",
  heroTag: "Interior Decoration",
  heroTitle: "Interiors That Inspire. Spaces That Speak.",
  heroSubtitle: "We design and decorate living and working spaces that beautifully balance aesthetics, functionality and your unique personality — delivering environments that truly feel like home.",
  overviewTitle: "Expert Interior Decoration That Transforms Every Room",
  overviewText: [
    "Great interior decoration is more than choosing furniture and colours — it is about creating an atmosphere, telling a story and crafting an environment that enhances the lives of the people within it. At Shoty Homes, our interior decoration team combines artistic vision with practical expertise to deliver spaces that are both visually stunning and functionally exceptional.",
    "We work with homeowners, property developers, corporate clients and hospitality businesses to create bespoke interiors that align perfectly with their vision, lifestyle and budget. From modern minimalist designs to rich, warm traditional styles — we bring your vision to life with precision and passion.",
    "Every project begins with a deep dive into your needs, preferences and how you use your space. This understanding forms the foundation of a detailed design plan that guides every decision, from space planning and material selection to colour palettes and furniture curation.",
  ],
  overviewImage: "https://images.pexels.com/photos/7174113/pexels-photo-7174113.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800",
  benefits: [
    { title: "Increased Property Value", description: "Professional interior decoration significantly increases the market value and desirability of any property." },
    { title: "Improved Quality of Life", description: "A beautifully decorated space enhances your mood, productivity and overall wellbeing every single day." },
    { title: "Tailored to Your Style", description: "Every design is uniquely crafted around your personality, preferences and how you actually live in your space." },
    { title: "Functional Beauty", description: "We balance aesthetics with practicality, ensuring your space is as functional as it is beautiful." },
    { title: "Expert Material Selection", description: "Access to premium, durable materials at competitive prices through our trusted supplier network." },
    { title: "Time and Cost Savings", description: "Our expertise prevents costly mistakes and ensures your project is completed efficiently and within budget." },
  ],
  serviceDetails: [
    { title: "Space Planning & Layout Design", description: "Strategic arrangement of furniture and elements to maximise space, flow and functionality in every room." },
    { title: "Colour Consultation & Scheme Design", description: "Expert colour palettes crafted to create the perfect mood, atmosphere and visual harmony in your space." },
    { title: "Furniture Selection & Procurement", description: "Curated selection of premium furniture pieces that complement your design style and meet your quality expectations." },
    { title: "Lighting Design & Installation", description: "Layered lighting solutions — ambient, task and accent — that enhance every feature of your interior." },
    { title: "Custom Joinery & Built-Ins", description: "Bespoke storage solutions, wardrobes, shelving and cabinetry designed and built to your exact requirements." },
    { title: "Window Treatments & Soft Furnishings", description: "Curtains, blinds, cushions and rugs expertly chosen and installed to complete the look of every room." },
    { title: "Art Curation & Accessorising", description: "Carefully selected artworks, plants and decorative accessories that add personality and depth to your space." },
    { title: "3D Visualisation & Design Presentation", description: "Photorealistic 3D renderings of your completed design so you can see exactly how your space will look before work begins." },
  ],
  whyUs: [
    "Award-winning design team with 12+ years of proven interior decoration experience across Nigeria",
    "Deep understanding of Nigerian architecture, lifestyle and cultural preferences",
    "Access to an exclusive network of premium furniture suppliers and craftsmen",
    "Detailed project management from design concept through to final styling",
    "Transparent pricing with full itemised quotations — no hidden costs",
    "Post-project follow-up and warranty on all installed elements",
    "Portfolio of 150+ successful interior decoration projects",
  ],
  process: [
    { step: "01", title: "Consultation & Discovery", description: "We meet to understand your vision, lifestyle, preferences and budget for the project." },
    { step: "02", title: "Design Concept", description: "Our designers create a detailed design concept with mood boards, material samples and 3D visualisations." },
    { step: "03", title: "Procurement & Execution", description: "We source all materials and furnishings and execute the design with precision craftsmanship." },
    { step: "04", title: "Styling & Handover", description: "Final styling, accessorising and a thorough walkthrough to ensure your complete satisfaction." },
  ],
  testimonials: [
    { name: "Funke Adeleke", role: "Homeowner, Victoria Island", content: "The team completely transformed my home. The attention to detail was extraordinary — every room felt curated and intentional. I receive compliments from every guest.", rating: 5 },
    { name: "Chief Bola Adekunle", role: "Property Developer", content: "Shoty Homes decorated all 12 units in my estate and the results were phenomenal. The properties sold at a premium because of the quality of the interiors.", rating: 5 },
    { name: "Temi Williams", role: "Corporate Client", content: "Our office space was completely reinvented. The new design improved employee morale and has made a powerful impression on every client who visits.", rating: 5 },
  ],
  faqs: [
    { q: "How long does an interior decoration project take?", a: "Timelines vary based on the scope of work. A single room typically takes 2–4 weeks, while a full home decoration project can take 6–12 weeks. We provide a detailed timeline at the start of every project." },
    { q: "Do you work with an existing budget?", a: "Absolutely. We are experienced at delivering exceptional results across a range of budgets. We provide detailed cost breakdowns and help you prioritise where to invest for maximum impact." },
    { q: "Can I be involved in the design process?", a: "We encourage your involvement. You will be consulted at every key decision point, and we use mood boards and 3D renderings to ensure you love the design before we begin." },
    { q: "Do you handle furniture procurement?", a: "Yes, we manage the entire procurement process — sourcing, purchasing, delivery and installation of all furniture and fixtures as part of our full-service offering." },
  ],
  relatedProjects: [
    { title: "Contemporary Villa Interior", category: "Interior Decoration", location: "Lekki, Lagos", imageUrl: "https://images.pexels.com/photos/8082227/pexels-photo-8082227.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600" },
    { title: "Luxury Penthouse Suite", category: "Interior Decoration", location: "Victoria Island, Lagos", imageUrl: "https://images.pexels.com/photos/7546314/pexels-photo-7546314.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600" },
    { title: "Modern Family Home", category: "Interior Decoration", location: "Ikoyi, Lagos", imageUrl: "https://images.pexels.com/photos/8092437/pexels-photo-8092437.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600" },
  ],
  ctaTitle: "Ready to Transform Your Interior?",
  ctaText: "Let our expert designers turn your space into something truly extraordinary. Get a free consultation and no-obligation design quote today.",
};

export default function InteriorDecorationPage() {
  return (
    <>
      <Header />
      <ServicePageTemplate {...data} />
      <Footer />
      <WhatsAppButton />
    </>
  );
}
