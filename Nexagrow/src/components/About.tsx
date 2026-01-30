import React from 'react';
import Image from 'next/image';
import { Heart, Award, Users, Leaf, Star, Sprout, Shield, Truck } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: 'linear-gradient(to bottom right, var(--leaf-50), var(--leaf-100), var(--cream))' }}>
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ background: 'linear-gradient(to right, var(--leaf-500), var(--leaf-400))' }}></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20" style={{ paddingRight: 'max(2rem, env(safe-area-inset-right))' }}>
          <div className="text-center" style={{ overflowWrap: 'break-word', wordBreak: 'break-word' }}>
            <div className="flex justify-center mb-8">
              <Image
                src="/NG.png"
                alt="NexaGrow"
                width={420}
                height={420}
                className="w-[280px] h-auto sm:w-[340px] md:w-[400px] lg:w-[420px] object-contain drop-shadow-2xl"
                priority
              />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 break-words px-2 bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(to right, var(--leaf-600), var(--leaf-500))', color: 'transparent', WebkitBackgroundClip: 'text' }} style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>
              NexaGrow
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              At NexaGrow, we believe true wellness is a cycle that starts in the soil and ends in your
              home. We were founded on a simple yet powerful premise: that the food we eat should
              heal not just our bodies, but the communities that grow it.
            </p>
            <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mt-4 font-semibold" style={{ color: 'var(--leaf-700)' }}>
              Our philosophy is simple: If it isn't chemical-free, it isn't food.
            </p>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full" style={{ backgroundColor: 'var(--leaf-100)' }}>
              <Heart className="w-5 h-5" style={{ color: 'var(--leaf-600)' }} />
              <span className="font-medium" style={{ color: 'var(--leaf-800)' }}>Our Mission</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-800">Beyond Organic: A Community-First Approach</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our mission is to provide you with the freshest organic produce and high-potency natural
              supplements while ensuring fair wages, better opportunities, and ethical treatment for
              farmers and livestock alike.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              We believe that the highest quality food comes from happy farms. You cannot get healthy
              produce from an unhealthy ecosystem. That is why our commitment goes beyond the product.
            </p>
            <div className="space-y-3 mt-6">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: 'var(--leaf-500)' }}></div>
                <p className="text-lg text-gray-700"><strong>Better Lives:</strong> Higher pay and real opportunities for the farmers who feed us.</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: 'var(--leaf-500)' }}></div>
                <p className="text-lg text-gray-700"><strong>Ethical Farming:</strong> Livestock and land are treated with respect, creating a harmonious cycle that results in better, safer crops for you.</p>
              </div>
            </div>
            <p className="text-lg text-gray-600 leading-relaxed mt-4 italic">
              When you buy from us, you aren't just choosing health for yourself; you are supporting a
              system that rewards honest, hard work.
            </p>
          </div>
          
          <div className="relative">
            <div className="rounded-3xl p-8 shadow-2xl" style={{ background: 'linear-gradient(to bottom right, var(--leaf-200), var(--leaf-300))' }}>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4 bg-white/80 rounded-2xl backdrop-blur-sm">
                  <div className="text-3xl font-bold" style={{ color: 'var(--leaf-600)' }}>100%</div>
                  <div className="text-sm text-gray-600">Chemical-Free</div>
                </div>
                <div className="text-center p-4 bg-white/80 rounded-2xl backdrop-blur-sm">
                  <div className="text-3xl font-bold" style={{ color: 'var(--leaf-600)' }}>∞</div>
                  <div className="text-sm text-gray-600">Sustainable Impact</div>
                </div>
                <div className="text-center p-4 bg-white/80 rounded-2xl backdrop-blur-sm col-span-2">
                  <div className="text-2xl font-bold" style={{ color: 'var(--leaf-600)' }}>Community First</div>
                  <div className="text-sm text-gray-600">Empowering Farmers & Families</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Powered by Nature Section */}
      <div className="bg-white/50 backdrop-blur-sm py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4" style={{ backgroundColor: 'var(--leaf-100)' }}>
              <Leaf className="w-5 h-5" style={{ color: 'var(--leaf-600)' }} />
              <span className="font-medium" style={{ color: 'var(--leaf-800)' }}>Powered by Nature</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Transforming Nature into Nutrition</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              In our pursuit of accessible nutrition, we specialize in transforming raw, organic bounty into
              convenient, nutrient-dense superfoods. We understand that modern life is fast-paced, but your
              health shouldn't compromise.
            </p>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed mt-4">
              We provide high-potency nutrition that fuels your modern lifestyle. We understand that
              "processed" has become a bad word—associated with salty, fatty, unhealthy snacks. We are
              changing that definition. We take fresh, pesticide-free produce and use advanced, minimal
              processing to lock in nutrients, creating superfoods that are as convenient as they are powerful.
            </p>
          </div>
        </div>
      </div>

      {/* Moringa Section */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative order-2 md:order-1">
            <div className="rounded-3xl p-8 shadow-2xl" style={{ background: 'linear-gradient(to bottom right, var(--leaf-200), var(--leaf-300))' }}>
              <div className="text-center">
                <Sprout className="w-20 h-20 mx-auto mb-4" style={{ color: 'var(--leaf-600)' }} />
                <h3 className="text-2xl font-bold text-gray-800 mb-2">The Miracle of Moringa</h3>
                <p className="text-gray-700 leading-relaxed">
                  Our journey begins with Moringa. It is the perfect example of our vision: a raw, natural leaf
                  transformed into a nutritional powerhouse.
                </p>
              </div>
            </div>
          </div>
          <div className="space-y-6 order-1 md:order-2">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full" style={{ backgroundColor: 'var(--leaf-100)' }}>
              <Star className="w-5 h-5" style={{ color: 'var(--leaf-600)' }} />
              <span className="font-medium" style={{ color: 'var(--leaf-800)' }}>Introducing Moringa</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-800">Moringa: Resilience & Potent Nutrition</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Moringa represents everything we stand for—resilience, potent nutrition, and sustainable
              growth. It is the first of many steps we are taking to bring the raw power of nature directly to
              your daily routine.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              By harvesting at the peak of freshness and processing carefully to retain every gram of
              protein, calcium, and iron, we turn a simple leaf into a daily supplement that rivals and
              surpasses conventional options.
            </p>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-white/50 backdrop-blur-sm py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">What Makes Us Special</h2>
            <p className="text-lg text-gray-600">The foundation of our commitment</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Leaf className="w-8 h-8" />,
                title: "Pure & Chemical-Free",
                description: "If it isn't chemical-free, it isn't food. Only the purest, pesticide-free produce touches our products"
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Community First",
                description: "Fair wages, better opportunities, and ethical treatment for farmers and livestock"
              },
              {
                icon: <Award className="w-8 h-8" />,
                title: "Minimal Processing",
                description: "Advanced, minimal processing to lock in nutrients, creating superfoods that are convenient and powerful"
              }
            ].map((value, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl text-white mb-4 group-hover:scale-110 transition-transform duration-300" style={{ background: 'linear-gradient(to right, var(--leaf-500), var(--leaf-400))' }}>
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trust Section */}
      <div className="py-16" style={{ background: 'linear-gradient(to right, var(--leaf-600), var(--leaf-500))' }}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
            Trusted & Certified
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
              <Shield className="w-10 h-10 text-white mx-auto mb-3" />
              <h3 className="text-xl font-bold text-white mb-2">FSSAI Certified</h3>
              <p className="text-lg opacity-90">10852006000031</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
              <Award className="w-10 h-10 text-white mx-auto mb-3" />
              <h3 className="text-xl font-bold text-white mb-2">GST Registered</h3>
              <p className="text-lg opacity-90">06EWFPB8259H1ZD</p>
            </div>
          </div>
          <p className="mt-8 text-lg leading-relaxed text-white/90">
            Your trust is our most precious ingredient. Every product is crafted under 
            the highest standards of quality, hygiene, and ethical sourcing.
          </p>
        </div>
      </div>

      {/* Call to Action */}
      <div className="py-16" style={{ background: 'linear-gradient(to bottom right, var(--leaf-50), var(--cream))' }}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Ready to Experience True Wellness?
          </h2>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Join thousands of families who have made us part of their wellness journey. 
            Let us nourish your body while empowering the communities that grow our food.
          </p>
          {/* Contact Information */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl max-w-2xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="text-center md:text-left">
                <h4 className="font-bold text-gray-800 mb-2 flex items-center justify-center md:justify-start gap-2">
                  <Truck className="w-5 h-5" style={{ color: 'var(--leaf-500)' }} />
                  Visit Us
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  NEXA GROW FARMER PRODUCER COMPANY LIMITED<br />
                  C/O Shesh Nath Mishr, House No. 55<br />
                  Kanewra, Manda, Meja<br />
                  Allahabad- 212104, Uttar Pradesh
                </p>
              </div>
              <div className="text-center md:text-right">
                <h4 className="font-bold text-gray-800 mb-2 flex items-center justify-center md:justify-end gap-2">
                  Contact Us
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--leaf-500)' }}></div>
                </h4>
                <p className="text-gray-600 text-sm mb-2">
                  <strong>CIN:</strong> U01111UP2026PTC241871<br />
                  <strong>PAN:</strong> AALCN2397K
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
