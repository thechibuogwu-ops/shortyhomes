import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { ArrowRight, Clock, Tag, ArrowLeft } from "lucide-react";

const posts: Record<string, {
  title: string;
  category: string;
  readTime: number;
  date: string;
  image: string;
  content: string;
  author: string;
}> = {
  "interior-design-trends-2025": {
    title: "10 Interior Design Trends Dominating Nigerian Homes in 2025",
    category: "Interior Decoration",
    readTime: 7,
    date: "January 15, 2025",
    author: "Shoty Homes Design Team",
    image: "https://images.pexels.com/photos/8082312/pexels-photo-8082312.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1200",
    content: `
      <p>The Nigerian luxury home market has undergone a remarkable transformation in recent years. Homeowners and property developers are increasingly embracing international design standards while fusing them with rich African aesthetics — creating interiors that are uniquely Nigerian yet globally sophisticated.</p>

      <h2>1. Earthy, Natural Tones</h2>
      <p>The era of stark white walls is giving way to warm, grounding palettes inspired by nature. Terracotta, ochre, warm greige and deep olive are dominating Nigerian luxury interiors in 2025, creating spaces that feel connected, calming and timeless.</p>

      <h2>2. Organic Materials and Textures</h2>
      <p>Rattan, linen, jute, natural stone and untreated wood are appearing in every room of the modern Nigerian home. These materials connect the interior to nature and create a tactile richness that adds depth and authenticity to any space.</p>

      <h2>3. Maximalist African Art Collections</h2>
      <p>Nigerian homes are proudly celebrating African art like never before. Bold sculptures, large-format paintings by contemporary Nigerian artists, and curated collections of traditional artefacts are becoming centrepieces of modern interiors.</p>

      <h2>4. Statement Ceilings</h2>
      <p>The fifth wall is finally getting the attention it deserves. Intricate POP designs, coffered ceilings, warm wood panelling and dramatic lighting installations are transforming ceilings into architectural features in their own right.</p>

      <h2>5. Multifunctional Living Spaces</h2>
      <p>Nigerian homes are becoming more intelligent in their use of space. Open-plan living areas that can be reconfigured for different uses, home office integrations and flexible entertainment spaces reflect the evolving way Nigerians live and work.</p>

      <h2>6. Smart Home Integration</h2>
      <p>Automated lighting, smart security systems, motorised curtains and integrated entertainment systems are becoming standard in new Nigerian luxury builds, with clients expecting seamless technology integration in their interior designs.</p>

      <h2>7. Statement Kitchens</h2>
      <p>The Nigerian kitchen has moved firmly into the living area spotlight. Dramatic islands, custom cabinetry, professional-grade appliances and hotel-quality finishes are elevating kitchens from functional spaces to social centrepieces.</p>

      <h2>8. Spa-Inspired Bathrooms</h2>
      <p>Master bathrooms are increasingly designed as personal wellness retreats, with rain showers, freestanding baths, steam rooms, premium natural stone tiles and bespoke vanity designs that rival five-star hotels.</p>

      <h2>9. Indoor-Outdoor Living</h2>
      <p>Taking advantage of Nigeria's climate, architects and interior designers are blurring the boundary between inside and outside with large sliding glass doors, covered outdoor living rooms and landscape-integrated interior designs.</p>

      <h2>10. Personalised, Bespoke Details</h2>
      <p>The trend away from showroom-ready, off-the-shelf interiors continues. Clients are increasingly investing in custom-made furniture, hand-painted tiles, bespoke joinery and one-of-a-kind pieces that make their home truly unique.</p>

      <h2>Conclusion</h2>
      <p>The Nigerian interior design landscape in 2025 is defined by sophistication, intentionality and a growing confidence in celebrating African identity alongside global design standards. At Shoty Homes, our design team stays at the forefront of these trends to deliver interiors that are both current and timeless.</p>
    `,
  },
  "house-finishing-mistakes": {
    title: "House Finishing Mistakes That Cost Property Developers Millions",
    category: "House Finishing",
    readTime: 9,
    date: "January 8, 2025",
    author: "Shoty Homes Construction Team",
    image: "https://images.pexels.com/photos/32383134/pexels-photo-32383134.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1200",
    content: `
      <p>House finishing is the stage of construction that potential buyers and tenants see first and remember longest. Yet it is also the stage where most Nigerian construction projects fail — not through lack of resources, but through poor decisions, cutting corners and engaging underqualified contractors.</p>

      <h2>Mistake 1: Skipping Proper Screeding</h2>
      <p>Poor floor screeding is perhaps the most common and costly mistake in Nigerian construction. Uneven floors cause tiles to crack, create hollow spots and result in constant, expensive remediation work. Proper screeding requires the right mix, adequate curing time and professional installation.</p>

      <h2>Mistake 2: Using Substandard Materials</h2>
      <p>The temptation to save on material costs at the finishing stage is understandable but devastating. Low-grade tiles crack within months. Poor-quality paint peels within a year. Inferior sanitary ware fails constantly. The cost of remedying these failures far exceeds the initial saving.</p>

      <h2>Mistake 3: Poor Surface Preparation for Painting</h2>
      <p>Many developers rush the painting phase, skipping essential steps like crack filling, surface priming and allowing adequate drying time between coats. The result is paint that peels, bubbles and looks terrible within 12 months — destroying the property's perceived value.</p>

      <h2>Mistake 4: Incorrect Tile Layout and Planning</h2>
      <p>Tiling requires careful planning before a single tile is laid. Poorly planned tiling results in awkward cuts at room edges, misaligned patterns and an overall appearance that looks amateurish. A professional tiler plans the layout meticulously before starting.</p>

      <h2>Mistake 5: Inadequate Waterproofing</h2>
      <p>Bathroom, kitchen and wet area waterproofing is critical and non-negotiable. Cutting corners here leads to water damage, structural deterioration and extremely costly remediation — sometimes requiring complete bathroom strip-outs.</p>

      <h2>How to Avoid These Mistakes</h2>
      <p>The answer is straightforward: engage a reputable, experienced finishing contractor from the outset. Verify their track record, inspect their previous work and ensure they use premium materials. The cost difference between a quality contractor and a cheap one is minimal compared to the cost of fixing poor work.</p>
    `,
  },
};

