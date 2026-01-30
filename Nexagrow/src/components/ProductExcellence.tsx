'use client';

import React from 'react';
import Image from 'next/image';

const features = [
  '100% Natural',
  'No Additives',
  'Lab Tested',
  'Zero Preservatives',
  'Sustainably Sourced',
];

export default function ProductExcellence() {
  return (
    <section className="relative w-full overflow-hidden py-16 md:py-24 bg-cream" style={{ background: 'linear-gradient(to bottom, var(--leaf-50), var(--leaf-100), var(--cream))' }}>
      {/* Subtle leaf pattern background */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5 Q45 20 30 35 Q15 20 30 5' fill='%23547238'/%3E%3Cpath d='M30 25 Q40 35 30 50 Q20 35 30 25' fill='%23547238'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 md:mb-16" style={{ color: 'var(--leaf-800)' }}>
          Product Excellence
        </h2>

        {/* Main content: Jar (left) + Connector lines + Feature ovals (right) */}
        <div className="relative flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-10 lg:gap-8 min-h-[420px] lg:min-h-[480px]">
          {/* Jar / Product image - left of center (larger) */}
          <div className="relative flex-shrink-0 w-[280px] sm:w-[340px] md:w-[400px] lg:w-[440px] order-1 lg:order-1">
            <div className="relative">
              {/* Decorative leaves - left */}
              <div className="absolute -left-3 sm:-left-6 top-1/2 -translate-y-1/2 w-16 h-24 sm:w-20 sm:h-32 md:w-24 md:h-36 opacity-40 pointer-events-none">
                <svg viewBox="0 0 40 60" fill="none" className="w-full h-full" style={{ color: 'var(--leaf-600)' }}>
                  <path d="M20 5 Q35 25 20 45 Q15 20 30 5" fill="currentColor" opacity="0.6" />
                  <path d="M20 20 Q32 35 20 55 Q8 35 20 20" fill="currentColor" opacity="0.4" />
                </svg>
              </div>
              <Image
                src="/mor.png"
                alt="Moringa powder - Product Excellence"
                width={440}
                height={338}
                className="object-contain w-full h-auto drop-shadow-lg"
              />
            </div>
          </div>

          {/* Connector lines (desktop) - thin light brown/green lines from jar to ovals */}
          <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl pointer-events-none justify-center">
            <svg className="w-full h-[320px]" viewBox="0 0 400 320" preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="connectorGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#7d6b52" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#547238" stopOpacity="0.5" />
                </linearGradient>
              </defs>
              {[0, 1, 2, 3, 4].map((i) => {
                const y = 32 + i * 64;
                return (
                  <line
                    key={i}
                    x1={120}
                    y1={y}
                    x2={280}
                    y2={y}
                    stroke="url(#connectorGrad)"
                    strokeWidth="1"
                  />
                );
              })}
            </svg>
          </div>

          {/* Feature ovals - right side (desktop) / below jar (mobile) */}
          <div className="flex flex-col gap-3 sm:gap-4 w-full max-w-sm lg:max-w-xs order-2 lg:order-2 lg:flex-shrink-0">
            {features.map((label, i) => (
              <div key={i} className="flex items-center">
                <div className="hidden lg:block w-12 h-px flex-shrink-0 mr-2" style={{ backgroundColor: 'var(--stem)' }} aria-hidden />
                <div className="flex-1 rounded-full border-2 bg-white/95 px-4 py-2.5 md:px-5 md:py-3 shadow-sm hover:shadow-md transition-all text-center lg:text-left" style={{ borderColor: 'var(--leaf-200)' }}>
                  <span className="font-semibold text-sm md:text-base" style={{ color: 'var(--leaf-800)' }}>
                    {label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
