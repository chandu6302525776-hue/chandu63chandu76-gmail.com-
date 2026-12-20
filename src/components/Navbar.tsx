import React, { useState } from 'react';
import { Phone, MessageSquare, Menu, X, Landmark } from 'lucide-react';
import { BUILDER_DETAILS } from '../data/templeData';

interface NavbarProps {
  onOpenQuote: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuote }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#0B132B]/95 backdrop-blur-md border-b border-[#D4AF37]/30 text-white">
      {/* Top sacred banner */}
      <div className="bg-[#580C1F] text-[#F3C642] px-4 py-1 text-xs text-center border-b border-[#D4AF37]/20 flex items-center justify-center gap-3">
        <span className="hidden sm:inline">🕉️ శ్రీ స్వస్తిక్ శిల్ప కళానిలయం</span>
        <span>20 Years Experience in Agama Shastra Stone Temple Construction & Carving</span>
        <span className="hidden md:inline">· Location: Kuppam, AP</span>
      </div>

      {/* Main Top Bar: Strict 3-zone contract */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark (Single element) */}
        <a href="#" className="flex items-center gap-3 whitespace-nowrap shrink-0 group">
          <div className="w-10 h-10 rounded-sm bg-[#580C1F] border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] shadow-sm">
            <Landmark className="w-5 h-5 text-[#D4AF37]" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#FAF7F2] group-hover:text-[#F3C642] transition-colors">
              K. Somasekhar Temple Builder
            </span>
            <span className="text-[11px] text-[#D4AF37] tracking-wider uppercase">
              Master Stone Architect · Kuppam
            </span>
          </div>
        </a>

        {/* Zone 2: 4–5 concise single-line nav links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-stone-300">
          <a href="#services" className="hover:text-[#F3C642] transition-colors whitespace-nowrap shrink-0">
            Services
          </a>
          <a href="#gallery" className="hover:text-[#F3C642] transition-colors whitespace-nowrap shrink-0">
            Gallery
          </a>
          <a href="#why-us" className="hover:text-[#F3C642] transition-colors whitespace-nowrap shrink-0">
            Why Us
          </a>
          <a href="#testimonials" className="hover:text-[#F3C642] transition-colors whitespace-nowrap shrink-0">
            Testimonials
          </a>
          <a href="#estimator" className="hover:text-[#F3C642] transition-colors whitespace-nowrap shrink-0">
            Cost Estimator
          </a>
          <a href="#contact" className="hover:text-[#F3C642] transition-colors whitespace-nowrap shrink-0">
            Contact
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <a
            href={BUILDER_DETAILS.whatsappUrl1}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#1C2541] bg-[#25D366] hover:bg-[#20ba59] rounded transition-colors whitespace-nowrap shrink-0"
            title="Chat on WhatsApp"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>WhatsApp</span>
          </a>
          <a
            href={`tel:${BUILDER_DETAILS.phone1}`}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-stone-900 bg-[#D4AF37] hover:bg-[#F3C642] rounded transition-colors shadow-sm whitespace-nowrap shrink-0"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call 9052031056</span>
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-stone-300 hover:text-white"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B132B] border-b border-[#D4AF37]/30 px-6 py-5 space-y-4">
          <nav className="flex flex-col space-y-3 text-base text-stone-200">
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-[#F3C642] transition-colors"
            >
              Services & Specialties
            </a>
            <a
              href="#gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-[#F3C642] transition-colors"
            >
              Project Gallery (9 Works)
            </a>
            <a
              href="#why-us"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-[#F3C642] transition-colors"
            >
              Why Choose Us (20 Yrs)
            </a>
            <a
              href="#testimonials"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-[#F3C642] transition-colors"
            >
              Client Testimonials & Reviews
            </a>
            <a
              href="#estimator"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-[#F3C642] transition-colors"
            >
              Cost & Stone Estimator
            </a>
            <a
              href="#faqs"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-[#F3C642] transition-colors"
            >
              Frequently Asked Questions
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-[#F3C642] transition-colors"
            >
              Contact & Location (Kuppam)
            </a>
          </nav>

          <div className="pt-3 border-t border-stone-800 flex flex-col gap-2">
            <a
              href={`tel:${BUILDER_DETAILS.phone1}`}
              className="flex items-center justify-center gap-2 w-full py-2.5 bg-[#D4AF37] text-stone-900 font-semibold rounded text-sm"
            >
              <Phone className="w-4 h-4" />
              <span>Call Primary: 9052031056</span>
            </a>
            <a
              href={`tel:${BUILDER_DETAILS.phone2}`}
              className="flex items-center justify-center gap-2 w-full py-2.5 bg-[#580C1F] text-stone-100 font-semibold rounded text-sm border border-[#D4AF37]/40"
            >
              <Phone className="w-4 h-4" />
              <span>Call Secondary: 6302525776</span>
            </a>
            <a
              href={BUILDER_DETAILS.whatsappUrl1}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2.5 bg-[#25D366] text-stone-950 font-semibold rounded text-sm"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>Chat with Somasekhar on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
