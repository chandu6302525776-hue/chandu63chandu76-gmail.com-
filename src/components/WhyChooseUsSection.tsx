import React from 'react';
import { Award, Compass, Mountain, Users, Shield, Clock, Star, Quote } from 'lucide-react';
import { WHY_CHOOSE_US, TESTIMONIALS } from '../data/templeData';

export const WhyChooseUsSection: React.FC = () => {
  const icons = [
    <Award className="w-5 h-5 text-[#D4AF37]" />,
    <Compass className="w-5 h-5 text-[#D4AF37]" />,
    <Mountain className="w-5 h-5 text-[#D4AF37]" />,
    <Users className="w-5 h-5 text-[#D4AF37]" />,
    <Shield className="w-5 h-5 text-[#D4AF37]" />,
    <Clock className="w-5 h-5 text-[#D4AF37]" />
  ];

  return (
    <section id="why-us" className="py-20 bg-[#0B132B] text-white border-b border-[#D4AF37]/25 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F3C642] mb-2">
            <span>20 Years of Sacred Excellence</span>
            <span aria-hidden="true">·</span>
            <span>Kuppam Heritage</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#FAF7F2]">
            Why Temple Trusts & Devotees Entrust Their Sacred Visions to Us
          </h2>
          <p className="mt-3 text-stone-300 text-base leading-relaxed">
            Building a stone temple is not merely masonry—it is an eternal spiritual act governed by Agama texts, pure stone acoustics, and generational sculptors.
          </p>
        </div>

        {/* 6 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {WHY_CHOOSE_US.map((item, index) => (
            <div
              key={index}
              className="p-6 rounded-lg bg-[#111D42]/80 border border-[#D4AF37]/25 hover:border-[#D4AF37]/60 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded bg-[#580C1F] border border-[#D4AF37]/40 flex items-center justify-center mb-4 shadow-sm">
                  {icons[index % icons.length]}
                </div>
                <div className="text-[11px] font-mono text-[#D4AF37] mb-1">
                  PRINCIPLE 0{index + 1}
                </div>
                <h3 className="font-display text-lg font-bold text-[#FAF7F2] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Endorsement Callout Strip */}
        <div className="pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] block mb-1">
              Endorsed by 50+ Temple Trusts
            </span>
            <p className="text-sm text-stone-300 max-w-xl">
              From village Gramadevata shrines to multi-acre pilgrimage complexes, managing trustees trust K. Somasekhar for unwavering devotion and stone longevity.
            </p>
          </div>

          <a
            href="#testimonials"
            className="px-5 py-2.5 text-xs font-semibold text-stone-900 bg-[#D4AF37] hover:bg-[#F3C642] rounded transition-colors whitespace-nowrap shrink-0 shadow-sm"
          >
            Read All Client Testimonials & Photos
          </a>
        </div>
      </div>
    </section>
  );
};
