import React, { useState, useId } from 'react';
import { Calculator, MessageSquare, CheckCircle, ArrowRight, ShieldCheck, Info } from 'lucide-react';
import { BUILDER_DETAILS } from '../data/templeData';

export const CostEstimator: React.FC = () => {
  const [projectType, setProjectType] = useState<string>('full-temple');
  const [approxArea, setApproxArea] = useState<number>(350);
  const [stoneType, setStoneType] = useState<string>('kuppam-grey');
  const [pillarStyle, setPillarStyle] = useState<string>('yali-carved');
  const [vimanaTiers, setVimanaTiers] = useState<string>('3-tier');
  const [includeDeities, setIncludeDeities] = useState<boolean>(true);

  // Form state for immediate quotation submission
  const [trusteeName, setTrusteeName] = useState('');
  const [trusteePhone, setTrusteePhone] = useState('');
  const [templeLocation, setTempleLocation] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Accessible IDs
  const areaRangeId = useId();
  const areaNumberId = useId();

  // Price & Timeline calculation logic
  const calculateEstimates = () => {
    let baseRatePerSqFt = 3200; // base rate in INR

    if (projectType === 'garbhagriha') baseRatePerSqFt = 3800;
    if (projectType === 'mandapam') baseRatePerSqFt = 2900;
    if (projectType === 'carvings-only') baseRatePerSqFt = 2200;
    if (projectType === 'restoration') baseRatePerSqFt = 2400;

    // Stone type multiplier
    let stoneMultiplier = 1.0;
    if (stoneType === 'krishna-shila') stoneMultiplier = 1.25; // Black dolerite/granite
    if (stoneType === 'sandstone') stoneMultiplier = 1.15;

    // Pillar style add-on
    let pillarAddon = 0;
    if (pillarStyle === 'classical-carved') pillarAddon = 300 * approxArea;
    if (pillarStyle === 'yali-carved') pillarAddon = 700 * approxArea;

    // Vimana tiers add-on
    let vimanaCost = 150000;
    if (vimanaTiers === '3-tier') vimanaCost = 350000;
    if (vimanaTiers === '5-tier') vimanaCost = 750000;
    if (projectType === 'mandapam' || projectType === 'carvings-only') vimanaCost = 0;

    // Deity carvings add-on
    const deityCost = includeDeities ? 120000 : 0;

    const subtotal = (approxArea * baseRatePerSqFt * stoneMultiplier) + pillarAddon + vimanaCost + deityCost;
    const minBudget = Math.round(subtotal * 0.9 / 10000) * 10000;
    const maxBudget = Math.round(subtotal * 1.15 / 10000) * 10000;

    // Duration calculation
    let months = Math.max(3, Math.ceil(approxArea / 100) + (pillarStyle === 'yali-carved' ? 2 : 0) + (vimanaTiers === '5-tier' ? 3 : 0));
    if (projectType === 'carvings-only') months = 2;

    // Stone tons approx
    const stoneTonnage = Math.round(approxArea * 0.45);

    return {
      minBudget,
      maxBudget,
      months,
      stoneTonnage,
    };
  };

  const estimate = calculateEstimates();

  const formatCurrency = (val: number) => {
    return '₹' + val.toLocaleString('en-IN');
  };

  const getWhatsAppMessage = () => {
    const text = `Namaskaram Somasekhar garu,
I calculated a preliminary estimate on your website:
- Project Type: ${projectType}
- Built-up Area: ~${approxArea} sq ft
- Stone Type: ${stoneType}
- Pillar Style: ${pillarStyle}
- Vimana: ${vimanaTiers}
- Deity Carvings: ${includeDeities ? 'Yes' : 'No'}
- Estimated Range: ${formatCurrency(estimate.minBudget)} - ${formatCurrency(estimate.maxBudget)}
${trusteeName ? `- Name: ${trusteeName}` : ''}
${templeLocation ? `- Location: ${templeLocation}` : ''}

Please share a detailed itemized quotation and schedule a site visit.`;

    return encodeURIComponent(text);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <section id="estimator" className="py-20 bg-[#FAF7F2] text-stone-900 border-b border-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#580C1F] mb-2">
            <span>Transparent Quotation Calculator</span>
            <span aria-hidden="true">·</span>
            <span>Vastu Dimensions</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-stone-900">
            Interactive Temple Cost & Stone Requirements Estimator
          </h2>
          <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">
            Configure your temple specifications to generate an instant preliminary budget and construction timeframe. Then send the exact configuration directly to K. Somasekhar for canonical review.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Selectors */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-lg border border-stone-300 shadow-sm space-y-6">
            {/* Step 1: Project Type */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                1. Select Temple Project Scope
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'full-temple', label: 'Complete Stone Temple' },
                  { id: 'garbhagriha', label: 'Garbhagriha Sanctum' },
                  { id: 'mandapam', label: 'Kalyana / Mukha Mandapam' },
                  { id: 'carvings-only', label: 'Deity Vigrahas & Carvings' },
                  { id: 'restoration', label: 'Jeernodharana / Restoration' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setProjectType(item.id)}
                    className={`p-3 text-left text-xs font-semibold rounded border transition-colors ${
                      projectType === item.id
                        ? 'border-[#580C1F] bg-[#580C1F] text-white shadow-sm'
                        : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Approximate Plinth Area */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor={areaRangeId} className="text-xs font-bold uppercase tracking-wider text-stone-700">
                  2. Footprint / Plinth Area
                </label>
                <span className="font-display font-bold text-stone-900 text-base tabular-nums">
                  {approxArea} Sq Ft
                </span>
              </div>
              <input
                id={areaRangeId}
                type="range"
                min="100"
                max="2000"
                step="50"
                value={approxArea}
                aria-label="Temple plinth area in square feet"
                onChange={(e) => setApproxArea(Number(e.target.value))}
                className="w-full accent-[#580C1F] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-stone-400 mt-1">
                <span>Small Shrine (100 sq ft)</span>
                <span>Medium Temple (600 sq ft)</span>
                <span>Grand Mandapam (2000 sq ft)</span>
              </div>
            </div>

            {/* Step 3: Stone Material Choice */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                3. Primary Stone Selection (Quarried in Kuppam)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'kuppam-grey', title: 'Kuppam Grey Granite', note: 'Dense, durable, weather-proof' },
                  { id: 'krishna-shila', title: 'Krishna Shila Black Stone', note: 'Traditional sanctum dark stone' },
                  { id: 'sandstone', title: 'Carved Sandstone', note: 'Warm architectural finish' },
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setStoneType(s.id)}
                    className={`p-3 text-left rounded border transition-colors ${
                      stoneType === s.id
                        ? 'border-[#580C1F] bg-[#580C1F]/5 ring-1 ring-[#580C1F]'
                        : 'border-stone-200 bg-white hover:bg-stone-50'
                    }`}
                  >
                    <p className={`text-xs font-bold ${stoneType === s.id ? 'text-[#580C1F]' : 'text-stone-900'}`}>
                      {s.title}
                    </p>
                    <p className="text-[11px] text-stone-500 mt-0.5">{s.note}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Pillar Architectural Complexity */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                4. Pillar & Column Style
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'plain-dressed', title: 'Fine Chiseled Dressed', note: 'Classical clean geometric lines' },
                  { id: 'classical-carved', title: 'Lotus & Octagonal Carved', note: 'Carved brackets & floral motifs' },
                  { id: 'yali-carved', title: 'Monolithic Yali Pillars', note: 'Sculpted guardian lion rider' },
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPillarStyle(p.id)}
                    className={`p-3 text-left rounded border transition-colors ${
                      pillarStyle === p.id
                        ? 'border-[#580C1F] bg-[#580C1F]/5 ring-1 ring-[#580C1F]'
                        : 'border-stone-200 bg-white hover:bg-stone-50'
                    }`}
                  >
                    <p className={`text-xs font-bold ${pillarStyle === p.id ? 'text-[#580C1F]' : 'text-stone-900'}`}>
                      {p.title}
                    </p>
                    <p className="text-[11px] text-stone-500 mt-0.5">{p.note}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 5: Vimana Tiers & Deities */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-stone-200">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                  5. Vimana Tower Tiers
                </label>
                <select
                  value={vimanaTiers}
                  onChange={(e) => setVimanaTiers(e.target.value)}
                  className="w-full text-xs font-semibold p-2.5 bg-stone-50 border border-stone-300 rounded focus:border-[#580C1F] focus:outline-none"
                >
                  <option value="single-tier">Single-Tier Eka-Tala Shikhara</option>
                  <option value="3-tier">3-Tier Tritala Dravidian Vimana</option>
                  <option value="5-tier">5-Tier Panchatala Gopuram</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                  6. Include Sacred Deity Vigrahas?
                </label>
                <div className="flex items-center gap-4 pt-2">
                  <label className="flex items-center gap-2 text-xs font-medium text-stone-800 cursor-pointer">
                    <input
                      type="radio"
                      name="deities"
                      checked={includeDeities}
                      onChange={() => setIncludeDeities(true)}
                      className="accent-[#580C1F]"
                    />
                    <span>Yes, include Moola Vigraha</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs font-medium text-stone-800 cursor-pointer">
                    <input
                      type="radio"
                      name="deities"
                      checked={!includeDeities}
                      onChange={() => setIncludeDeities(false)}
                      className="accent-[#580C1F]"
                    />
                    <span>Only Stone Structure</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Calculated Preliminary Estimate Card */}
          <div className="lg:col-span-5 bg-[#0B132B] text-white p-6 sm:p-8 rounded-lg border border-[#D4AF37]/40 shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-stone-800 pb-4">
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-[#D4AF37]" />
                <span className="font-display font-bold text-lg text-[#FAF7F2]">
                  Preliminary Estimate
                </span>
              </div>
              <span className="text-[11px] text-[#F3C642] tracking-wider uppercase font-semibold">
                Kuppam Quarry Rates
              </span>
            </div>

            {/* Projected Budget Range */}
            <div className="bg-[#111D42] p-5 rounded border border-[#D4AF37]/30 text-center">
              <span className="text-xs text-stone-400 block mb-1">Estimated Project Budget Band</span>
              <div className="font-display text-2xl sm:text-3xl font-bold text-[#F3C642] tabular-nums">
                {formatCurrency(estimate.minBudget)} – {formatCurrency(estimate.maxBudget)}
              </div>
              <p className="text-[11px] text-stone-400 mt-2">
                *Subject to Sthapathi site inspection, soil bearing capacity, and specific Ayadi Shadvarga calculations.
              </p>
            </div>

            {/* Quick Specs */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-[#1C2541]/70 rounded border border-stone-800">
                <span className="text-stone-400 block">Est. Execution Time</span>
                <span className="font-bold text-[#FAF7F2] text-sm tabular-nums">
                  ~{estimate.months} Months
                </span>
              </div>
              <div className="p-3 bg-[#1C2541]/70 rounded border border-stone-800">
                <span className="text-stone-400 block">Approx Stone Required</span>
                <span className="font-bold text-[#FAF7F2] text-sm tabular-nums">
                  ~{estimate.stoneTonnage} Metric Tons
                </span>
              </div>
            </div>

            {/* Inclusions summary */}
            <div className="space-y-2 text-xs text-stone-300">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>100% Monolithic Kuppam Granite Stone Selection</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Traditional Hand-chiseling & Interlocking Dry Joinery</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Agama Shastra Orientation & Ayadi Coordination</span>
              </div>
            </div>

            {/* Action 1: Direct WhatsApp send */}
            <div className="space-y-3 pt-2">
              <a
                href={`https://wa.me/919052031056?text=${getWhatsAppMessage()}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold rounded text-xs sm:text-sm shadow-md transition-colors"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Send Specification to WhatsApp</span>
              </a>

              {/* Call direct trigger */}
              <a
                href={`tel:${BUILDER_DETAILS.phone1}`}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-[#D4AF37] hover:bg-[#F3C642] text-stone-950 font-semibold rounded text-xs sm:text-sm transition-colors"
              >
                <span>Call Somasekhar: {BUILDER_DETAILS.phone1}</span>
              </a>
            </div>

            {/* Optional Lead input inside calculator */}
            {!formSubmitted ? (
              <form onSubmit={handleFormSubmit} className="pt-4 border-t border-stone-800 space-y-3">
                <p className="text-xs text-stone-400 font-semibold">
                  Or request official quotation callback:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Trustee / Patron Name"
                    value={trusteeName}
                    onChange={(e) => setTrusteeName(e.target.value)}
                    className="p-2 bg-[#1C2541] border border-stone-700 rounded text-xs text-white placeholder-stone-500 focus:outline-none focus:border-[#D4AF37]"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number"
                    value={trusteePhone}
                    onChange={(e) => setTrusteePhone(e.target.value)}
                    className="p-2 bg-[#1C2541] border border-stone-700 rounded text-xs text-white placeholder-stone-500 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Temple Village / Town & District (e.g. Kuppam / Chittoor)"
                  value={templeLocation}
                  onChange={(e) => setTempleLocation(e.target.value)}
                  className="w-full p-2 bg-[#1C2541] border border-stone-700 rounded text-xs text-white placeholder-stone-500 focus:outline-none focus:border-[#D4AF37]"
                />
                <button
                  type="submit"
                  className="w-full py-2 bg-stone-800 hover:bg-stone-700 text-[#FAF7F2] font-semibold text-xs rounded border border-stone-600 transition-colors"
                >
                  Submit for Sthapathi Callback
                </button>
              </form>
            ) : (
              <div className="p-4 bg-[#1C2541] rounded border border-[#D4AF37]/50 text-center space-y-1">
                <CheckCircle className="w-6 h-6 text-[#D4AF37] mx-auto mb-1" />
                <p className="text-xs font-bold text-[#F3C642]">Quotation Request Received!</p>
                <p className="text-[11px] text-stone-300">
                  Somasekhar garu will review your temple dimensions and contact you at {trusteePhone} shortly.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
