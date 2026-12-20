import React, { useState } from 'react';
import { Phone, MessageSquare, MapPin, Mail, Clock, Send, CheckCircle2, ShieldCheck } from 'lucide-react';
import { BUILDER_DETAILS } from '../data/templeData';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    serviceType: 'Temple Construction',
    templeDeity: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  const getCustomWhatsAppLink = () => {
    const text = `Namaskaram Somasekhar garu,
I would like to enquire about temple construction work:
- Name: ${formData.name || 'Temple Trustee'}
- Phone: ${formData.phone || 'Not specified'}
- Location: ${formData.location || 'Kuppam / South India'}
- Work Required: ${formData.serviceType}
${formData.templeDeity ? `- Presiding Deity: ${formData.templeDeity}` : ''}
${formData.message ? `- Project Details: ${formData.message}` : ''}

Please let me know when we can discuss the blueprints and quotation.`;

    return `https://wa.me/919052031056?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="contact" className="py-20 bg-[#0B132B] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F3C642] mb-2">
            <span>Direct Sthapathi Consultation</span>
            <span aria-hidden="true">·</span>
            <span>Kuppam Workshop</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#FAF7F2]">
            Contact K. Somasekhar for Temple Quotation & Site Visits
          </h2>
          <p className="mt-3 text-stone-300 text-sm sm:text-base leading-relaxed">
            Whether you are commissioning a new stone Garbhagriha, monolithic Yali pillars, or seeking restoration guidance for an ancient temple, our master builders are available for direct consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Phone / WhatsApp / Location Details */}
          <div className="lg:col-span-5 space-y-6">
            {/* Quick Contact Cards */}
            <div className="p-6 rounded-lg bg-[#111D42] border border-[#D4AF37]/30 space-y-5">
              <h3 className="font-display text-lg font-bold text-[#F3C642] border-b border-stone-800 pb-3">
                Direct Contact Channels
              </h3>

              {/* Phone 1 */}
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded bg-[#580C1F] text-[#D4AF37] border border-[#D4AF37]/30 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-stone-400 block">Primary Mobile & Direct Call</span>
                  <a
                    href={`tel:${BUILDER_DETAILS.phone1}`}
                    className="font-display text-xl font-bold text-white hover:text-[#F3C642] transition-colors"
                  >
                    +91 {BUILDER_DETAILS.phone1}
                  </a>
                  <p className="text-[11px] text-stone-400">K. Somasekhar (Master Builder)</p>
                </div>
              </div>

              {/* Phone 2 */}
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded bg-[#1C2541] text-[#D4AF37] border border-stone-700 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-stone-400 block">Secondary / Site Enquiries</span>
                  <a
                    href={`tel:${BUILDER_DETAILS.phone2}`}
                    className="font-display text-lg font-bold text-white hover:text-[#F3C642] transition-colors"
                  >
                    +91 {BUILDER_DETAILS.phone2}
                  </a>
                  <p className="text-[11px] text-stone-400">Workshop & Logistics Desk</p>
                </div>
              </div>

              {/* WhatsApp Quick Trigger */}
              <div className="pt-2">
                <a
                  href={BUILDER_DETAILS.whatsappUrl1}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold rounded text-sm transition-colors shadow"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>Chat on WhatsApp (Instant Response)</span>
                </a>
              </div>
            </div>

            {/* Location & Workshop info */}
            <div className="p-6 rounded-lg bg-[#111D42] border border-stone-800 space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white text-sm block">Workshop & Quarry Yard:</span>
                  <p className="text-stone-300 mt-1">
                    {BUILDER_DETAILS.location}
                  </p>
                  <p className="text-stone-400 mt-1 text-[11px]">
                    Located at the strategic tri-state tri-junction of Andhra Pradesh, Tamil Nadu, and Karnataka. Easy transport access to Chennai, Bangalore, and Tirupati.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-2 border-t border-stone-800/80">
                <Clock className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Consultation Hours:</span>
                  <p className="text-stone-300">{BUILDER_DETAILS.workingHours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-2 border-t border-stone-800/80">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Areas Undertaken:</span>
                  <p className="text-stone-300">{BUILDER_DETAILS.serviceAreas}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Quotation / Contact Form */}
          <div className="lg:col-span-7 bg-white text-stone-900 p-6 sm:p-8 rounded-lg border border-stone-300 shadow-xl">
            <div className="border-b border-stone-200 pb-4 mb-6">
              <h3 className="font-display text-xl font-bold text-stone-900">
                Request Detailed Quotation & Site Visit
              </h3>
              <p className="text-xs text-stone-600 mt-1">
                Fill in your temple project requirements. We calculate stone requirements and respond within 24 hours.
              </p>
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. S. Ramachandra Murthy"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:border-[#580C1F]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="e.g. 9876543210"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:border-[#580C1F]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                      Temple Location / Village / City *
                    </label>
                    <input
                      type="text"
                      name="location"
                      required
                      placeholder="e.g. Kuppam, Chittoor, Tirupati, Bangalore"
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:border-[#580C1F]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                      Scope of Work *
                    </label>
                    <select
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleChange}
                      className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded text-xs text-stone-900 focus:outline-none focus:border-[#580C1F]"
                    >
                      <option value="Temple Construction">Complete Temple Construction</option>
                      <option value="Garbhagriha Sanctum">Garbhagriha / Sanctum Stone Work</option>
                      <option value="Pillars & Mandapam">Pillars & Kalyana Mandapam</option>
                      <option value="Carving & Deity Idols">Carving & Deity Vigrahas</option>
                      <option value="Renovation & Jeernodharana">Renovation & Jeernodharana</option>
                      <option value="Kuppam Stone Supply">Quarry Stone Supply</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                    Presiding Deity (e.g. Shiva, Venkateswara, Hanuman, Ammavaru)
                  </label>
                  <input
                    type="text"
                    name="templeDeity"
                    placeholder="e.g. Sri Prasanna Venkateswara Swamy"
                    value={formData.templeDeity}
                    onChange={handleChange}
                    className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:border-[#580C1F]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                    Dimensions, Requirements or Questions
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="Please specify approx temple area, pillar count, timeline or any special Vastu requirements..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:border-[#580C1F]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto px-6 py-3 bg-[#580C1F] hover:bg-[#720E29] text-white font-semibold rounded text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{loading ? 'Submitting...' : 'Submit Quotation Request'}</span>
                  </button>

                  <a
                    href={getCustomWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-5 py-3 bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold rounded text-xs transition-colors flex items-center justify-center gap-1.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5 fill-current" />
                    <span>Send via WhatsApp Instead</span>
                  </a>
                </div>
              </form>
            ) : (
              <div className="p-8 text-center space-y-4">
                <div className="w-12 h-12 bg-green-100 text-green-700 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="font-display text-xl font-bold text-stone-900">
                  Thank You, {formData.name || 'Respected Patron'}!
                </h4>
                <p className="text-sm text-stone-600 max-w-md mx-auto">
                  Your temple inquiry for <strong className="text-stone-900">{formData.serviceType}</strong> at {formData.location || 'your site'} has been registered. K. Somasekhar will contact you at <strong className="text-stone-900">{formData.phone}</strong>.
                </p>
                <div className="pt-3">
                  <a
                    href={getCustomWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366] text-white rounded font-semibold text-xs shadow hover:bg-[#20ba59]"
                  >
                    <MessageSquare className="w-4 h-4 fill-current" />
                    <span>Follow Up on WhatsApp Now</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
