import React, { useState } from 'react';
import { 
  Play, 
  Sparkles, 
  Clock, 
  Check, 
  SlidersHorizontal 
} from 'lucide-react';
import { 
  projectsData, 
  portfolioCategories, 
} from '../data/projects';
import type { ProjectItem } from '../data/projects';
import { ProjectModal } from './ProjectModal';
import { soundFx } from '../utils/sound';

interface PortfolioProps {
  onInquireProject: (projectTitle: string) => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ onInquireProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects = selectedCategory === 'all'
    ? projectsData
    : projectsData.filter((p) => p.categorySlug === selectedCategory);

  const featuredProject = projectsData.find((p) => p.featured) || projectsData[0];

  return (
    <section id="portfolio" className="py-24 bg-[#08090D] relative border-t border-[#252839]/60">
      
      {/* Subtle Ambient Lighting */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#8B5CF6]/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-[#38BDF8]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151824] border border-[#252839] text-[#38BDF8] text-xs font-mono uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Curated Showcase
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            SELECTED WORKS. STRONGER STORIES.
          </h2>
          <p className="mt-4 text-[#A1A1AA] text-base sm:text-lg">
            Explore a selection of creative video projects showcasing different editing styles, visual approaches, and storytelling techniques.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] mx-auto mt-4 rounded-full" />
        </div>

        {/* Featured Project Showcase Card (Larger Presentation) */}
        {featuredProject && (
          <div className="mb-16">
            <div className="relative rounded-3xl overflow-hidden border border-[#252839] bg-[#10121A] shadow-2xl group">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                
                {/* Visual Thumbnail Side */}
                <div className="lg:col-span-7 relative aspect-video overflow-hidden">
                  <img
                    src={featuredProject.thumbnail}
                    alt={featuredProject.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-transparent via-[#10121A]/40 to-[#10121A] pointer-events-none" />
                  
                  {/* Play Overlay Button */}
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playWhoosh();
                      setActiveProject(featuredProject);
                    }}
                    className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/50 transition-all cursor-pointer"
                    aria-label={`Play Featured Video: ${featuredProject.title}`}
                  >
                    <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-gradient-to-tr from-[#8B5CF6] to-[#38BDF8] p-[2px] shadow-2xl shadow-[#8B5CF6]/50 group-hover:scale-110 transition-transform">
                      <div className="w-full h-full rounded-full bg-[#08090D] flex items-center justify-center">
                        <Play className="w-8 h-8 text-white fill-white ml-1" />
                      </div>
                    </div>
                  </button>

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-[#8B5CF6]/50 text-white font-mono text-xs font-bold tracking-wider uppercase flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                      FEATURED PROJECT
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-[#252839] text-[#A1A1AA] font-mono text-xs flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#38BDF8]" />
                      {featuredProject.duration}
                    </span>
                  </div>
                </div>

                {/* Details Side */}
                <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-mono uppercase tracking-wider text-[#38BDF8] bg-[#38BDF8]/10 px-2.5 py-1 rounded-md border border-[#38BDF8]/20">
                        {featuredProject.category}
                      </span>
                    </div>

                    <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white mb-4">
                      {featuredProject.title}
                    </h3>

                    <p className="text-sm text-slate-300 leading-relaxed mb-6">
                      {featuredProject.shortDesc}
                    </p>

                    <div className="space-y-2 mb-6">
                      {featuredProject.keyHighlights.slice(0, 3).map((hl, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-[#A1A1AA]">
                          <Check className="w-3.5 h-3.5 text-[#8B5CF6] shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-[#252839] flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        soundFx.playWhoosh();
                        setActiveProject(featuredProject);
                      }}
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] text-white font-semibold text-xs uppercase tracking-wider shadow-lg shadow-[#8B5CF6]/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <Play className="w-4 h-4 fill-white" />
                      <span>Watch Full Project</span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      {featuredProject.softwareUsed.map((tool, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-md bg-[#151824] border border-[#252839] text-[11px] font-mono text-[#A1A1AA]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            </div>
          </div>
        )}

        {/* Category Filters Bar */}
        <div className="flex items-center justify-between flex-wrap gap-4 mb-10 pb-4 border-b border-[#252839]">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none w-full sm:w-auto">
            {portfolioCategories.map((cat) => {
              const isSelected = selectedCategory === cat.slug;
              const count = cat.slug === 'all'
                ? projectsData.length
                : projectsData.filter((p) => p.categorySlug === cat.slug).length;

              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    setSelectedCategory(cat.slug);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide uppercase transition-all whitespace-nowrap flex items-center gap-2 cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] text-white font-bold shadow-md shadow-[#8B5CF6]/30'
                      : 'bg-[#151824] hover:bg-[#1c2030] text-[#A1A1AA] hover:text-white border border-[#252839]'
                  }`}
                >
                  <span>{cat.name}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                      isSelected ? 'bg-black/40 text-white' : 'bg-[#10121A] text-[#A1A1AA]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="text-xs font-mono text-[#A1A1AA] flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'Project' : 'Projects'}</span>
          </div>
        </div>

        {/* Responsive Project Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project: ProjectItem) => (
            <div
              key={project.id}
              className="group flex flex-col rounded-2xl bg-[#10121A] border border-[#252839] hover:border-[#8B5CF6]/50 overflow-hidden transition-all duration-300 hover:-translate-y-1 glow-card"
            >
              {/* Card Thumbnail */}
              <div
                className={`relative overflow-hidden cursor-pointer ${
                  project.aspectRatio === '9:16' ? 'aspect-[4/5]' : 'aspect-video'
                }`}
                onClick={() => {
                  soundFx.playWhoosh();
                  setActiveProject(project);
                }}
              >
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                  loading="lazy"
                />

                {/* Gradient & Dark Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#10121A] via-black/20 to-transparent opacity-80" />

                {/* Hover Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#8B5CF6] to-[#38BDF8] p-[2px] shadow-xl transform scale-90 group-hover:scale-100 transition-transform">
                    <div className="w-full h-full rounded-full bg-[#08090D] flex items-center justify-center">
                      <Play className="w-6 h-6 text-white fill-white ml-0.5" />
                    </div>
                  </div>
                </div>

                {/* Badges on Thumbnail */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-[#252839] text-[10px] font-mono uppercase tracking-wider text-[#38BDF8] font-bold">
                    {project.category}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-black/75 backdrop-blur-md border border-[#252839] text-[10px] font-mono text-slate-300 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#8B5CF6]" />
                    {project.duration}
                  </span>
                </div>
              </div>

              {/* Card Content Info */}
              <div className="p-5 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="font-heading text-lg font-bold text-white mb-2 group-hover:text-[#38BDF8] transition-colors line-clamp-1">
                    {project.title}
                  </h3>

                  <p className="text-xs text-[#A1A1AA] leading-relaxed mb-4 line-clamp-2">
                    {project.shortDesc}
                  </p>
                </div>

                <div>
                  {/* Software Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.softwareUsed.map((tool, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#151824] border border-[#252839] text-slate-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  {/* Actions Row */}
                  <div className="pt-3 border-t border-[#252839] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => {
                        soundFx.playClick();
                        setActiveProject(project);
                      }}
                      className="text-xs font-semibold uppercase tracking-wider text-white hover:text-[#38BDF8] flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current text-[#8B5CF6]" />
                      <span>Watch Project</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        soundFx.playClick();
                        onInquireProject(project.title);
                      }}
                      className="text-[11px] font-mono text-[#A1A1AA] hover:text-[#38BDF8] transition-colors"
                    >
                      Inquire Style &rarr;
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Video Playback & Details Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onContactForSimilar={(title) => {
          setActiveProject(null);
          onInquireProject(title);
        }}
      />
    </section>
  );
};
