import React from 'react';
import { Phone, MessageSquare, MapPin, Landmark, ArrowUp } from 'lucide-react';
import { BUILDER_DETAILS, SERVICES } from '../data/templeData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#070D1E] text-stone-300 border-t border-[#D4AF37]/30 pb-20 sm:pb-12 pt-14 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Col 1: Wordmark & Overview */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded bg-[#580C1F] border border-[#D4AF37] flex items-center justify-center text-[#D4AF37]">
                <Landmark className="w-4 h-4" />
              </div>
              <span className="font-display text-base font-bold text-white tracking-tight">
                K. Somasekhar Temple Builder
              </span>
            </div>
            <p className="text-stone-400 leading-relaxed text-xs">
              20 years of dedicated craftsmanship constructing traditional South Indian stone temples, monolithic Yali pillars, Mandapams, and sacred deity sculptures rooted in Agama Shastra.
            </p>
            <div className="text-[11px] text-[#D4AF37]">
              Kuppam Granite Heritage · Master Sthapathi Services
            </div>
          </div>

          {/* Col 2: Services Quick Links */}
          <div className="space-y-3">
            <span className="font-display text-sm font-bold text-white block uppercase tracking-wider">
              Specialized Services
            </span>
            <ul className="space-y-2 text-stone-400">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a href="#services" className="hover:text-[#F3C642] transition-colors">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: SEO Keywords & Locations */}
          <div className="space-y-3">
            <span className="font-display text-sm font-bold text-white block uppercase tracking-wider">
              Service Regions & Stonecraft
            </span>
            <div className="text-stone-400 space-y-2 leading-relaxed">
              <p>
                <strong className="text-stone-300">Quarry Base:</strong> Kuppam, Chittoor District, Andhra Pradesh.
              </p>
              <p>
                <strong className="text-stone-300">Coverage:</strong> Chittoor, Tirupati, Nellore, Bangalore, Kolar, Vellore, Krishnagiri, Dharmapuri, Salem, Chennai, Hyderabad & nationwide.
              </p>
              <p>
                <strong className="text-stone-300">Specialties:</strong> Monolithic Yali Pillars, Garbhagriha, Rajagopuram, Vimana, Kalyana Mandapam, Jeernodharana.
              </p>
            </div>
          </div>

          {/* Col 4: Contact & Consultations */}
          <div className="space-y-3">
            <span className="font-display text-sm font-bold text-white block uppercase tracking-wider">
              Direct Contact
            </span>
            <div className="space-y-2.5">
              <a
                href={`tel:${BUILDER_DETAILS.phone1}`}
                className="flex items-center gap-2 text-[#F3C642] hover:underline font-semibold"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>+91 {BUILDER_DETAILS.phone1}</span>
              </a>
              <a
                href={`tel:${BUILDER_DETAILS.phone2}`}
                className="flex items-center gap-2 text-stone-300 hover:text-white"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>+91 {BUILDER_DETAILS.phone2}</span>
              </a>
              <a
                href={BUILDER_DETAILS.whatsappUrl1}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#25D366] hover:underline"
              >
                <MessageSquare className="w-3.5 h-3.5 fill-current" />
                <span>WhatsApp Consultation</span>
              </a>
              <div className="flex items-start gap-2 text-stone-400 pt-1">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>Kuppam, Andhra Pradesh - 517425</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Quiet legal, SEO, and back-to-top */}
        <div className="pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-stone-500 text-[11px]">
          <div>
            © {new Date().getFullYear()} K. Somasekhar – Temple Builder. All Rights Reserved. Master Stone Temple Architecture.
          </div>

          <div className="flex items-center gap-4">
            <a href="#services" className="hover:text-stone-300">Services</a>
            <span aria-hidden="true">·</span>
            <a href="#gallery" className="hover:text-stone-300">Gallery</a>
            <span aria-hidden="true">·</span>
            <a href="#testimonials" className="hover:text-stone-300">Testimonials</a>
            <span aria-hidden="true">·</span>
            <a href="#estimator" className="hover:text-stone-300">Quotation</a>
            <span aria-hidden="true">·</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-[#D4AF37] hover:text-[#F3C642]"
              aria-label="Scroll back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
