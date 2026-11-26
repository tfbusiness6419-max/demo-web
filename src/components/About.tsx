import React from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Film, 
  Layers, 
  Volume2, 
  Palette, 
  MessageSquare,
  ShieldCheck 
} from 'lucide-react';
import { profileData } from '../data/profile';
import { soundFx } from '../utils/sound';

interface AboutProps {
  onContactClick: () => void;
}

export const About: React.FC<AboutProps> = ({ onContactClick }) => {
  const corePillars = [
    {
      title: "Story-Driven Architecture",
      desc: "Every cut is placed with intention, serving the overarching narrative and audience emotion.",
      icon: Film,
      accent: "#8B5CF6"
    },
    {
      title: "Rhythm & Pacing",
      desc: "Balancing high-energy cuts with breathing moments to maximize retention and impact.",
      icon: Layers,
      accent: "#38BDF8"
    },
    {
      title: "Immersive Sound Design",
      desc: "Crafting multi-layered audio atmospheres, foley, and score mixing that pull viewers in.",
      icon: Volume2,
      accent: "#A78BFA"
    },
    {
      title: "Cinematic Color Tone",
      desc: "Elevating visual fidelity through precise balancing, skin tone preservation, and cinematic palettes.",
      icon: Palette,
      accent: "#38BDF8"
    }
  ];

  return (
    <section id="about" className="py-24 bg-[#08090D] relative border-t border-[#252839]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151824] border border-[#252839] text-[#38BDF8] text-xs font-mono uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            About The Creator
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            {profileData.bio.aboutHeadline}
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] mx-auto mt-4 rounded-full" />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Portrait & Creative Philosophy Side */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="relative rounded-2xl overflow-hidden border border-[#252839] bg-[#10121A] group">
              <img
                src={profileData.avatarUrl}
                alt="Towfik Ahmmed - Video Editor"
                className="w-full h-auto aspect-[4/5] object-cover object-top filter contrast-105 group-hover:scale-102 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-transparent to-transparent opacity-90" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-xs font-mono uppercase tracking-wider text-[#38BDF8]">
                  Philosophy
                </span>
                <p className="text-sm text-slate-200 italic mt-1 leading-snug">
                  "{profileData.bio.philosophy}"
                </p>
              </div>
            </div>

            {/* Quick Credentials / Status Card */}
            <div className="glass-panel p-5 rounded-2xl border border-[#252839] grid grid-cols-2 gap-4">
              <div>
                <span className="text-[11px] font-mono uppercase text-[#A1A1AA] block">Experience</span>
                <span className="text-sm font-bold text-white">Professional</span>
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase text-[#A1A1AA] block">Location</span>
                <span className="text-sm font-bold text-white">Bangladesh</span>
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase text-[#A1A1AA] block">Availability</span>
                <span className="text-sm font-bold text-emerald-400">Direct & Marketplace</span>
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase text-[#A1A1AA] block">Client Focus</span>
                <span className="text-sm font-bold text-[#38BDF8]">Worldwide</span>
              </div>
            </div>
          </div>

          {/* Editorial Text & Values Side */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="space-y-4 text-base sm:text-lg text-slate-300 leading-relaxed mb-8">
              {profileData.bio.aboutParagraphs.map((para, i) => (
                <p key={i} className="text-slate-300">
                  {para}
                </p>
              ))}
            </div>

            {/* Editing Pillars Grid */}
            <h3 className="text-sm uppercase tracking-widest text-[#A1A1AA] font-mono mb-4 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#8B5CF6]" />
              Core Creative Approach
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {corePillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#10121A] border border-[#252839] hover:border-[#8B5CF6]/50 transition-all group"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 rounded-lg bg-[#151824] group-hover:scale-110 transition-transform">
                        <Icon className="w-4 h-4" style={{ color: pillar.accent }} />
                      </div>
                      <h4 className="text-sm font-bold text-white font-heading">
                        {pillar.title}
                      </h4>
                    </div>
                    <p className="text-xs text-[#A1A1AA] leading-normal">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Professional Values Checklist */}
            <div className="mb-8 p-5 rounded-2xl bg-[#151824]/60 border border-[#252839]">
              <span className="text-xs uppercase font-mono tracking-wider text-[#38BDF8] block mb-3">
                Professional Values & Commitments
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {profileData.bio.values.map((val, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-slate-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact CTA in About */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onContactClick();
                }}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#8B5CF6]/25 hover:shadow-[#38BDF8]/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>DISCUSS YOUR PROJECT WITH ME</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
