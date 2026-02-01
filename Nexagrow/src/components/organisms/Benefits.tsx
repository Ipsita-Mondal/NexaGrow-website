"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

const CARD_ANIMATIONS = [
  'animate-card-float-1',
  'animate-card-float-2',
  'animate-card-float-3',
  'animate-card-float-4',
  'animate-card-float-5',
  'animate-card-float-6',
] as const;

const benefitCards = [
  {
    position: 'top-center',
    title: "Nature's Superfood",
    description: "Moringa packs protein, iron & vitamins in every spoon. Fuel your day the natural way.",
  },
  {
    position: 'top-right',
    title: "Chemical-Free",
    description: "Grown without pesticides. If it isn't chemical-free, it isn't food.",
  },
  {
    position: 'bottom-right',
    title: "Community First",
    description: "We support farmers with fair pay & ethical farming. Better lives, better produce.",
  },
  {
    position: 'bottom-center',
    title: "Easy Daily Use",
    description: "Add to smoothies, teas, or meals for a quick nutrient boost. Simple & powerful.",
  },
  {
    position: 'bottom-left',
    title: "Trusted & Certified",
    description: "FSSAI certified. Quality you can rely on, from harvest to your home.",
  },
  {
    position: 'top-left',
    title: "Sustainable Growth",
    description: "From soil to your home—better for you & the planet. Nourishing you, empowering them.",
  },
];

const MOBILE_BREAKPOINT = 768;

const Benefits = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [visibleCardCount, setVisibleCardCount] = useState(0);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = typeof window !== 'undefined' && window.innerWidth < MOBILE_BREAKPOINT;
      setIsMobile(mobile);
      if (!mobile) setVisibleCardCount(6);
      else setVisibleCardCount(0);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!isMobile) return;
    const id = setInterval(() => {
      setVisibleCardCount((c) => Math.min(c + 1, 6));
    }, 2000);
    return () => clearInterval(id);
  }, [isMobile]);

  const getPositionClasses = (position: string) => {
    const positions: { [key: string]: string } = {
      'top-center': 'top-[8%] left-1/2 -translate-x-1/2',
      'top-right': 'top-[15%] right-[12%]',
      'bottom-right': 'bottom-[15%] right-[12%]',
      'bottom-center': 'bottom-[8%] left-1/2 -translate-x-1/2',
      'bottom-left': 'bottom-[15%] left-[12%]',
      'top-left': 'top-[15%] left-[12%]',
    };
    return positions[position] || '';
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Benefit Page Background Image - fills entire section */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/Benefit Page .png"
          alt="Nexa Grow Benefits"
          fill
          className="object-cover"
          priority
          quality={90}
          style={{ objectPosition: 'center center' }}
        />
      </div>

      {/* Central mor.png illustration - positioned exactly in the center with animations */}
      <div className="absolute inset-0 w-full h-full z-5 pointer-events-none flex items-center justify-center">
        <div className="relative flex items-center justify-center animate-mor-float">
          <Image
            src="/mor.png"
            alt="Moringa Bowl"
            width={400}
            height={307}
            className="object-contain opacity-100 animate-mor-rotate"
          />
            <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[450px] h-[350px] rounded-full blur-3xl animate-mor-glow" style={{ backgroundColor: 'rgba(180, 201, 154, 0.25)' }}></div>
          </div>
        </div>
      </div>

      {/* 6 Benefit Cards with content - arranged around the center */}
      <div className="relative z-10 w-full h-full">
        {benefitCards.map((card, index) => {
          const isVisible = !isMobile || index < visibleCardCount;
          return (
          <div
            key={index}
            className={`absolute ${getPositionClasses(card.position)} w-[200px] sm:w-[220px] md:w-[240px] transition-all duration-500 ease-out md:opacity-100 md:translate-y-0 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            <div
              className={`${CARD_ANIMATIONS[index]} relative overflow-hidden rounded-2xl bg-white/95 backdrop-blur-sm shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 p-4 pb-6 min-h-[180px] flex flex-col justify-center`}
              style={{ animationDelay: `${index * 0.15}s`, borderColor: 'var(--leaf-200)' }}
            >
              {/* Tab / speech-bubble bump at top */}
              <div className="absolute -top-px left-1/2 -translate-x-1/2 w-14 h-2.5 bg-white/95 rounded-b-full border-l border-r border-t" style={{ borderColor: 'var(--leaf-200)' }} />
              <div className="relative pt-2">
                <h3 className="font-bold text-sm sm:text-base mb-2 leading-tight" style={{ color: 'var(--leaf-800)' }}>
                  {card.title}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-snug">
                  {card.description}
                </p>
              </div>
            </div>
          </div>
          );
        })}
      </div>
    </div>
  );
};

export default Benefits;