export function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = posts[slug];
  if (!post) return { title: "Blog Post | Shoty Homes" };
  return {
    title: `${post.title} | Shoty Homes Blog`,
    description: post.title,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts[slug];

  if (!post) {
    return (
      <>
        <Header />
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-heading text-4xl font-bold text-[#0f2540] mb-4">Post Not Found</h1>
            <Link href="/blog" className="text-[#c8913a] font-semibold hover:underline flex items-center gap-2 justify-center">
              <ArrowLeft size={16} /> Back to Blog
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="relative h-[60vh] min-h-[400px] overflow-hidden">
          <Image src={post.image} alt={post.title} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f2540]/90 to-[#0f2540]/40" />
          <div className="absolute bottom-0 left-0 right-0 p-8 max-w-4xl mx-auto">
            <div className="flex items-center gap-4 text-sm text-white/70 mb-4">
              <Link href="/blog" className="flex items-center gap-1 hover:text-white transition-colors">
                <ArrowLeft size={14} /> Blog
              </Link>
              <span>/</span>
              <span className="flex items-center gap-1"><Tag size={13} />{post.category}</span>
              <span className="flex items-center gap-1"><Clock size={13} />{post.readTime} min read</span>
              <span>{post.date}</span>
            </div>
            <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
              {post.title}
            </h1>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 px-6 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-10 pb-8 border-b border-neutral-100">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1a3c5e] to-[#c8913a] flex items-center justify-center text-white font-bold text-sm">
                S
              </div>
              <div>
                <p className="font-semibold text-[#1a3c5e] text-sm">{post.author}</p>
                <p className="text-neutral-500 text-xs">{post.date}</p>
              </div>
            </div>

            <div
              className="prose prose-lg max-w-none prose-headings:font-heading prose-headings:text-[#0f2540] prose-p:text-neutral-600 prose-p:leading-relaxed prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-8 prose-h2:mb-3"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <div className="mt-12 pt-8 border-t border-neutral-100">
              <div className="bg-[#fafaf9] rounded-2xl p-6 border border-neutral-100">
                <h3 className="font-heading text-xl font-bold text-[#1a3c5e] mb-2">
                  Ready to Start Your Project?
                </h3>
                <p className="text-neutral-600 text-sm mb-4">
                  Get a free consultation from the Shoty Homes team and discover how we can
                  transform your space.
                </p>
                <div className="flex gap-3">
                  <Link href="/contact" className="bg-[#1a3c5e] text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-[#0f2540] transition-colors flex items-center gap-2">
                    Get Free Quote <ArrowRight size={15} />
                  </Link>
                  <a href="https://wa.me/2348069922181" target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-green-500 transition-colors">
                    WhatsApp Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Back to Blog */}
        <section className="py-12 px-6 bg-[#fafaf9] border-t border-neutral-100">
          <div className="max-w-4xl mx-auto text-center">
            <Link href="/blog" className="inline-flex items-center gap-2 text-[#1a3c5e] font-semibold hover:text-[#c8913a] transition-colors">
              <ArrowLeft size={18} /> Back to All Articles
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
