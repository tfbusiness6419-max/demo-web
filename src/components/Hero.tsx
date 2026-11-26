import React from 'react';
import { 
  ArrowRight, 
  Play, 
  MapPin, 
  Film, 
  Sparkles, 
  Sliders, 
  ExternalLink 
} from 'lucide-react';
import { profileData } from '../data/profile';
import { soundFx } from '../utils/sound';

interface HeroProps {
  onViewWorkClick: () => void;
  onHireMeClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onViewWorkClick, onHireMeClick }) => {
  const socialLinks = [
    { name: 'Fiverr', href: profileData.fiverrUrl, badge: 'Top Rated Service' },
    { name: 'Upwork', href: profileData.upworkUrl, badge: 'Verified Freelancer' },
    { name: 'LinkedIn', href: profileData.linkedinUrl, badge: 'Network' },
    { name: 'Instagram', href: profileData.instagramUrl, badge: 'Reels & Life' },
    { name: 'YouTube', href: profileData.youtubeUrl, badge: 'Edits & Work' },
  ];

  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 flex items-center overflow-hidden bg-film-grain">
      {/* Cinematic Ambient Glow Spheres */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#8B5CF6]/15 to-[#38BDF8]/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute -top-24 right-0 w-[400px] h-[400px] bg-[#8B5CF6]/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[350px] h-[350px] bg-[#38BDF8]/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & Copy */}
          <div className="lg:col-span-7 flex flex-col items-start z-10">
            
            {/* Availability Pill & Location */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#151824] border border-[#8B5CF6]/40 shadow-sm shadow-[#8B5CF6]/10">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-[11px] font-semibold tracking-wider text-emerald-400 uppercase font-mono">
                  {profileData.availability}
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#10121A] border border-[#252839] text-[#A1A1AA] text-xs">
                <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>{profileData.displayLocation}</span>
              </div>
            </div>

            {/* Greeting */}
            <h2 className="text-lg sm:text-xl font-medium text-[#38BDF8] tracking-wide mb-2 flex items-center gap-2">
              <span className="w-6 h-[2px] bg-[#38BDF8]" />
              Hi, I'm Towfik Ahmmed.
            </h2>

            {/* Main Editorial Cinematic Headline */}
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6">
              <span className="block text-white">YOUR VISION.</span>
              <span className="block text-gradient-purple-blue">MY EDITING.</span>
              <span className="block text-white">ONE POWERFUL STORY.</span>
            </h1>

            {/* Description */}
            <p className="text-[#A1A1AA] text-base sm:text-lg leading-relaxed max-w-2xl mb-8">
              {profileData.bio.hero}
            </p>

            {/* Professional Badges */}
            <div className="flex flex-wrap gap-2.5 mb-8">
              {["Professional Video Editor", "Visual Storyteller", "Creative Video Specialist"].map((label, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-md bg-[#151824]/90 border border-[#252839] text-xs font-medium text-slate-300 flex items-center gap-1.5"
                >
                  <Sparkles className="w-3 h-3 text-[#8B5CF6]" />
                  {label}
                </span>
              ))}
            </div>

            {/* Primary & Secondary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
              <button
                type="button"
                onClick={() => {
                  soundFx.playWhoosh();
                  onViewWorkClick();
                }}
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] text-white font-heading font-semibold text-sm uppercase tracking-wider shadow-xl shadow-[#8B5CF6]/30 hover:shadow-[#38BDF8]/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>VIEW MY WORK</span>
                <Play className="w-4 h-4 text-white fill-white group-hover:scale-110 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onHireMeClick();
                }}
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-[#151824] hover:bg-[#1c2030] text-white border border-[#252839] hover:border-[#8B5CF6]/60 font-heading font-semibold text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 group cursor-pointer shadow-lg"
              >
                <span>HIRE ME</span>
                <ArrowRight className="w-4 h-4 text-[#38BDF8] group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Social & Freelance Platforms Row */}
            <div className="w-full pt-6 border-t border-[#252839]/70 flex flex-wrap items-center gap-3">
              <span className="text-xs uppercase tracking-widest text-[#A1A1AA] font-mono mr-2">
                Find Me On:
              </span>
              {socialLinks.map((platform) => (
                <a
                  key={platform.name}
                  href={platform.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundFx.playClick()}
                  className="px-3 py-1.5 rounded-lg bg-[#10121A] hover:bg-[#151824] border border-[#252839] hover:border-[#8B5CF6]/50 text-xs text-[#A1A1AA] hover:text-white transition-all flex items-center gap-1.5 group"
                >
                  <span>{platform.name}</span>
                  <ExternalLink className="w-3 h-3 text-[#A1A1AA] group-hover:text-[#38BDF8] transition-colors" />
                </a>
              ))}
            </div>

          </div>

          {/* Right Column: Hero Visual Portrait with Cinematic Treatments */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            
            {/* Backdrop Lighting Aura */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#8B5CF6]/20 via-[#38BDF8]/15 to-transparent rounded-3xl blur-2xl -z-10" />

            {/* Portrait Container */}
            <div className="relative w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden border-2 border-[#252839] bg-[#10121A] shadow-2xl shadow-black group">
              
              {/* Towfik's Real Professional Portrait */}
              <img
                src={profileData.avatarUrl}
                alt="Towfik Ahmmed - Professional Video Editor & Visual Storyteller"
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                loading="eager"
              />

              {/* Cinematic Vignette Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-transparent to-black/20 pointer-events-none" />

              {/* Subtle Scanline / Film Bars */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#8B5CF6] to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent opacity-80" />

              {/* Floating Badge 1: 4K Master */}
              <div className="absolute top-4 left-4 glass-panel px-3.5 py-1.5 rounded-full flex items-center gap-2 border border-[#8B5CF6]/40 shadow-lg">
                <Film className="w-3.5 h-3.5 text-[#8B5CF6]" />
                <span className="text-[11px] font-semibold text-white tracking-wider font-mono">
                  4K MASTER DCI
                </span>
              </div>

              {/* Floating Badge 2: Sound & Color */}
              <div className="absolute bottom-4 left-4 right-4 glass-panel p-3.5 rounded-2xl border border-[#252839] shadow-xl">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-[#38BDF8]" />
                    <span className="text-xs font-bold text-white font-heading">
                      Towfik Ahmmed
                    </span>
                  </div>
                  <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md font-mono">
                    Online & Ready
                  </span>
                </div>
                <p className="text-[11px] text-[#A1A1AA] line-clamp-1">
                  "Every Frame Tells a Story. Every Edit Makes It Powerful."
                </p>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
