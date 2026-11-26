import React from 'react';
import { 
  ArrowRight, 
  ExternalLink, 
  Sparkles, 
  MessageSquare 
} from 'lucide-react';
import { profileData } from '../data/profile';
import { soundFx } from '../utils/sound';

interface FinalCTAProps {
  onStartProjectClick: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onStartProjectClick }) => {
  return (
    <section className="py-24 bg-[#08090D] relative border-t border-[#252839]/60 overflow-hidden">
      
      {/* Dramatic Cinematic Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#8B5CF6]/10 via-[#38BDF8]/5 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-[#8B5CF6]/15 to-[#38BDF8]/15 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#151824] border border-[#8B5CF6]/40 text-[#38BDF8] text-xs font-mono uppercase tracking-wider mb-8 shadow-lg shadow-[#8B5CF6]/10">
          <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6]" />
          <span>TAKING ON NEW PROJECTS NOW</span>
        </div>

        {/* Headline */}
        <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
          HAVE A VIDEO PROJECT <br className="hidden sm:inline" />
          <span className="text-gradient-purple-blue">IN MIND?</span>
        </h2>

        {/* Supporting Copy */}
        <p className="text-slate-300 text-base sm:text-xl max-w-2xl mx-auto leading-relaxed mb-12">
          Let's turn your footage into something people remember. Tell me about your project and let's create something exceptional together.
        </p>

        {/* 3 High Contrast CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          
          {/* Primary Action: Direct Project */}
          <button
            type="button"
            onClick={() => {
              soundFx.playWhoosh();
              onStartProjectClick();
            }}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] text-white font-heading font-bold text-sm uppercase tracking-wider shadow-2xl shadow-[#8B5CF6]/40 hover:scale-[1.03] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            <span>START A PROJECT</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Fiverr CTA */}
          <a
            href={profileData.fiverrUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundFx.playClick()}
            className="w-full sm:w-auto px-7 py-4 rounded-xl bg-[#151824] hover:bg-[#1f2438] text-white border border-[#252839] hover:border-[#1dbf73]/60 font-heading font-semibold text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg group"
          >
            <span className="w-2 h-2 rounded-full bg-[#1dbf73]" />
            <span>HIRE ME ON FIVERR</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#A1A1AA] group-hover:text-white transition-colors" />
          </a>

          {/* Upwork CTA */}
          <a
            href={profileData.upworkUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundFx.playClick()}
            className="w-full sm:w-auto px-7 py-4 rounded-xl bg-[#151824] hover:bg-[#1f2438] text-white border border-[#252839] hover:border-[#14a800]/60 font-heading font-semibold text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg group"
          >
            <span className="w-2 h-2 rounded-full bg-[#14a800]" />
            <span>HIRE ME ON UPWORK</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#A1A1AA] group-hover:text-white transition-colors" />
          </a>

        </div>

        {/* Reassurance Note */}
        <p className="mt-8 text-xs font-mono text-[#A1A1AA]">
          Typical response time: within 2 hours • Worldwide client delivery
        </p>

      </div>
    </section>
  );
};
