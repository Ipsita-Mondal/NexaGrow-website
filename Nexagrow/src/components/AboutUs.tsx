import Image from 'next/image';
import React from 'react';
import Navbar from './Navbar'; // Adjust the import path if Navbar is in a different directory

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 overflow-x-hidden">
      
      {/* ✅ Navbar Added */}

      <Navbar />

      <div className="mt-15" />

      {/* Header Section with Enhanced Design */}
      <div className="relative text-center py-20 px-4 sm:px-6 lg:px-8" style={{ paddingRight: 'max(2rem, env(safe-area-inset-right))' }}>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-green-100/30 to-transparent"></div>
        <div className="relative z-10 max-w-7xl mx-auto" style={{ overflowWrap: 'break-word', wordBreak: 'break-word' }}>
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-green-800 to-emerald-700 bg-clip-text text-transparent mb-4 break-words px-4" style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>
            Nourishing You, Empowering Them
          </h1>
          <h2 className="text-4xl md:text-5xl font-bold text-green-700 mb-16 mt-5 break-words px-4" style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>
            NexaGrow
          </h2>
          <div className="flex justify-center items-center gap-4 mb-12">
            <div className="w-16 h-1 bg-gradient-to-r from-transparent to-green-600"></div>
            <div className="w-8 h-8 bg-green-600 rotate-45 rounded-sm"></div>
            <div className="w-16 h-1 bg-gradient-to-l from-transparent to-green-600"></div>
          </div>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="max-w-7xl mx-auto px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column - Enhanced Image */}
          <div className="flex justify-center relative">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 to-emerald-400/20 rounded-2xl blur-xl transform rotate-6"></div>
              <Image
  src="/Nexagrow logo.png" 
  alt="Nexa Grow"
  width={320}
  height={320}
  className="relative w-80 h-80 object-cover rounded-2xl shadow-2xl border-4 border-white"
/>
              <div className="absolute -bottom-4 -right-4 bg-green-600 text-white px-4 py-2 rounded-full font-semibold text-sm shadow-lg">
                Organic & Pure
              </div>
            </div>
          </div>

          {/* Right Column - Enhanced Story Text */}
          <div className="space-y-8 text-gray-700 leading-relaxed">
            <div className="border-l-4 border-green-600 pl-6">
              <p className="text-lg font-light">
                At NexaGrow, we believe true wellness is a cycle that starts in the soil and ends in your
                home. We were founded on a simple yet powerful premise: that the food we eat should
                heal not just our bodies, but the communities that grow it.
              </p>
            </div>

            <p className="text-lg font-light">
              Our philosophy is simple: <strong className="text-green-700">If it isn't chemical-free, it isn't food.</strong> Guided by a deep passion for authentic, high-quality organic products, we set out with a singular goal: to create health solutions that remind you of nature's power—where love, quality, and tradition are infused in every product.
            </p>

            <p className="text-lg font-light">
              Our mission is to provide you with the freshest organic produce and high-potency natural
              supplements while ensuring fair wages, better opportunities, and ethical treatment for
              farmers and livestock alike.
            </p>

            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border-l-4 border-green-500">
              <p className="text-lg font-light">
                We believe that the highest quality food comes from happy farms. You cannot get healthy
                produce from an unhealthy ecosystem. That is why our commitment goes beyond the product.
              </p>
            </div>
          </div>
        </div>

        {/* Our Products Section */}
        <div className="mt-24">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold bg-gradient-to-r from-green-800 to-emerald-700 bg-clip-text text-transparent mb-4">
              Our Organic Products
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Each product tells a story of nature's bounty, crafted with care and perfected through sustainable practices
            </p>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-green-100/50 via-transparent to-emerald-100/50 rounded-3xl"></div>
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
                    <p className="text-lg font-semibold text-green-800 group-hover:text-emerald-700 transition-colors duration-300 relative">
                      {product}
                    </p>
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-green-600 to-emerald-600 group-hover:w-full transition-all duration-300"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Enhanced Contact Section */}
        <div className="mt-24">
          <div className="relative overflow-hidden bg-gradient-to-br from-green-800 to-emerald-700 rounded-3xl shadow-2xl">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-24 -translate-x-24"></div>
            
            <div className="relative z-10 text-center p-12 text-white">
              <h3 className="text-3xl font-bold mb-8">Visit Us</h3>
              
              <div className="grid md:grid-cols-3 gap-8 mb-8">
                <div className="space-y-2">
                  <h4 className="font-semibold text-green-200">Location</h4>
                  <p className="text-green-100">Allahabad, Uttar Pradesh</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-green-200">Company</h4>
                  <p className="text-green-100">NEXA GROW FARMER PRODUCER COMPANY LIMITED</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-green-200">Address</h4>
                  <p className="text-green-100">C/O Shesh Nath Mishr, House No. 55, Kanewra, Manda, Meja, Allahabad- 212104, Uttar Pradesh</p>
                </div>
              </div>

              <div className="border-t border-white/20 pt-8">
                <p className="text-xl font-semibold text-green-200 mb-2">
                &ldquo;Nourishing You, Empowering Them.&rdquo;
                </p>
                <p className="text-green-100">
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
