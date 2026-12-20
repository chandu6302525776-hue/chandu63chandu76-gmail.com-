import React, { useState } from 'react';
import { Eye, RotateCw, MessageSquare, MapPin, Sparkles, Filter } from 'lucide-react';
import { GALLERY_PROJECTS, GalleryProject, BUILDER_DETAILS } from '../data/templeData';

export const GallerySection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [activeModalProject, setActiveModalProject] = useState<GalleryProject | null>(null);
  const [rotationAngle, setRotationAngle] = useState<number>(0);

  const categories = [
    { key: 'all', label: 'All Masterworks', count: GALLERY_PROJECTS.length },
    { key: 'construction', label: 'Temple Construction', count: GALLERY_PROJECTS.filter(p => p.category === 'construction').length },
    { key: 'pillars', label: 'Pillars & Mandapam', count: GALLERY_PROJECTS.filter(p => p.category === 'pillars').length },
    { key: 'carving', label: 'Carving & Sculptures', count: GALLERY_PROJECTS.filter(p => p.category === 'carving').length },
    { key: 'sanctum', label: 'Sanctums & Shrines', count: GALLERY_PROJECTS.filter(p => p.category === 'sanctum').length },
  ];

  const filteredProjects = activeFilter === 'all'
    ? GALLERY_PROJECTS
    : GALLERY_PROJECTS.filter(p => p.category === activeFilter);

  const handleOpenModal = (project: GalleryProject) => {
    setActiveModalProject(project);
    // Special handling for IMG-20261025-WA0006_3688a884.jpg which is rotated 90deg in raw phone capture
    if (project.imageUrl.includes('IMG-20261025-WA0006')) {
      setRotationAngle(90);
    } else {
      setRotationAngle(0);
    }
  };

  const handleRotate = () => {
    setRotationAngle(prev => (prev + 90) % 360);
  };

  return (
    <section id="gallery" className="py-20 bg-[#F3ECE2] text-stone-900 border-b border-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#580C1F] mb-2">
              <span>Architectural Showcase</span>
              <span aria-hidden="true">·</span>
              <span>Authentic Stone Projects</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-stone-900">
              Temple Project Gallery & Stone Portfolio
            </h2>
            <p className="mt-2 text-stone-600 text-sm sm:text-base">
              A curated collection of temple sanctums, monolithic Yali pillars, Mandapams, and sacred stone carvings sculpted by K. Somasekhar and his hereditary artisans in Kuppam.
            </p>
          </div>

          <div className="text-xs text-stone-600 bg-white/70 backdrop-blur-sm border border-stone-300 px-4 py-2 rounded">
            <span>Showing </span>
            <span className="font-bold text-[#580C1F]">{filteredProjects.length}</span>
            <span> of {GALLERY_PROJECTS.length} Works</span>
          </div>
        </div>

        {/* Filter Segmented Bar (Functional interactive buttons) */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-2 border-b border-stone-300">
          <div className="flex items-center gap-1.5 text-xs text-stone-500 mr-2">
            <Filter className="w-3.5 h-3.5" />
            <span className="font-medium">Filter by:</span>
          </div>
          {categories.map(cat => (
            <button
              key={cat.key}
              onClick={() => setActiveFilter(cat.key)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                activeFilter === cat.key
                  ? 'bg-[#580C1F] text-white shadow-sm'
                  : 'bg-white text-stone-700 border border-stone-300 hover:bg-stone-50'
              }`}
            >
              {cat.label} ({cat.count})
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => handleOpenModal(project)}
              className="group bg-white rounded-lg border border-stone-300 overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-stone-200">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                    project.imageUrl.includes('IMG-20261025-WA0006') ? 'rotate-90 scale-125' : ''
                  }`}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="inline-flex items-center gap-2 px-3.5 py-2 bg-white text-stone-950 text-xs font-bold rounded shadow">
                    <Eye className="w-4 h-4 text-[#580C1F]" />
                    <span>View Project Details</span>
                  </span>
                </div>

                {/* Quiet single-line tag in top corner */}
                <div className="absolute top-2.5 left-2.5 bg-[#0B132B]/80 backdrop-blur-sm text-[#F3C642] text-[11px] font-semibold px-2 py-0.5 rounded border border-[#D4AF37]/30">
                  {project.categoryLabel}
                </div>
              </div>

              {/* Card Footer: Natural typography without pills */}
              <div className="p-4 space-y-2">
                <h3 className="font-display text-base font-bold text-stone-900 group-hover:text-[#580C1F] transition-colors leading-snug">
                  {project.title}
                </h3>
                <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                  {project.description}
                </p>

                {/* Unboxed Metadata with separators */}
                <div className="pt-2 border-t border-stone-100 flex items-center gap-2 text-[11px] text-stone-500">
                  <span className="flex items-center gap-1 text-stone-700 font-medium">
                    <MapPin className="w-3 h-3 text-[#580C1F]" />
                    {project.location.split('·')[0].trim()}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{project.scale}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox / Zoom Modal */}
        {activeModalProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-stone-950/85 backdrop-blur-md animate-fade-in">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[92vh] overflow-y-auto border border-stone-300 shadow-2xl flex flex-col">
              {/* Modal Header */}
              <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-[#580C1F] uppercase tracking-wider">
                    {activeModalProject.categoryLabel}
                  </span>
                  <h3 className="font-display text-xl font-bold text-stone-900">
                    {activeModalProject.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleRotate}
                    className="p-2 text-stone-600 hover:text-stone-900 bg-stone-100 hover:bg-stone-200 rounded text-xs flex items-center gap-1"
                    title="Rotate Photo 90°"
                  >
                    <RotateCw className="w-4 h-4" />
                    <span className="hidden sm:inline">Rotate</span>
                  </button>
                  <button
                    onClick={() => setActiveModalProject(null)}
                    className="p-2 text-stone-500 hover:text-stone-900 bg-stone-100 hover:bg-stone-200 rounded text-sm font-bold"
                    aria-label="Close"
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* Modal Image Display */}
              <div className="p-4 sm:p-6 bg-stone-900 flex items-center justify-center min-h-[340px] sm:min-h-[440px] overflow-hidden">
                <img
                  src={activeModalProject.imageUrl}
                  alt={activeModalProject.title}
                  style={{ transform: `rotate(${rotationAngle}deg)` }}
                  className="max-h-[60vh] max-w-full object-contain rounded transition-transform duration-300 shadow-lg"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Modal Body & Inquiries */}
              <div className="p-6 space-y-4">
                <p className="text-sm text-stone-700 leading-relaxed">
                  {activeModalProject.description}
                </p>

                {/* Specifications Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 bg-stone-50 rounded border border-stone-200 text-xs">
                  <div>
                    <span className="text-stone-500 block">Stone Type</span>
                    <span className="font-semibold text-stone-900">{activeModalProject.stoneType}</span>
                  </div>
                  <div>
                    <span className="text-stone-500 block">Project Scale</span>
                    <span className="font-semibold text-stone-900">{activeModalProject.scale}</span>
                  </div>
                  <div>
                    <span className="text-stone-500 block">Location / Origin</span>
                    <span className="font-semibold text-stone-900">{activeModalProject.location}</span>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs text-stone-500">
                    Hand-carved in Kuppam by K. Somasekhar & hereditary stone artisans.
                  </div>

                  <a
                    href={`https://wa.me/919052031056?text=Namaskaram%20Somasekhar%20garu,%20I%20saw%20the%20${encodeURIComponent(activeModalProject.title)}%20in%20your%20gallery%20and%20would%20like%20more%20details.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold rounded text-xs shadow transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 fill-current" />
                    <span>Inquire About Similar Design on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
