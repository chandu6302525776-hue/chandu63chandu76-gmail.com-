import React, { useState } from 'react';
import { Star, Quote, MapPin, CheckCircle, Calendar, Landmark, MessageSquare } from 'lucide-react';
import { TESTIMONIALS, Testimonial, BUILDER_DETAILS } from '../data/templeData';

export const TestimonialsSection: React.FC = () => {
  const [selectedState, setSelectedState] = useState<string>('all');
  const [activePhotoModal, setActivePhotoModal] = useState<Testimonial | null>(null);

  const states = [
    { key: 'all', label: 'All Regions', count: TESTIMONIALS.length },
    { key: 'Andhra Pradesh', label: 'Andhra Pradesh', count: TESTIMONIALS.filter(t => t.state === 'Andhra Pradesh').length },
    { key: 'Tamil Nadu', label: 'Tamil Nadu', count: TESTIMONIALS.filter(t => t.state === 'Tamil Nadu').length },
    { key: 'Karnataka', label: 'Karnataka', count: TESTIMONIALS.filter(t => t.state === 'Karnataka').length },
  ];

  const filteredTestimonials = selectedState === 'all'
    ? TESTIMONIALS
    : TESTIMONIALS.filter(t => t.state === selectedState);

  return (
    <section id="testimonials" className="py-20 bg-[#FAF7F2] text-stone-900 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#580C1F] mb-2">
              <span>Client & Trustee Testimonials</span>
              <span aria-hidden="true">·</span>
              <span>20 Years of Devotional Trust</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-stone-900">
              What Temple Trustees & Patrons Say About Our Craft
            </h2>
            <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">
              Read authentic feedback from managing trustees, hereditary Sthapathis, and temple committee presidents across Andhra Pradesh, Tamil Nadu, and Karnataka where K. Somasekhar has delivered sacred stone architecture.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-stone-600 bg-white border border-stone-300 px-4 py-2.5 rounded shadow-sm shrink-0">
            <div className="flex text-[#F3C642]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
              ))}
            </div>
            <span className="font-bold text-stone-900">4.9 / 5.0</span>
            <span className="text-stone-400">·</span>
            <span>50+ Temple Trust Endorsements</span>
          </div>
        </div>

        {/* Region Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-2 border-b border-stone-200">
          <span className="text-xs text-stone-500 mr-2 font-medium">Filter by Temple Location:</span>
          {states.map((st) => (
            <button
              key={st.key}
              onClick={() => setSelectedState(st.key)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                selectedState === st.key
                  ? 'bg-[#580C1F] text-white shadow-sm'
                  : 'bg-white text-stone-700 border border-stone-300 hover:bg-stone-100'
              }`}
            >
              {st.label} ({st.count})
            </button>
          ))}
        </div>

        {/* Testimonials 2-Column / 3-Column Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTestimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg border border-stone-300 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              {/* Card Header & Temple Photo Banner */}
              <div>
                <div
                  className="relative h-44 overflow-hidden bg-stone-100 cursor-pointer group"
                  onClick={() => setActivePhotoModal(item)}
                  title="Click to view temple project photo"
                >
                  <img
                    src={item.templePhotoUrl}
                    alt={item.templeName}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent" />
                  
                  {/* Quiet location tag */}
                  <div className="absolute top-2.5 left-2.5 bg-[#0B132B]/85 backdrop-blur-sm text-[#F3C642] text-[11px] font-semibold px-2 py-0.5 rounded border border-[#D4AF37]/30 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#D4AF37]" />
                    <span>{item.state}</span>
                  </div>

                  {/* Temple Name on image */}
                  <div className="absolute bottom-2.5 left-3 right-3 text-white">
                    <p className="text-[11px] text-[#F3C642] font-semibold uppercase tracking-wider">
                      {item.projectCompleted}
                    </p>
                    <p className="font-display text-sm font-bold truncate">
                      {item.templeName}
                    </p>
                  </div>
                </div>

                {/* Card Content & Quote */}
                <div className="p-6 space-y-4">
                  {/* Star Rating & Year */}
                  <div className="flex items-center justify-between">
                    <div className="flex text-[#D4AF37]">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-[11px] text-stone-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-stone-400" />
                      <span>Consecrated {item.year}</span>
                    </span>
                  </div>

                  {/* Quote Text */}
                  <div className="relative">
                    <Quote className="w-5 h-5 text-[#580C1F]/20 absolute -top-1 -left-1" />
                    <p className="text-xs sm:text-sm text-stone-700 italic leading-relaxed pt-2 pl-4">
                      "{item.comment}"
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Footer: Client Info & Location */}
              <div className="p-6 pt-0 mt-auto border-t border-stone-100 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  {/* Monogram avatar */}
                  <div className="w-10 h-10 rounded-full bg-[#580C1F] text-[#F3C642] font-bold text-xs flex items-center justify-center shrink-0 border border-[#D4AF37]/50">
                    {item.name.split(' ').slice(0, 2).map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="font-display text-xs font-bold text-stone-900 leading-snug">
                      {item.name}
                    </h4>
                    <p className="text-[11px] text-[#580C1F] font-medium leading-tight">
                      {item.designation}
                    </p>
                    <p className="text-[10px] text-stone-500 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-2.5 h-2.5 text-stone-400 shrink-0" />
                      <span>{item.location}</span>
                    </p>
                  </div>
                </div>

                {/* Verified badge */}
                <div className="text-right shrink-0" title="Verified Temple Project">
                  <span className="inline-flex items-center gap-1 text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                    <CheckCircle className="w-3 h-3 text-emerald-600" />
                    <span>Verified</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Reference Callout Strip */}
        <div className="mt-14 p-6 rounded-lg bg-stone-100 border border-stone-300 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded bg-[#0B132B] text-[#D4AF37] flex items-center justify-center shrink-0 border border-[#D4AF37]/40">
              <Landmark className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display text-sm sm:text-base font-bold text-stone-900">
                Would you like to speak directly with our client temple trustees?
              </h3>
              <p className="text-xs text-stone-600 mt-0.5">
                We gladly provide contact numbers of managing trustees and temple committees so you can inspect our stone quality and work ethics firsthand.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={`https://wa.me/919052031056?text=Namaskaram%20Somasekhar%20garu,%20I%20would%20like%20to%20request%20client%20temple%20references%20in%20my%20district.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#580C1F] hover:bg-[#720E29] text-white text-xs font-semibold rounded shadow-sm transition-colors whitespace-nowrap"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-current" />
              <span>Request Trust References</span>
            </a>
          </div>
        </div>

        {/* Modal for viewing the specific project photo */}
        {activePhotoModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-lg max-w-2xl w-full border border-stone-300 shadow-2xl p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-bold text-[#580C1F] uppercase tracking-wider">
                    {activePhotoModal.projectCompleted}
                  </span>
                  <h3 className="font-display text-xl font-bold text-stone-900">
                    {activePhotoModal.templeName}
                  </h3>
                  <p className="text-xs text-stone-500">{activePhotoModal.location}</p>
                </div>
                <button
                  onClick={() => setActivePhotoModal(null)}
                  className="p-1.5 text-stone-500 hover:text-stone-900 bg-stone-100 rounded text-sm font-bold"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>

              <div className="h-72 rounded overflow-hidden bg-stone-900">
                <img
                  src={activePhotoModal.templePhotoUrl}
                  alt={activePhotoModal.templeName}
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-4 bg-stone-50 rounded border border-stone-200">
                <p className="text-xs text-stone-700 italic">
                  "{activePhotoModal.comment}"
                </p>
                <p className="text-xs font-bold text-stone-900 mt-2">
                  — {activePhotoModal.name}, {activePhotoModal.designation}
                </p>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => setActivePhotoModal(null)}
                  className="px-4 py-2 text-xs font-semibold text-stone-600 hover:bg-stone-100 rounded"
                >
                  Close
                </button>
                <a
                  href={`https://wa.me/919052031056?text=Namaskaram%20Somasekhar%20garu,%20I%20saw%20the%20work%20for%20${encodeURIComponent(activePhotoModal.templeName)}%20and%20want%20to%20know%20more.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#25D366] hover:bg-[#20ba59] rounded"
                >
                  Inquire on WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
