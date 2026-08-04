import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | Shoty Homes",
  description: "Read Shoty Homes' privacy policy to understand how we collect, use and protect your personal information.",
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-heading text-4xl font-bold text-[#0f2540] mb-4">Privacy Policy</h1>
          <p className="text-neutral-500 text-sm mb-8">Last updated: January 2025</p>

          <div className="prose prose-neutral max-w-none space-y-6">
            <p className="text-neutral-600 leading-relaxed">
              Shoty Homes (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) is committed to protecting the privacy and security of your personal information. This Privacy Policy explains how we collect, use, store and protect your data when you use our website or engage our services.
            </p>

            <h2 className="font-heading text-2xl font-bold text-[#1a3c5e] mt-8">Information We Collect</h2>
            <p className="text-neutral-600 leading-relaxed">
              We collect information you provide directly to us, including your name, email address, phone number and project details when you contact us or request a quote. We may also collect technical information such as your browser type, IP address and pages visited through standard web analytics.
            </p>

            <h2 className="font-heading text-2xl font-bold text-[#1a3c5e] mt-8">How We Use Your Information</h2>
            <p className="text-neutral-600 leading-relaxed">
              We use your information solely to: respond to your enquiries, prepare project quotations, communicate about your project, improve our services and occasionally send relevant construction and design insights if you have subscribed to our newsletter.
            </p>

            <h2 className="font-heading text-2xl font-bold text-[#1a3c5e] mt-8">Data Protection</h2>
            <p className="text-neutral-600 leading-relaxed">
              We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure or destruction. We never sell your data to third parties.
            </p>

            <h2 className="font-heading text-2xl font-bold text-[#1a3c5e] mt-8">Contact Us</h2>
            <p className="text-neutral-600 leading-relaxed">
              If you have any questions about this Privacy Policy or how we handle your data, please contact us at info@shotyhomes.com.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
