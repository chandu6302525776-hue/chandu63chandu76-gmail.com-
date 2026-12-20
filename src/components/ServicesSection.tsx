import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Hammer, Layers, Sparkles, Columns, RefreshCw, Compass } from 'lucide-react';
import { SERVICES, ServiceItem, BUILDER_DETAILS } from '../data/templeData';

interface ServicesSectionProps {
  onSelectServiceForQuote?: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectServiceForQuote }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'temple-construction': return <Hammer className="w-5 h-5 text-[#D4AF37]" />;
      case 'stone-work': return <Layers className="w-5 h-5 text-[#D4AF37]" />;
      case 'carving-sculpture': return <Sparkles className="w-5 h-5 text-[#D4AF37]" />;
      case 'pillars-mandapam': return <Columns className="w-5 h-5 text-[#D4AF37]" />;
      case 'renovation-restoration': return <RefreshCw className="w-5 h-5 text-[#D4AF37]" />;
      case 'design-shastra-consulting': return <Compass className="w-5 h-5 text-[#D4AF37]" />;
      default: return <Hammer className="w-5 h-5 text-[#D4AF37]" />;
    }
  };

  return (
    <section id="services" className="py-20 bg-[#FAF7F2] text-stone-900 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#580C1F] mb-2">
            <span>Specialized Craftsmanship</span>
            <span aria-hidden="true">·</span>
            <span>20 Years Mastery</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-stone-900">
            Sacred Temple Architecture & Stone Carving Services
          </h2>
          <p className="mt-3 text-base text-stone-600 leading-relaxed">
            Every temple is built as an eternal sacred abode. We manage every phase from quarry stone selection in Kuppam to precision stone chiseling, Agama Vastu layout, and final Kumbhabhishekam readiness.
          </p>
        </div>

        {/* 6 Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <div
              key={service.id}
              className="bg-white rounded-lg border border-stone-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between group"
            >
              <div>
                {/* Image header */}
                <div className="relative h-52 overflow-hidden bg-stone-100">
                  <img
                    src={service.imageUrl}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 bg-[#0B132B]/90 backdrop-blur-sm border border-[#D4AF37]/30 rounded px-2.5 py-1 text-xs font-semibold text-[#F3C642] flex items-center gap-1.5">
                    {getServiceIcon(service.id)}
                    <span>{service.category}</span>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-[11px] text-stone-300 font-mono tracking-widest">
                      0{index + 1}
                    </span>
                    <h3 className="font-display text-lg font-bold text-white leading-snug">
                      {service.title}
                    </h3>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 space-y-4">
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {service.shortDesc}
                  </p>

                  {/* Highlights list */}
                  <ul className="space-y-2 pt-1 border-t border-stone-100 text-xs text-stone-700">
                    {service.highlights.slice(0, 3).map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#580C1F] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Materials */}
                  <div className="pt-2 text-xs text-stone-500">
                    <span className="font-semibold text-stone-700">Materials: </span>
                    <span>{service.materials.join(', ')}</span>
                  </div>
                </div>
              </div>

              {/* Action footer */}
              <div className="p-6 pt-0 mt-auto border-t border-stone-100 flex items-center justify-between gap-3">
                <button
                  onClick={() => setSelectedService(service)}
                  className="text-xs font-semibold text-[#580C1F] hover:text-[#720E29] flex items-center gap-1 py-1"
                >
                  <span>Detailed Specifications</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href={`https://wa.me/919052031056?text=Namaskaram%20Somasekhar%20garu,%20I%20am%20interested%20in%20${encodeURIComponent(service.title)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 text-xs font-semibold text-stone-900 bg-[#D4AF37]/20 hover:bg-[#D4AF37] border border-[#D4AF37]/50 rounded transition-colors whitespace-nowrap"
                >
                  Inquire Now
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for In-depth service details */}
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-stone-200 shadow-2xl p-6 sm:p-8 space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-bold text-[#580C1F] uppercase tracking-wider">
                    {selectedService.category}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-stone-900 mt-1">
                    {selectedService.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedService(null)}
                  className="p-1.5 text-stone-400 hover:text-stone-700 rounded-md bg-stone-100 hover:bg-stone-200"
                  aria-label="Close modal"
                >
                  ✕
                </button>
              </div>

              <div className="h-64 rounded overflow-hidden">
                <img
                  src={selectedService.imageUrl}
                  alt={selectedService.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-4 text-sm text-stone-700 leading-relaxed">
                <p>{selectedService.fullDesc}</p>

                <div className="p-4 bg-stone-50 rounded border border-stone-200 space-y-2">
                  <h4 className="font-bold text-stone-900">Key Architectural Deliverables:</h4>
                  <ul className="space-y-1.5 text-xs">
                    {selectedService.highlights.map((h, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="text-xs text-stone-600">
                  <span className="font-semibold text-stone-900">Standard Sourced Materials: </span>
                  {selectedService.materials.join(' · ')}
                </div>
              </div>

              <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center justify-end gap-3">
                <button
                  onClick={() => setSelectedService(null)}
                  className="px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 rounded"
                >
                  Close
                </button>
                <a
                  href={`https://wa.me/919052031056?text=Namaskaram%20Somasekhar%20garu,%20I%20want%20a%20detailed%20quotation%20for%20${encodeURIComponent(selectedService.title)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 text-xs font-semibold text-stone-950 bg-[#D4AF37] hover:bg-[#F3C642] rounded shadow-sm"
                >
                  Get Quote on WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
