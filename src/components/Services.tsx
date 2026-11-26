import React from 'react';
import { 
  Tv, 
  Smartphone, 
  Film, 
  Sparkles, 
  TrendingUp, 
  Mic, 
  BookOpen, 
  Bot, 
  Check, 
  ArrowUpRight 
} from 'lucide-react';
import { servicesData } from '../data/services';
import type { ServiceItem } from '../data/services';
import { soundFx } from '../utils/sound';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Youtube':
        return <Tv className="w-6 h-6 text-red-400" />;
      case 'Smartphone':
        return <Smartphone className="w-6 h-6 text-pink-400" />;
      case 'Film':
        return <Film className="w-6 h-6 text-[#38BDF8]" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#8B5CF6]" />;
      case 'TrendingUp':
        return <TrendingUp className="w-6 h-6 text-emerald-400" />;
      case 'Mic':
        return <Mic className="w-6 h-6 text-amber-400" />;
      case 'BookOpen':
        return <BookOpen className="w-6 h-6 text-indigo-400" />;
      case 'Bot':
        return <Bot className="w-6 h-6 text-cyan-400" />;
      default:
        return <Film className="w-6 h-6 text-[#38BDF8]" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-[#10121A] relative border-t border-[#252839]/60">
      {/* Background Decorative Blur */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-[#8B5CF6]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#38BDF8]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151824] border border-[#252839] text-[#8B5CF6] text-xs font-mono uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Specialized Capabilities
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            WHAT I CAN CREATE FOR YOU.
          </h2>
          <p className="mt-4 text-[#A1A1AA] text-base sm:text-lg">
            High-impact video editing tailored for YouTube creators, brands, social feeds, and international productions.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] mx-auto mt-4 rounded-full" />
        </div>

        {/* 8-Card Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.map((service: ServiceItem) => (
            <div
              key={service.id}
              className="group relative flex flex-col justify-between p-6 rounded-2xl bg-[#151824] border border-[#252839] hover:border-[#8B5CF6]/60 transition-all duration-300 hover:-translate-y-1 glow-card"
            >
              <div>
                {/* Header: Icon, Number, Badge */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-[#10121A] border border-[#252839] flex items-center justify-center group-hover:scale-110 group-hover:border-[#8B5CF6]/50 transition-all shadow-inner">
                    {getIcon(service.icon)}
                  </div>
                  <div className="flex items-center gap-2">
                    {service.badge && (
                      <span className="text-[10px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#8B5CF6]/15 text-[#38BDF8] border border-[#8B5CF6]/30">
                        {service.badge}
                      </span>
                    )}
                    <span className="text-xs font-mono font-bold text-[#A1A1AA]/60">
                      {service.number}
                    </span>
                  </div>
                </div>

                {/* Service Title */}
                <h3 className="font-heading text-lg font-bold text-white mb-3 group-hover:text-[#38BDF8] transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-[#A1A1AA] leading-relaxed mb-6">
                  {service.shortDesc}
                </p>

                {/* Deliverables Checklist */}
                <div className="space-y-2 mb-6 pt-4 border-t border-[#252839]/60">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block mb-2">
                    Key Deliverables:
                  </span>
                  {service.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <Check className="w-3.5 h-3.5 text-[#8B5CF6] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Inquiry CTA Button */}
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onSelectService(service.title);
                }}
                className="w-full mt-2 py-2.5 px-3 rounded-xl bg-[#10121A] hover:bg-gradient-to-r hover:from-[#8B5CF6] hover:to-[#38BDF8] text-slate-300 hover:text-white border border-[#252839] hover:border-transparent text-xs font-semibold tracking-wider uppercase transition-all flex items-center justify-center gap-1.5 group/btn"
              >
                <span>Inquire About This</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#38BDF8] group-hover/btn:text-white group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
