import React from 'react';
import { Phone, MessageSquare, Calculator } from 'lucide-react';
import { BUILDER_DETAILS } from '../data/templeData';

export const FloatingActionBar: React.FC = () => {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 bg-[#0B132B]/95 backdrop-blur-md border-t border-[#D4AF37]/40 px-3 py-2 sm:hidden shadow-2xl">
      <div className="grid grid-cols-3 gap-2 items-center">
        {/* Call primary */}
        <a
          href={`tel:${BUILDER_DETAILS.phone1}`}
          className="flex flex-col items-center justify-center py-1.5 px-2 bg-[#D4AF37] text-stone-950 font-bold rounded text-[11px] leading-tight active:scale-95 transition-transform"
        >
          <Phone className="w-3.5 h-3.5 mb-0.5" />
          <span>Call Now</span>
        </a>

        {/* WhatsApp */}
        <a
          href={BUILDER_DETAILS.whatsappUrl1}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1.5 px-2 bg-[#25D366] text-white font-bold rounded text-[11px] leading-tight active:scale-95 transition-transform"
        >
          <MessageSquare className="w-3.5 h-3.5 fill-current mb-0.5" />
          <span>WhatsApp</span>
        </a>

        {/* Estimate Quote */}
        <a
          href="#estimator"
          className="flex flex-col items-center justify-center py-1.5 px-2 bg-[#580C1F] text-[#F3C642] border border-[#D4AF37]/50 font-bold rounded text-[11px] leading-tight active:scale-95 transition-transform"
        >
          <Calculator className="w-3.5 h-3.5 mb-0.5 text-[#D4AF37]" />
          <span>Get Quote</span>
        </a>
      </div>
    </div>
  );
};
