import React, { useEffect } from 'react';
import { X, Clock, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { soundFx } from '../utils/sound';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onContactForSimilar: (projectTitle: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onContactForSimilar
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
        onClick={() => {
          soundFx.playClick();
          onClose();
        }}
      />

      {/* Modal Dialog Card */}
      <div 
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="relative w-full max-w-4xl bg-[#10121A] border border-[#252839] rounded-2xl sm:rounded-3xl shadow-2xl shadow-black z-10 overflow-hidden my-auto animate-scale-up"
      >
        
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#252839] bg-[#151824]/90">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] bg-[#38BDF8]/10 px-2.5 py-1 rounded-full border border-[#38BDF8]/20">
              {project.category}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-[#A1A1AA] font-mono">
              <Clock className="w-3.5 h-3.5 text-[#8B5CF6]" />
              {project.duration}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            className="p-1.5 rounded-full text-[#A1A1AA] hover:text-white hover:bg-[#252839] transition-all cursor-pointer"
            aria-label="Close Project Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player Container */}
        <div className="relative w-full bg-black flex items-center justify-center">
          {project.aspectRatio === '9:16' ? (
            <div className="w-full max-w-sm py-4 aspect-[9/16] max-h-[60vh]">
              <iframe
                src={project.videoUrl}
                title={project.title}
                className="w-full h-full rounded-xl border border-[#252839]"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="w-full aspect-video max-h-[60vh]">
              <iframe
                src={project.videoUrl}
                title={project.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}
        </div>

        {/* Project Description & Technical Highlights */}
        <div className="p-6 sm:p-8 max-h-[45vh] overflow-y-auto space-y-6">
          <div>
            <h3 id="modal-title" className="font-heading text-2xl sm:text-3xl font-bold text-white mb-2">
              {project.title}
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {project.longDesc}
            </p>
          </div>

          {/* Client & Software Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-[#151824] border border-[#252839]">
            <div>
              <span className="text-[11px] font-mono uppercase text-[#A1A1AA] block mb-1">
                Target / Client Spec:
              </span>
              <span className="text-xs font-semibold text-white">
                {project.clientType}
              </span>
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase text-[#A1A1AA] block mb-1">
                Software & Toolchain:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {project.softwareUsed.map((tool, i) => (
                  <span
                    key={i}
                    className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#10121A] border border-[#252839] text-[#38BDF8]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Key Techniques Breakdown */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#8B5CF6] mb-3 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Key Editing Techniques Applied:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.keyHighlights.map((hl, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Action CTA */}
          <div className="pt-4 border-t border-[#252839] flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-[#A1A1AA]">
              Looking for this editing style for your next project?
            </span>
            <button
              type="button"
              onClick={() => {
                soundFx.playWhoosh();
                onContactForSimilar(project.title);
              }}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#8B5CF6]/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <span>Request a Similar Edit</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
