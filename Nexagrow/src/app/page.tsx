"use client";

import { useSession } from "next-auth/react";
import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "../components/Hero";
import Benefits from "@/components/Benefits";
import LatestProduct from "@/components/LatestSweet";
import ProductExcellence from "@/components/ProductExcellence";
import AgricultureCollage from "@/components/organisms/AgricultureCollage";
import BlogSection from "@/components/BlogSection";
import InteractiveMap from '@/components/InteractiveMap';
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

        <section className="max-w-7xl mx-auto px-4 py-8">
          <LatestProduct />
        </section>

        {/* Product Excellence - after latest/moringa products, before map */}
        <ProductExcellence />

        {/* Agriculture / farming collage */}
        <AgricultureCollage
          title="From Our Farms"
          subtitle="Organic farming and sustainable practices at the heart of what we do."
        />

        {/* Blog Section */}
        <BlogSection />

        <section className="max-w-7xl mx-auto px-4 py-8"> 
          <InteractiveMap /> 
          <About />
        </section>
        
       
      </div>

      {/* Floating Enquiry Button */}
      <FloatingEnquiryButton />
    </>
  );
}