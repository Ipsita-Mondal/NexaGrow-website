import Image from 'next/image';
import React from 'react';
import Navbar from './Navbar'; // Adjust the import path if Navbar is in a different directory

const AboutUs = () => {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: 'linear-gradient(to bottom right, var(--leaf-50), var(--leaf-100), var(--cream))' }}>
      <Navbar />

      {/* Spacer so content clears fixed navbar */}
      <div className="pt-36 sm:pt-40 md:pt-44" />

      {/* Header Section with Enhanced Design */}
      <div className="relative text-center py-20 px-4 sm:px-6 lg:px-8" style={{ paddingRight: 'max(2rem, env(safe-area-inset-right))' }}>
        <div className="absolute inset-0 opacity-30" style={{ background: 'linear-gradient(to right, transparent, var(--leaf-100), transparent)' }} />
        <div className="relative z-10 max-w-7xl mx-auto" style={{ overflowWrap: 'break-word', wordBreak: 'break-word' }}>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 break-words px-4" style={{ backgroundImage: 'linear-gradient(to right, var(--leaf-600), var(--leaf-500))', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', wordBreak: 'break-word', overflowWrap: 'break-word' }}>
            Nourishing You, Empowering Them
          </h1>
          <h2 className="text-4xl md:text-5xl font-bold mb-16 mt-5 break-words px-4" style={{ color: 'var(--leaf-700)', wordBreak: 'break-word', overflowWrap: 'break-word' }}>
            NexaGrow
          </h2>
          <div className="flex justify-center items-center gap-4 mb-12">
            <div className="w-16 h-1" style={{ background: 'linear-gradient(to right, transparent, var(--leaf-600))' }} />
            <div className="w-8 h-8 rotate-45 rounded-sm" style={{ backgroundColor: 'var(--leaf-600)' }} />
            <div className="w-16 h-1" style={{ background: 'linear-gradient(to left, transparent, var(--leaf-600))' }} />
          </div>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="max-w-7xl mx-auto px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column - Enhanced Image */}
          <div className="flex justify-center relative">
            <div className="relative">
              <div className="absolute inset-0 rounded-2xl blur-xl transform rotate-6 opacity-30" style={{ background: 'linear-gradient(to bottom right, var(--leaf-400), var(--leaf-300))' }} />
              <Image
                src="/Nexagrow logo.png"
                alt="Nexa Grow"
                width={320}
                height={320}
                className="relative w-80 h-80 object-cover rounded-2xl shadow-2xl border-4 border-white"
              />
              <div className="absolute -bottom-4 -right-4 text-white px-4 py-2 rounded-full font-semibold text-sm shadow-lg" style={{ backgroundColor: 'var(--leaf-600)' }}>
                Organic & Pure
              </div>
            </div>
          </div>

          {/* Right Column - Enhanced Story Text */}
          <div className="space-y-8 leading-relaxed" style={{ color: 'var(--leaf-800)' }}>
            <div className="pl-6" style={{ borderLeft: '4px solid var(--leaf-600)' }}>
              <p className="text-lg font-light">
                At NexaGrow, we believe true wellness is a cycle that starts in the soil and ends in your
                home. We were founded on a simple yet powerful premise: that the food we eat should
                heal not just our bodies, but the communities that grow it.
              </p>
            </div>

            <p className="text-lg font-light">
              Our philosophy is simple: <strong style={{ color: 'var(--leaf-700)' }}>If it isn&apos;t chemical-free, it isn&apos;t food.</strong> Guided by a deep passion for authentic, high-quality organic products, we set out with a singular goal: to create health solutions that remind you of nature&apos;s power—where love, quality, and tradition are infused in every product.
            </p>

            <p className="text-lg font-light">
              Our mission is to provide you with the freshest organic produce and high-potency natural
              supplements while ensuring fair wages, better opportunities, and ethical treatment for
              farmers and livestock alike.
            </p>

            <div className="p-6 rounded-xl" style={{ background: 'linear-gradient(to right, var(--leaf-50), var(--leaf-100))', borderLeft: '4px solid var(--leaf-500)' }}>
              <p className="text-lg font-light">
                We believe that the highest quality food comes from happy farms. You cannot get healthy
                produce from an unhealthy ecosystem. That is why our commitment goes beyond the product.
              </p>
            </div>
          </div>
        </div>

        {/* From Corporate Precision to Agricultural Integrity */}
        <div className="mt-24 max-w-4xl mx-auto">
          <h3 className="text-3xl md:text-4xl font-bold mb-6" style={{ color: 'var(--leaf-800)' }}>
            From Corporate Precision to Agricultural Integrity
          </h3>
          <p className="text-lg font-light mb-6" style={{ color: 'var(--leaf-800)' }}>
            The founders made a conscious decision — to return to their roots, not emotionally, but strategically.
          </p>
          <p className="text-lg font-light mb-4" style={{ color: 'var(--leaf-800)' }}>
            They chose to combine{' '}
            <strong style={{ color: 'var(--leaf-700)' }}>traditional agricultural wisdom</strong>
            {' '}with:
          </p>
          <ul className="space-y-2 mb-6 pl-6 list-disc" style={{ color: 'var(--leaf-800)' }}>
            <li className="text-lg font-light">Corporate governance standards</li>
            <li className="text-lg font-light">Global quality benchmarks</li>
            <li className="text-lg font-light">Engineering-led efficiency</li>
            <li className="text-lg font-light">And disciplined execution</li>
          </ul>
          <p className="text-lg font-light mb-6" style={{ color: 'var(--leaf-800)' }}>
            The result is Nexa Grow — a company built on land heritage, but operated with international rigor.
          </p>
          <div className="p-6 rounded-xl" style={{ background: 'linear-gradient(to right, var(--leaf-50), var(--leaf-100))', borderLeft: '4px solid var(--leaf-500)' }}>
            <p className="text-lg font-light mb-2" style={{ color: 'var(--leaf-800)' }}>
              This is not nostalgia-driven farming.
            </p>
            <p className="text-lg font-light" style={{ color: 'var(--leaf-800)' }}>
              This is precision agriculture designed for global markets.
            </p>
          </div>
        </div>

        {/* Our Products Section */}
        <div className="mt-24">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold mb-4" style={{ backgroundImage: 'linear-gradient(to right, var(--leaf-600), var(--leaf-500))', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
              Our Organic Products
            </h3>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--leaf-700)' }}>
              Each product tells a story of nature&apos;s bounty, crafted with care and perfected through sustainable practices
            </p>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 rounded-3xl opacity-50" style={{ background: 'linear-gradient(to right, var(--leaf-100), transparent, var(--leaf-100))' }} />
            <div className="relative grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-6 py-12 px-8">
              {[
                'Moringa Powder',
                'Organic Moringa',
                'Moringa Supplements',
                'Natural Superfoods',
                'Organic Produce',
                'Chemical-Free Products',
                'Farm Fresh',
                'Nutrient-Dense',
                'Sustainable Nutrition',
              ].map((product, index) => (
                <div key={index} className="text-center group cursor-pointer">
                  <div className="relative">
                    <p className="text-lg font-semibold transition-colors duration-300 relative" style={{ color: 'var(--leaf-800)' }}>
                      {product}
                    </p>
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 group-hover:w-full transition-all duration-300" style={{ background: 'linear-gradient(to right, var(--leaf-600), var(--leaf-500))' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Enhanced Contact Section */}
        <div className="mt-24">
          <div className="relative overflow-hidden rounded-3xl shadow-2xl" style={{ background: 'linear-gradient(to bottom right, var(--leaf-600), var(--leaf-500))' }}>
            <div className="absolute inset-0 bg-black/10" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-24 -translate-x-24" />
            
            <div className="relative z-10 text-center p-12 text-white">
              <h3 className="text-3xl font-bold mb-8">Visit Us</h3>
              
              <div className="grid md:grid-cols-3 gap-8 mb-8">
                <div className="space-y-2">
                  <h4 className="font-semibold" style={{ color: 'var(--leaf-200)' }}>Location</h4>
                  <p style={{ color: 'var(--leaf-100)' }}>Allahabad, Uttar Pradesh</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold" style={{ color: 'var(--leaf-200)' }}>Company</h4>
                  <p style={{ color: 'var(--leaf-100)' }}>NEXA GROW FARMER PRODUCER COMPANY LIMITED</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold" style={{ color: 'var(--leaf-200)' }}>Address</h4>
                  <p style={{ color: 'var(--leaf-100)' }}>C/O Shesh Nath Mishr, House No. 55, Kanewra, Manda, Meja, Allahabad- 212104, Uttar Pradesh</p>
                </div>
              </div>

              <div className="border-t border-white/20 pt-8">
                <p className="text-xl font-semibold mb-2" style={{ color: 'var(--leaf-200)' }}>
                  &ldquo;Nourishing You, Empowering Them.&rdquo;
                </p>
                <p style={{ color: 'var(--leaf-100)' }}>
                  NexaGrow — Your Organic Wellness Destination
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
