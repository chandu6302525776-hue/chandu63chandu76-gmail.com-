import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { CostEstimator } from './components/CostEstimator';
import { ProcessSection } from './components/ProcessSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { FloatingActionBar } from './components/FloatingActionBar';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedServiceForQuote, setSelectedServiceForQuote] = useState<string>('');

  const handleOpenQuote = () => {
    const el = document.getElementById('estimator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedServiceForQuote(serviceTitle);
    const el = document.getElementById('estimator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1A1E24]">
      {/* 3-Zone Navigation Header */}
      <Navbar onOpenQuote={handleOpenQuote} />

      <main className="flex-grow">
        {/* Hero Section with 20 Yrs Experience & Kuppam Granite focus */}
        <Hero />

        {/* Core Services Bento Grid */}
        <ServicesSection onSelectServiceForQuote={handleSelectService} />

        {/* Gallery Showcase with real user photos & masterwork designs */}
        <GallerySection />

        {/* Why Choose Us & Principles */}
        <WhyChooseUsSection />

        {/* Dedicated Client Testimonials Section */}
        <TestimonialsSection />

        {/* Interactive Temple Cost & Stone Requirements Estimator */}
        <CostEstimator />

        {/* 5-Step Sacred Temple Construction Process */}
        <ProcessSection />

        {/* SEO FAQs */}
        <FaqSection />

        {/* Contact Form & Workshop Details */}
        <ContactSection />
      </main>

      {/* Floating Action Bar for Mobile with WhatsApp & Quick Call */}
      <FloatingActionBar />

      {/* Structured Footer */}
      <Footer />
    </div>
  );
}
