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
          className="object-cover object-center"
          priority
          quality={90}
        />
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-transparent to-transparent"></div>
      </div>

      {/* Transparent navbar overlay area - allows navbar to blend seamlessly */}
      <div className="absolute top-0 left-0 right-0 h-20 z-30 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-12 h-full min-h-[600px] md:min-h-[700px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center h-full">
          {/* Left Side - Content */}
          <div className="space-y-6 md:space-y-8">
            {/* Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="text-green-800 text-3xl sm:text-4xl md:text-5xl uppercase">THE</span>
                <br />
                <span className="text-green-800 text-5xl sm:text-6xl md:text-7xl lg:text-8xl uppercase">HARMONY</span>
                <br />
                <span className="text-green-900 text-5xl sm:text-6xl md:text-7xl lg:text-8xl uppercase">OF MORINGA</span>
              </h1>
            </div>

            {/* Sub-headline */}
            <p className="text-lg sm:text-xl md:text-2xl text-green-800 font-medium">
              Nature&apos;s answer to everyday health
            </p>

            {/* CTA Button - More Orange */}
            <div className="pt-4">
              <Link
                href="/products"
                className="inline-block bg-[#ff6b35] hover:bg-[#ff5722] text-white font-bold py-4 px-8 rounded-full text-lg sm:text-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                TRY IT NOW
              </Link>
            </div>
          </div>

          {/* Right Side - Product Image is already in the background image */}
          <div className="hidden lg:block"></div>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center items-center gap-2 mt-8">
          <div className="w-2 h-2 rounded-full bg-white border-2 border-green-300"></div>
          <div className="w-2 h-2 rounded-full bg-white border-2 border-green-300"></div>
          <div className="w-2 h-2 rounded-full bg-white border-2 border-green-300"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
