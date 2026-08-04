import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service | Shoty Homes",
  description: "Read Shoty Homes' terms of service for using our website and engaging our construction and engineering services.",
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-heading text-4xl font-bold text-[#0f2540] mb-4">Terms of Service</h1>
          <p className="text-neutral-500 text-sm mb-8">Last updated: January 2025</p>

          <div className="space-y-6">
            <p className="text-neutral-600 leading-relaxed">
              By accessing and using the Shoty Homes website and engaging our services, you agree to the following terms and conditions.
            </p>

            <h2 className="font-heading text-2xl font-bold text-[#1a3c5e] mt-8">Services</h2>
            <p className="text-neutral-600 leading-relaxed">
              Shoty Homes provides construction, interior decoration, house finishing, painting and structural engineering services. All services are subject to a formal written contract agreed between Shoty Homes and the client prior to commencement of any work.
            </p>

            <h2 className="font-heading text-2xl font-bold text-[#1a3c5e] mt-8">Payment Terms</h2>
            <p className="text-neutral-600 leading-relaxed">
              Payment schedules are agreed in writing as part of the project contract. Deposits are required before work commences. Late payments may result in project suspension and additional charges as outlined in the project contract.
            </p>

            <h2 className="font-heading text-2xl font-bold text-[#1a3c5e] mt-8">Intellectual Property</h2>
            <p className="text-neutral-600 leading-relaxed">
              All content on this website, including text, images, designs and logos, is the property of Shoty Homes and is protected by applicable intellectual property laws. Content may not be reproduced without written permission.
            </p>

            <h2 className="font-heading text-2xl font-bold text-[#1a3c5e] mt-8">Limitation of Liability</h2>
            <p className="text-neutral-600 leading-relaxed">
              Shoty Homes shall not be liable for any indirect, incidental or consequential damages arising from the use of our website or services beyond what is covered by applicable law and our project contracts.
            </p>

            <h2 className="font-heading text-2xl font-bold text-[#1a3c5e] mt-8">Contact</h2>
            <p className="text-neutral-600 leading-relaxed">
              For questions about these terms, contact us at info@shotyhomes.com.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
