"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Hero = () => {
  return (
    <div className="relative w-full min-h-[600px] md:min-h-[700px] overflow-hidden">
      {/* Hero Section Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/herosection.png"
          alt="Nexa Grow Hero Section"
          fill
          className="object-cover object-center animate-fade-in"
          priority
          quality={90}
        />
        {/* Animated overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-transparent to-transparent animate-gradient-shift"></div>
        
        {/* Floating particles – leaf theme */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-20 w-2 h-2 rounded-full opacity-60 animate-float-1" style={{ backgroundColor: 'var(--leaf-400)' }}></div>
          <div className="absolute top-40 right-40 w-1.5 h-1.5 rounded-full opacity-50 animate-float-2" style={{ backgroundColor: 'var(--leaf-500)' }}></div>
          <div className="absolute bottom-32 right-32 w-2.5 h-2.5 rounded-full opacity-40 animate-float-3" style={{ backgroundColor: 'var(--leaf-300)' }}></div>
          <div className="absolute bottom-48 left-24 w-2 h-2 rounded-full opacity-50 animate-float-4" style={{ backgroundColor: 'var(--stem-light)' }}></div>
        </div>
      </div>

      {/* Transparent navbar overlay area - allows navbar to blend seamlessly */}
      <div className="absolute top-0 left-0 right-0 h-20 z-30 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-12 h-full min-h-[600px] md:min-h-[700px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center h-full">
          {/* Left Side - Content */}
          <div className="space-y-6 md:space-y-8">
            {/* Headline with staggered animations */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="text-3xl sm:text-4xl md:text-5xl uppercase animate-slide-up-1" style={{ color: 'var(--leaf-800)' }}>THE</span>
                <br />
                <span className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl uppercase animate-slide-up-2" style={{ color: 'var(--leaf-800)' }}>HARMONY</span>
                <br />
                <span className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl uppercase animate-slide-up-3" style={{ color: 'var(--leaf-900)' }}>OF MORINGA</span>
              </h1>
            </div>

            {/* Sub-headline */}
            <p className="text-lg sm:text-xl md:text-2xl font-medium animate-fade-in-delay" style={{ color: 'var(--leaf-800)' }}>
              Nature&apos;s answer to everyday health
            </p>

            {/* CTA Button – leaf/stem theme */}
            <div className="pt-4 animate-fade-in-delay-2">
              <Link
                href="/collections/moringa"
                className="inline-block text-white font-bold py-4 px-8 rounded-full text-lg sm:text-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl animate-pulse-slow"
                style={{ backgroundColor: 'var(--leaf-600)' }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--leaf-700)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'var(--leaf-600)'; }}
              >
                TRY IT NOW
              </Link>
            </div>
          </div>

          {/* Right Side - Product Image is already in the background image */}
          <div className="hidden lg:block"></div>
        </div>

        {/* Pagination Dots – leaf theme */}
        <div className="flex justify-center items-center gap-2 mt-8 animate-fade-in-delay-3">
          <div className="w-2 h-2 rounded-full bg-white animate-bounce-slow" style={{ borderWidth: 2, borderColor: 'var(--leaf-300)' }}></div>
          <div className="w-2 h-2 rounded-full bg-white animate-bounce-slow-delay" style={{ borderWidth: 2, borderColor: 'var(--leaf-300)' }}></div>
          <div className="w-2 h-2 rounded-full bg-white animate-bounce-slow-delay-2" style={{ borderWidth: 2, borderColor: 'var(--leaf-300)' }}></div>
        </div>
      </div>

    </div>
  );
};

export default Hero;
