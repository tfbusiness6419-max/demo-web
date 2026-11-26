import React from 'react';
import { 
  ArrowUp, 
  Play, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink 
} from 'lucide-react';
import { profileData } from '../data/profile';
import { soundFx } from '../utils/sound';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    soundFx.playWhoosh();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Skills', href: '#skills' },
    { name: 'Workflow', href: '#workflow' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-[#08090D] border-t border-[#252839] relative text-white pt-16 pb-12 overflow-hidden">
      
      {/* Subtle Bottom Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-gradient-to-t from-[#8B5CF6]/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-[#252839]">
          
          {/* Brand Info (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#38BDF8] flex items-center justify-center p-[1px] shadow-lg shadow-[#8B5CF6]/20">
                <div className="w-full h-full bg-[#08090D] rounded-[7px] flex items-center justify-center">
                  <Play className="w-3.5 h-3.5 text-[#38BDF8] fill-[#38BDF8] ml-0.5" />
                </div>
              </div>
              <span className="font-heading font-extrabold tracking-wider text-xl text-white">
                TOWFIK AHMMED
              </span>
            </div>

            <p className="text-xs uppercase tracking-widest text-[#38BDF8] font-mono">
              {profileData.professionalTitle}
            </p>

            <p className="text-sm text-[#A1A1AA] leading-relaxed max-w-sm">
              "Every Frame Tells a Story. Every Edit Makes It Powerful." Helping YouTube creators, brands, and agencies produce engaging visual experiences.
            </p>

            <div className="flex items-center gap-2 pt-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-xs text-emerald-400 font-mono">
                {profileData.availability}
              </span>
            </div>
          </div>

          {/* Quick Navigation (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-white mb-4">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => soundFx.playClick()}
                    className="text-xs text-[#A1A1AA] hover:text-[#38BDF8] transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-[#8B5CF6]">&bull;</span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Platforms & Contact Details (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-white mb-4">
              Direct Contact & Platforms
            </h4>

            <div className="space-y-2 text-xs text-[#A1A1AA]">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#8B5CF6]" />
                <a
                  href={`mailto:${profileData.email}`}
                  className="hover:text-white transition-colors"
                >
                  {profileData.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400" />
                <a
                  href={profileData.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {profileData.whatsapp}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#38BDF8]" />
                <span>{profileData.displayLocation}</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-2">
              <a
                href={profileData.fiverrUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundFx.playClick()}
                className="px-3 py-1.5 rounded-lg bg-[#151824] border border-[#252839] hover:border-[#1dbf73] text-[11px] text-slate-300 hover:text-white transition-all flex items-center gap-1.5"
              >
                <span>Fiverr</span>
                <ExternalLink className="w-3 h-3 text-[#A1A1AA]" />
              </a>

              <a
                href={profileData.upworkUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundFx.playClick()}
                className="px-3 py-1.5 rounded-lg bg-[#151824] border border-[#252839] hover:border-[#14a800] text-[11px] text-slate-300 hover:text-white transition-all flex items-center gap-1.5"
              >
                <span>Upwork</span>
                <ExternalLink className="w-3 h-3 text-[#A1A1AA]" />
              </a>

              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundFx.playClick()}
                className="px-3 py-1.5 rounded-lg bg-[#151824] border border-[#252839] hover:border-[#38BDF8] text-[11px] text-slate-300 hover:text-white transition-all flex items-center gap-1.5"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3 text-[#A1A1AA]" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright, Tagline, Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#A1A1AA] text-center sm:text-left">
            &copy; {new Date().getFullYear()} Towfik Ahmmed. All rights reserved.
          </p>

          <p className="text-xs font-mono text-[#38BDF8] text-center italic">
            "Crafted with creativity, precision, and passion."
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="p-3 rounded-xl bg-[#151824] hover:bg-[#252839] border border-[#252839] text-[#A1A1AA] hover:text-white transition-all flex items-center gap-2 text-xs font-mono cursor-pointer group"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform text-[#8B5CF6]" />
          </button>
        </div>

      </div>
    </footer>
  );
};
