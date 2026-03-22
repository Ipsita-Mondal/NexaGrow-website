'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Mail, Phone } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setEmail('');
      // TODO: wire to newsletter API
    }
  };

  return (
    <footer className="relative border-t overflow-hidden" style={{ borderColor: 'var(--leaf-200)' }}>
      {/* Full-footer background image - low opacity */}
      <div
        className="absolute inset-0 z-0"
        aria-hidden
        style={{
          backgroundImage: 'url("/footer .png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
          backgroundRepeat: 'no-repeat',
          opacity: 0.38,
        }}
      />
      <div className="absolute inset-0 z-[1] bg-white/80" aria-hidden />

      {/* Content overlay */}
      <div className="relative z-10">
      {/* Upper content section */}
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16" style={{ maxWidth: 'var(--content-max)' }}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Logo */}
          <div className="lg:col-span-3">
            <Link href="/" className="inline-block">
              <Image
                src="/Nexagrow logo.png"
                alt="NexaGrow"
                width={180}
                height={72}
                className="h-16 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Newsletter & Links */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h3 className="text-lg font-bold mb-1" style={{ color: 'var(--leaf-800)' }}>
                The Organic Way of Life
              </h3>
              <p className="text-sm mb-4" style={{ color: 'var(--leaf-600)' }}>
                Subscribe for special offers, newsletters and become a part of our movement.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your e-mail"
                  className="flex-1 px-4 py-3 rounded-lg border-2 text-sm outline-none focus:ring-2"
                  style={{ borderColor: 'var(--leaf-200)' }}
                />
                <button
                  type="submit"
                  className="px-4 py-3 rounded-lg font-semibold text-white text-sm"
                  style={{ backgroundColor: 'var(--leaf-600)' }}
                >
                  →
                </button>
              </form>
            </div>

            {/* Privacy Policy & Legal Links (instead of categories/general/connect) */}
            <div className="flex flex-wrap gap-4">
              <Link
                href="/privacy-policy"
                className="text-sm font-semibold hover:underline"
                style={{ color: 'var(--leaf-800)' }}
              >
                Privacy Policy
              </Link>
              <span className="text-gray-300">|</span>
              <Link
                href="/terms"
                className="text-sm font-semibold hover:underline"
                style={{ color: 'var(--leaf-800)' }}
              >
                Terms & Conditions
              </Link>
              <span className="text-gray-300">|</span>
              <Link
                href="/refund-policy"
                className="text-sm font-semibold hover:underline"
                style={{ color: 'var(--leaf-800)' }}
              >
                Refund Policy
              </Link>
            </div>

            {/* Social media icons */}
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors hover:bg-[var(--leaf-50)]"
                style={{ borderColor: 'var(--leaf-200)', color: 'var(--leaf-600)' }}
                aria-label="Facebook"
              >
                <span className="text-sm font-bold">f</span>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors hover:bg-[var(--leaf-50)]"
                style={{ borderColor: 'var(--leaf-200)', color: 'var(--leaf-600)' }}
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors hover:bg-[var(--leaf-50)]"
                style={{ borderColor: 'var(--leaf-200)', color: 'var(--leaf-600)' }}
                aria-label="YouTube"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors hover:bg-[var(--leaf-50)]"
                style={{ borderColor: 'var(--leaf-200)', color: 'var(--leaf-600)' }}
                aria-label="LinkedIn"
              >
                <span className="text-xs font-bold">in</span>
              </a>
            </div>
          </div>

          {/* Our Info - Visit Us & Contact Us */}
          <div className="lg:col-span-4">
            <div className="bg-[var(--cream)] rounded-2xl p-6 shadow-sm">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <MapPin className="w-5 h-5" style={{ color: 'var(--leaf-500)' }} />
                    Visit Us
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    NEXA GROW FARMER PRODUCER COMPANY LIMITED<br />
                    Khasra no. 355,<br />
                    Village- Kanewra, Manda, Meja<br />
                    Prayagraj- 212104, Uttar Pradesh
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                    Contact Us
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--leaf-500)' }} />
                  </h4>
                  <p className="text-sm text-gray-600 mb-2">
                    <strong>CIN:</strong> U01111UP2026PTC241871
                  </p>
                  <a
                    href="tel:7310400944"
                    className="inline-flex items-center gap-1 text-sm hover:underline mb-1 block"
                    style={{ color: 'var(--leaf-600)' }}
                  >
                    <Phone className="w-4 h-4 flex-shrink-0" />
                    7310400944
                  </a>
                  <a
                    href="mailto:contact@nexagrowfarms.com"
                    className="inline-flex items-center gap-1 text-sm hover:underline"
                    style={{ color: 'var(--leaf-600)' }}
                  >
                    <Mail className="w-4 h-4" />
                    contact@nexagrowfarms.com
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 text-sm mt-2 hover:underline"
                    style={{ color: 'var(--leaf-600)' }}
                  >
                    <Phone className="w-4 h-4 flex-shrink-0" />
                    Contact for inquiries
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom bar */}
      <div
        className="flex flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-4"
        style={{ backgroundColor: 'var(--leaf-900)', color: 'var(--cream)' }}
      >
        <p className="text-sm">
          © {new Date().getFullYear()} NexaGrow. All rights reserved.
        </p>
        <div className="flex gap-6">
          <Link href="/privacy-policy" className="text-sm hover:underline opacity-90">
            Privacy
          </Link>
          <Link href="/terms" className="text-sm hover:underline opacity-90">
            Terms & Conditions
          </Link>
        </div>
      </div>
      </div>
    </footer>
  );
};

export default Footer;
