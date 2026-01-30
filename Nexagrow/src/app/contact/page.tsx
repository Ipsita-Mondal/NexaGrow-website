'use client';

import React from 'react';
import { Phone, Mail, MapPin, Clock, Leaf, Shield, Award } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { EnquiryForm } from '@/components/EnquiryForm';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 pt-24 pb-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <Leaf className="w-8 h-8 text-green-600" />
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Contact Us
            </h1>
            <Leaf className="w-8 h-8 text-green-600" />
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get in touch with NexaGrow. We're here to help you with all your organic product needs.
          </p>
        </div>

        {/* Contact Information Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Visit Us</h3>
            <p className="text-gray-600 leading-relaxed">
              NEXA GROW FARMER PRODUCER COMPANY LIMITED<br />
              C/O Shesh Nath Mishr, House No. 55<br />
              Kanewra, Manda, Meja<br />
              Allahabad- 212104, Uttar Pradesh
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <Phone className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Call Us</h3>
            <p className="text-gray-600">
              Contact us for inquiries about our organic products and services.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <Mail className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Company Details</h3>
            <p className="text-gray-600 text-sm">
              <strong>CIN:</strong> U01111UP2026PTC241871<br />
              <strong>PAN:</strong> AALCN2397K
            </p>
          </div>
        </div>

        {/* Certifications */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 mb-12 text-white">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold mb-4">Trusted & Certified</h2>
            <p className="text-green-100">Your trust is our most precious ingredient</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 text-center">
              <Shield className="w-10 h-10 mx-auto mb-3" />
              <h3 className="text-xl font-bold mb-2">FSSAI Certified</h3>
              <p className="text-green-100">10852006000031</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 text-center">
              <Award className="w-10 h-10 mx-auto mb-3" />
              <h3 className="text-xl font-bold mb-2">GST Registered</h3>
              <p className="text-green-100">06EWFPB8259H1ZD</p>
            </div>
          </div>
        </div>

        {/* Enquiry Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <EnquiryForm />
        </div>
      </div>
    </div>
  );
}
