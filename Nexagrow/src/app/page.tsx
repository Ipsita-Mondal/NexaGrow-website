"use client";

import { useSession } from "next-auth/react";
import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "../components/Hero";
import Benefits from "@/components/Benefits";
import TopPicksForYou from "@/components/organisms/TopPicksForYou";
import ProductExcellence from "@/components/ProductExcellence";
import Spotlight from "@/components/organisms/Spotlight";
import AgricultureCollage from "@/components/organisms/AgricultureCollage";
import BlogSection from "@/components/BlogSection";
import FloatingEnquiryButton from "@/components/FloatingEnquiryButton";
import About from "@/components/About";


export default function Home() {
  const { status } = useSession();

  if (status === "loading") return <p className="text-center mt-4">Loading...</p>;

  return (
    <>
      <div className="relative">
        <Navbar />
        <Hero />
        
        {/* Benefits Section */}
        <Benefits />

        <section className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10" style={{ maxWidth: 'var(--content-max)' }}>
          <TopPicksForYou />
        </section>

        {/* Product Excellence - after latest/moringa products */}
        <ProductExcellence />

        {/* Spotlight - product testimonials carousel */}
        <Spotlight />

        {/* Agriculture / farming collage */}
        <AgricultureCollage title="From Our Farms" />

        {/* Blog Section */}
        <BlogSection />

        <section className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10" style={{ maxWidth: 'var(--content-max)' }}> 
          <About />
        </section>
        
       
      </div>

      {/* Floating Enquiry Button */}
      <FloatingEnquiryButton />
    </>
  );
}