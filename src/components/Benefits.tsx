"use client";

import React from 'react';
import Image from 'next/image';

const Benefits = () => {
  return (
    <div className="relative w-full py-12 md:py-16 overflow-hidden">
      {/* Background with subtle patterns */}
      <div className="absolute inset-0 bg-green-50">
        {/* Subtle pattern overlay - you can add a pattern image here if needed */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(34, 197, 94, 0.1) 10px, rgba(34, 197, 94, 0.1) 20px)`
          }}></div>
        </div>
      </div>

      {/* Decorative Leaves - Top Left */}
      <div className="absolute top-0 left-0 w-32 h-32 md:w-48 md:h-48 opacity-20 z-10">
        <div className="w-full h-full bg-green-800 rounded-br-full blur-xl"></div>
      </div>

      {/* Decorative Leaves - Bottom Right */}
      <div className="absolute bottom-0 right-0 w-32 h-32 md:w-48 md:h-48 opacity-20 z-10">
        <div className="w-full h-full bg-green-800 rounded-tl-full blur-xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-full">
          <Image
            src="/Benefit Page.png"
            alt="Nexa Grow Benefits"
            width={1200}
            height={800}
            className="w-full h-auto object-contain rounded-lg shadow-lg"
            priority
          />
        </div>
      </div>
    </div>
  );
};

export default Benefits;
