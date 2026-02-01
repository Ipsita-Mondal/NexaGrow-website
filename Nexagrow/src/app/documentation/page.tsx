'use client';

import React from 'react';
import { Book, Leaf, Users, Shield, Award, Package, Heart, Sprout } from 'lucide-react';
import Navbar from '@/components/Navbar';

export default function DocumentationPage() {
  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(to bottom, var(--leaf-50), var(--leaf-100), var(--cream))' }}>
      <Navbar />
      
      <div className="max-w-6xl mx-auto px-4 pt-36 sm:pt-40 md:pt-44 pb-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <Book className="w-8 h-8" style={{ color: 'var(--leaf-600)' }} />
            <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(to right, var(--leaf-600), var(--leaf-500))', WebkitBackgroundClip: 'text' }}>
              Documentation
            </h1>
            <Book className="w-8 h-8" style={{ color: 'var(--leaf-600)' }} />
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Learn more about NexaGrow, our mission, products, and commitment to organic wellness.
          </p>
        </div>

        {/* About NexaGrow */}
        <section className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Sprout className="w-8 h-8" style={{ color: 'var(--leaf-600)' }} />
            <h2 className="text-3xl font-bold text-gray-800">About NexaGrow</h2>
          </div>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p className="text-lg">
              <strong style={{ color: 'var(--leaf-700)' }}>Nourishing You, Empowering Them</strong>
            </p>
            <p>
              At NexaGrow, we believe true wellness is a cycle that starts in the soil and ends in your
              home. We were founded on a simple yet powerful premise: that the food we eat should
              heal not just our bodies, but the communities that grow it.
            </p>
            <p className="text-lg font-semibold" style={{ color: 'var(--leaf-700)' }}>
              Our philosophy is simple: If it isn&apos;t chemical-free, it isn&apos;t food.
            </p>
          </div>
        </section>

        {/* Mission */}
        <section className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Heart className="w-8 h-8" style={{ color: 'var(--leaf-600)' }} />
            <h2 className="text-3xl font-bold text-gray-800">Our Mission</h2>
          </div>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              Our mission is to provide you with the freshest organic produce and high-potency natural
              supplements while ensuring fair wages, better opportunities, and ethical treatment for
              farmers and livestock alike.
            </p>
            <div className="rounded-lg p-6 mt-6" style={{ backgroundColor: 'var(--leaf-50)' }}>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Beyond Organic: A Community-First Approach</h3>
              <p className="mb-4">
                We believe that the highest quality food comes from happy farms. You cannot get healthy
                produce from an unhealthy ecosystem.
              </p>
              <ul className="space-y-2 list-disc list-inside">
                <li><strong>Better Lives:</strong> Higher pay and real opportunities for the farmers who feed us.</li>
                <li><strong>Ethical Farming:</strong> Livestock and land are treated with respect, creating a harmonious
                  cycle that results in better, safer crops for you.</li>
              </ul>
              <p className="mt-4 italic">
                When you buy from us, you aren&apos;t just choosing health for yourself; you are supporting a
                system that rewards honest, hard work.
              </p>
            </div>
          </div>
        </section>

        {/* Products */}
        <section className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Package className="w-8 h-8" style={{ color: 'var(--leaf-600)' }} />
            <h2 className="text-3xl font-bold text-gray-800">Our Products</h2>
          </div>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <h3 className="text-xl font-bold text-gray-800">Powered by Nature</h3>
            <p>
              In our pursuit of accessible nutrition, we specialize in transforming raw, organic bounty into
              convenient, nutrient-dense superfoods. We understand that modern life is fast-paced, but your
              health shouldn&apos;t compromise.
            </p>
            <p>
              We provide high-potency nutrition that fuels your modern lifestyle. We understand that
              &quot;processed&quot; has become a bad word—associated with salty, fatty, unhealthy snacks. We are
              changing that definition. We take fresh, pesticide-free produce and use advanced, minimal
              processing to lock in nutrients, creating superfoods that are as convenient as they are powerful.
            </p>
          </div>
        </section>

        {/* Moringa */}
        <section className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Leaf className="w-8 h-8" style={{ color: 'var(--leaf-600)' }} />
            <h2 className="text-3xl font-bold text-gray-800">Introducing the Miracle of Moringa</h2>
          </div>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              Moringa represents everything we stand for—resilience, potent nutrition, and sustainable
              growth. It is the first of many steps we are taking to bring the raw power of nature directly to
              your daily routine.
            </p>
            <p>
              Our journey begins with Moringa. It is the perfect example of our vision: a raw, natural leaf
              transformed into a nutritional powerhouse.
            </p>
            <p>
              By harvesting at the peak of freshness and processing carefully to retain every gram of
              protein, calcium, and iron, we turn a simple leaf into a daily supplement that rivals and
              surpasses conventional options.
            </p>
          </div>
        </section>

        {/* Certifications */}
        <section className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-8 h-8" style={{ color: 'var(--leaf-600)' }} />
            <h2 className="text-3xl font-bold text-gray-800">Certifications & Compliance</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-lg p-6" style={{ backgroundColor: 'var(--leaf-50)' }}>
              <Award className="w-10 h-10 mb-3" style={{ color: 'var(--leaf-600)' }} />
              <h3 className="text-xl font-bold text-gray-800 mb-2">FSSAI Certified</h3>
              <p className="text-gray-600">10852006000031</p>
              <p className="text-sm text-gray-500 mt-2">
                All our products meet the highest standards of food safety and quality.
              </p>
            </div>
            <div className="rounded-lg p-6" style={{ backgroundColor: 'var(--leaf-50)' }}>
              <Shield className="w-10 h-10 mb-3" style={{ color: 'var(--leaf-600)' }} />
              <h3 className="text-xl font-bold text-gray-800 mb-2">GST Registered</h3>
              <p className="text-gray-600">06EWFPB8259H1ZD</p>
              <p className="text-sm text-gray-500 mt-2">
                Fully compliant with all tax regulations and requirements.
              </p>
            </div>
          </div>
        </section>

        {/* Company Information */}
        <section className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Users className="w-8 h-8" style={{ color: 'var(--leaf-600)' }} />
            <h2 className="text-3xl font-bold text-gray-800">Company Information</h2>
          </div>
          <div className="space-y-4 text-gray-700">
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Legal Name</h3>
              <p>NEXA GROW FARMER PRODUCER COMPANY LIMITED</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Registered Address</h3>
              <p>
                C/O Shesh Nath Mishr, House No. 55<br />
                Kanewra, Manda, Meja<br />
                Allahabad- 212104, Uttar Pradesh
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-4 mt-6">
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Corporate Identity Number (CIN)</h3>
                <p className="text-gray-600">U01111UP2026PTC241871</p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Permanent Account Number (PAN)</h3>
                <p className="text-gray-600">AALCN2397K</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="rounded-2xl p-8 text-white text-center" style={{ background: 'linear-gradient(to right, var(--leaf-600), var(--leaf-500))' }}>
          <h2 className="text-3xl font-bold mb-4">Ready to Experience True Wellness?</h2>
          <p className="mb-6 text-lg opacity-90" style={{ color: 'var(--leaf-100)' }}>
            Join thousands of families who have made us part of their wellness journey.
          </p>
          <a
            href="/contact"
            className="inline-block bg-white font-bold py-3 px-8 rounded-lg transition-colors"
            style={{ color: 'var(--leaf-600)' }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--leaf-50)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'white'; }}
          >
            Contact Us Today
          </a>
        </section>
      </div>
    </div>
  );
}
