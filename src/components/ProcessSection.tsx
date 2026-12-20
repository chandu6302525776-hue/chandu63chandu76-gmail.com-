import React from 'react';
import { TEMPLE_PROCESS_STEPS } from '../data/templeData';

export const ProcessSection: React.FC = () => {
  return (
    <section className="py-20 bg-white text-stone-900 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#580C1F] mb-2">
            <span>Canonical Methodology</span>
            <span aria-hidden="true">·</span>
            <span>Agama Tradition</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-stone-900">
            How a Sacred Stone Temple is Built
          </h2>
          <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">
            Constructing a stone temple follows rigorous ancient guidelines documented in the Manasara and Mayamata treatises, ensuring sacred sanctity for centuries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
          {TEMPLE_PROCESS_STEPS.map((step, idx) => (
            <div
              key={idx}
              className="p-5 rounded-lg bg-stone-50 border border-stone-200 flex flex-col justify-between hover:border-[#D4AF37] transition-colors"
            >
              <div>
                <span className="font-display text-2xl font-bold text-[#580C1F] block mb-2">
                  {step.step}
                </span>
                <h3 className="font-display text-base font-bold text-stone-900 mb-2 leading-snug">
                  {step.title}
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
