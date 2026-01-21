"use client";

import { useSession } from "next-auth/react";
import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "../components/Hero";
import Benefits from "@/components/Benefits";
import LatestProduct from "@/components/LatestSweet";
import PopularProduct from "@/components/PopularProduct";
import InteractiveMap from '@/components/InteractiveMap';
import LatestNamkeen from "@/components/LatestNamkeen";
import FloatingEnquiryButton from "@/components/FloatingEnquiryButton";
import About from "@/components/About";
import BhajiCarousel from "@/components/BhajiCarousel";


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
          <LatestNamkeen />
        </section>

        <section className="max-w-7xl mx-auto px-4 py-8">
          <PopularProduct />
        </section>
        <section className="max-w-7xl mx-auto px-4 py-8">
          <BhajiCarousel/>
        </section>
        
        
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