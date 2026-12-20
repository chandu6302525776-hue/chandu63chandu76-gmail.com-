import React from 'react';
import { Phone, MessageSquare, ShieldCheck, MapPin, Award, Hammer, Compass } from 'lucide-react';
import { BUILDER_DETAILS } from '../data/templeData';

export const Hero: React.FC = () => {
  return (
    <section className="relative bg-[#0B132B] text-white overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-[#D4AF37]/25">
      {/* Background Sacred Motif Ambient Gradients */}
      <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-[#D4AF37] via-[#580C1F] to-transparent" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#580C1F]/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Value Proposition & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Trust Kicker: Clean unboxed metadata with bullet separators (anti-slop) */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#F3C642]">
              <span className="flex items-center gap-1.5 text-[#F3C642]">
                <Award className="w-4 h-4 text-[#D4AF37]" />
                20 Years Experience
              </span>
              <span aria-hidden="true" className="text-stone-500">·</span>
              <span className="text-stone-300">Master Sthapathi</span>
              <span aria-hidden="true" className="text-stone-500">·</span>
              <span className="text-[#F3C642]">Agama Shastra Compliant</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold tracking-tight text-[#FAF7F2] leading-tight sm:leading-tight">
              Traditional Stone Temple Construction & Sacred Sculptures
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg text-stone-300 leading-relaxed max-w-2xl">
              Led by <span className="text-[#FAF7F2] font-semibold">K. Somasekhar</span>, we craft monolithic granite temples, carved Yali pillars, Kalyana Mandapams, and sanctum shrines from pure Kuppam granite. Bringing ancient Chola and Vijayanagara architectural grandeur to life with sacred precision.
            </p>

            {/* Key Service Badges Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-xs text-stone-200">
              <div className="p-2.5 rounded bg-[#1C2541]/70 border border-[#D4AF37]/20 flex items-center gap-2">
                <Hammer className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Stone Temples</span>
              </div>
              <div className="p-2.5 rounded bg-[#1C2541]/70 border border-[#D4AF37]/20 flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Yali Pillars</span>
              </div>
              <div className="p-2.5 rounded bg-[#1C2541]/70 border border-[#D4AF37]/20 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Deity Carving</span>
              </div>
              <div className="p-2.5 rounded bg-[#1C2541]/70 border border-[#D4AF37]/20 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Kuppam Granite</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="#estimator"
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-stone-950 bg-[#D4AF37] hover:bg-[#F3C642] rounded shadow-md hover:shadow-lg transition-all text-center whitespace-nowrap"
              >
                Calculate Temple Quotation
              </a>
              <a
                href={BUILDER_DETAILS.whatsappUrl1}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#25D366] hover:bg-[#20ba59] rounded shadow-md transition-all text-center whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                WhatsApp Enquiry
              </a>
            </div>

            {/* Direct Phone Numbers Strip */}
            <div className="pt-3 border-t border-stone-800 flex flex-wrap items-center gap-y-2 gap-x-6 text-sm text-stone-300">
              <span className="text-stone-400">Direct Consultation:</span>
              <a
                href={`tel:${BUILDER_DETAILS.phone1}`}
                className="flex items-center gap-1.5 text-[#F3C642] font-semibold hover:underline"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                {BUILDER_DETAILS.phone1}
              </a>
              <span className="text-stone-600 hidden sm:inline">|</span>
              <a
                href={`tel:${BUILDER_DETAILS.phone2}`}
                className="flex items-center gap-1.5 text-[#F3C642] font-semibold hover:underline"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                {BUILDER_DETAILS.phone2}
              </a>
            </div>
          </div>

          {/* Right Column: Hero Visual Asset & Featured Work Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative rounded-lg overflow-hidden border-2 border-[#D4AF37]/40 shadow-2xl bg-stone-900 group">
              <img
                src="/src/assets/images/hero_rajagopuram_stone_temple_1792943604515.jpg"
                alt="Traditional South Indian Dravidian Stone Temple with Rajagopuram and Mukha Mandapam"
                className="w-full h-80 sm:h-96 object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/30 to-transparent pointer-events-none" />
              
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[11px] text-[#F3C642] uppercase tracking-wider font-semibold">
                  Temple Architecture & Sthapathi Craft
                </span>
                <p className="font-display text-lg text-white font-bold leading-tight mt-0.5">
                  Handcrafted Stone Mandapams & Shrines
                </p>
                <p className="text-xs text-stone-300 mt-1">
                  Kuppam Workshop · Serving AP, TN, Karnataka & across India
                </p>
              </div>
            </div>

            {/* Quick 2-Thumbnail Project Callouts */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-3 p-2.5 rounded bg-[#1C2541]/80 border border-[#D4AF37]/25">
                <img
                  src="/assets/aistudio/IMG-20261025-WA0005_3a627f0d.jpg"
                  alt="Carved Stone Yali Pillars"
                  className="w-14 h-14 rounded object-cover border border-[#D4AF37]/30 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#F3C642] truncate">Yali Lion Pillars</p>
                  <p className="text-[11px] text-stone-300">Monolithic Granite</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-2.5 rounded bg-[#1C2541]/80 border border-[#D4AF37]/25">
                <img
                  src="/assets/aistudio/IMG-20261025-WA0042_a452b2bd.jpg"
                  alt="Temple Sanctum & Vimana"
                  className="w-14 h-14 rounded object-cover border border-[#D4AF37]/30 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#F3C642] truncate">Sanctum Vimana</p>
                  <p className="text-[11px] text-stone-300">Carved Base Wall</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width Metric Strip below hero */}
        <div className="mt-12 pt-8 border-t border-stone-800 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="font-display text-3xl sm:text-4xl font-bold text-[#D4AF37] tabular-nums">20+</div>
            <p className="text-xs text-stone-400 mt-1 uppercase tracking-wider">Years of Experience</p>
          </div>
          <div>
            <div className="font-display text-3xl sm:text-4xl font-bold text-[#FAF7F2] tabular-nums">150+</div>
            <p className="text-xs text-stone-400 mt-1 uppercase tracking-wider">Temples & Shrines Built</p>
          </div>
          <div>
            <div className="font-display text-3xl sm:text-4xl font-bold text-[#D4AF37] tabular-nums">100%</div>
            <p className="text-xs text-stone-400 mt-1 uppercase tracking-wider">Agama Shastra Accuracy</p>
          </div>
          <div>
            <div className="font-display text-3xl sm:text-4xl font-bold text-[#FAF7F2] tabular-nums">Kuppam</div>
            <p className="text-xs text-stone-400 mt-1 uppercase tracking-wider">Granite Heritage Hub</p>
          </div>
        </div>
      </div>
    </section>
  );
};
