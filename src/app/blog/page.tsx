import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { ArrowRight, Clock, Tag } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog | Shoty Homes",
  description:
    "Expert insights, tips and advice on interior decoration, house finishing, painting and structural engineering from the Shoty Homes team.",
};

const posts = [
  {
    title: "10 Interior Design Trends Dominating Nigerian Homes in 2025",
    slug: "interior-design-trends-2025",
    excerpt: "From earthy tones and organic materials to smart home integration, discover the interior design trends that are reshaping Nigerian luxury homes this year.",
    category: "Interior Decoration",
    readTime: 7,
    date: "January 15, 2025",
    image: "https://images.pexels.com/photos/8082312/pexels-photo-8082312.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=700",
    featured: true,
  },
  {
    title: "House Finishing Mistakes That Cost Property Developers Millions",
    slug: "house-finishing-mistakes",
    excerpt: "The finishing stage is where most construction projects fail. Learn the common mistakes that destroy property value and how to avoid them.",
    category: "House Finishing",
    readTime: 9,
    date: "January 8, 2025",
    image: "https://images.pexels.com/photos/32383134/pexels-photo-32383134.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=700",
    featured: true,
  },
  {
    title: "How to Choose the Right Paint for Nigerian Climate and Weather",
    slug: "choosing-paint-for-nigerian-climate",
    excerpt: "Humidity, heat and heavy rainfall create specific challenges for exterior paint in Nigeria. This guide helps you choose the right products for lasting results.",
    category: "Painting Services",
    readTime: 6,
    date: "December 28, 2024",
    image: "https://images.pexels.com/photos/5799051/pexels-photo-5799051.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=700",
    featured: false,
  },
  {
    title: "Why Every Nigerian Building Needs a Structural Engineer",
    slug: "why-you-need-structural-engineer",
    excerpt: "Building collapses are too common in Nigeria. Discover why engaging a certified structural engineer is not optional — it is essential.",
    category: "Structural Engineering",
    readTime: 8,
    date: "December 15, 2024",
    image: "https://images.pexels.com/photos/31197870/pexels-photo-31197870.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=700",
    featured: false,
  },
  {
    title: "How to Plan a Home Renovation: A Complete Guide",
    slug: "home-renovation-planning-guide",
    excerpt: "Planning a renovation without the right framework leads to cost overruns and disappointment. This comprehensive guide shows you exactly how to do it right.",
    category: "House Finishing",
    readTime: 12,
    date: "December 5, 2024",
    image: "https://images.pexels.com/photos/7031604/pexels-photo-7031604.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=700",
    featured: false,
  },
  {
    title: "The Hidden Cost of Cheap Contractors: What Homeowners Need to Know",
    slug: "hidden-cost-cheap-contractors",
    excerpt: "Choosing the cheapest contractor often ends up being the most expensive decision. Here is what to look for when hiring construction professionals.",
    category: "General",
    readTime: 7,
    date: "November 22, 2024",
    image: "https://images.pexels.com/photos/7546314/pexels-photo-7546314.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=700",
    featured: false,
  },
];

const categories = ["All", "Interior Decoration", "House Finishing", "Painting Services", "Structural Engineering", "General"];

export default function BlogPage() {
  const featured = posts.filter((p) => p.featured);
  const regular = posts.filter((p) => !p.featured);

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
              Knowledge Hub
            </span>
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-white mb-6">
              The Shoty Homes Blog
            </h1>
            <p className="text-neutral-300 text-xl leading-relaxed max-w-3xl mx-auto">
              Expert insights, practical tips and industry advice from Nigeria&apos;s leading
              construction and engineering specialists.
            </p>
          </div>
        </section>

        {/* Category filters */}
        <div className="bg-white border-b border-neutral-100 py-4 px-6 overflow-x-auto">
          <div className="max-w-7xl mx-auto flex gap-3 min-w-max md:min-w-0 md:flex-wrap">
            {categories.map((cat, i) => (
              <button
                key={cat}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                  i === 0
                    ? "bg-[#1a3c5e] text-white"
                    : "text-neutral-600 hover:text-[#1a3c5e] border border-neutral-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Posts */}
        <section className="py-16 px-6 bg-[#fafaf9]">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-heading text-2xl font-bold text-[#0f2540] mb-8">
              Featured Articles
            </h2>
            <div className="grid lg:grid-cols-2 gap-8 mb-16">
              {featured.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-neutral-100 card-hover"
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-[#c8913a] text-white text-xs font-bold px-3 py-1 rounded-full">
                      Featured
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-xs text-neutral-500 mb-3">
                      <span className="flex items-center gap-1">
                        <Tag size={12} />
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {post.readTime} min read
                      </span>
                      <span>{post.date}</span>
                    </div>
                    <h3 className="font-heading text-xl font-bold text-[#1a3c5e] mb-2 group-hover:text-[#c8913a] transition-colors leading-tight">
                      {post.title}
                    </h3>
                    <p className="text-neutral-600 text-sm leading-relaxed mb-4">{post.excerpt}</p>
                    <div className="flex items-center gap-2 text-[#c8913a] font-semibold text-sm">
                      Read Article <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <h2 className="font-heading text-2xl font-bold text-[#0f2540] mb-8">
              Recent Articles
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regular.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-neutral-100 card-hover"
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-3 text-xs text-neutral-500 mb-3">
                      <span className="flex items-center gap-1">
                        <Tag size={11} />
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={11} />
                        {post.readTime} min
                      </span>
                    </div>
                    <h3 className="font-heading text-base font-bold text-[#1a3c5e] mb-2 group-hover:text-[#c8913a] transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-neutral-600 text-xs leading-relaxed line-clamp-3">{post.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-20 px-6 bg-[#1a3c5e]">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-heading text-3xl font-bold text-white mb-4">
              Stay Informed. Stay Ahead.
            </h2>
            <p className="text-neutral-300 mb-8">
              Subscribe to the Shoty Homes newsletter and receive expert construction and design
              insights directly to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3.5 rounded-xl border border-white/20 bg-white/10 text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#c8913a] text-sm"
              />
              <button className="bg-[#c8913a] text-white px-6 py-3.5 rounded-xl font-bold hover:bg-[#a8742a] transition-colors whitespace-nowrap text-sm">
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
