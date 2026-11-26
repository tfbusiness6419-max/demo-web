import React from 'react';
import { 
  Flame, 
  Eye, 
  Wand2, 
  MessageCircle, 
  CheckCircle2, 
  Award
} from 'lucide-react';
import { soundFx } from '../utils/sound';

export const WhyChooseMe: React.FC = () => {
  const features = [
    {
      title: "Creative Storytelling",
      subtitle: "Narrative Purpose",
      desc: "Every edit has a purpose. I focus on creating videos that communicate ideas and connect with audiences, ensuring your message leaves a lasting impact.",
      icon: Flame,
      color: "#8B5CF6",
      metric: "Story First"
    },
    {
      title: "Attention to Detail",
      subtitle: "Micro-Precision",
      desc: "From transitions to sound design, I care about the small details that improve the final result—frame-accurate cuts, pristine audio, and color harmony.",
      icon: Eye,
      color: "#38BDF8",
      metric: "Frame Accurate"
    },
    {
      title: "Versatile Editing",
      subtitle: "Style Adaptation",
      desc: "Different projects require different creative approaches. I adapt editing styles to match each project's vision, whether high-energy reels or contemplative documentaries.",
      icon: Wand2,
      color: "#A78BFA",
      metric: "Multi-Genre"
    },
    {
      title: "Professional Communication",
      subtitle: "Clear Collaboration",
      desc: "Clear communication and organized collaboration are essential to a successful project. Expect transparent milestones, fast responses, and receptive feedback iteration.",
      icon: MessageCircle,
      color: "#10B981",
      metric: "Reliable & Direct"
    }
  ];

  return (
    <section className="py-24 bg-[#10121A] relative border-t border-[#252839]/60">
      
      {/* Background Subtle Gradient */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[350px] bg-[#8B5CF6]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151824] border border-[#252839] text-[#8B5CF6] text-xs font-mono uppercase tracking-wider mb-4">
            <Award className="w-3.5 h-3.5" />
            Competitive Edge
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            MORE THAN JUST VIDEO EDITING.
          </h2>
          <p className="mt-4 text-[#A1A1AA] text-base sm:text-lg">
            Dedicated craft, strategic audience psychology, and international collaborative standards for every project.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] mx-auto mt-4 rounded-full" />
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="group p-7 rounded-2xl bg-[#151824] border border-[#252839] hover:border-[#8B5CF6]/50 transition-all duration-300 hover:-translate-y-1 glow-card flex flex-col justify-between"
                onMouseEnter={() => soundFx.playClick()}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center p-[1px] shadow-lg group-hover:scale-110 transition-transform"
                      style={{ background: `linear-gradient(135deg, ${feat.color}, #10121A)` }}
                    >
                      <div className="w-full h-full bg-[#08090D] rounded-[11px] flex items-center justify-center">
                        <Icon className="w-6 h-6" style={{ color: feat.color }} />
                      </div>
                    </div>

                    <span className="text-[10px] font-mono uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-[#10121A] border border-[#252839] text-[#38BDF8]">
                      {feat.metric}
                    </span>
                  </div>

                  <h3 className="font-heading text-lg font-bold text-white mb-1 group-hover:text-[#38BDF8] transition-colors">
                    {feat.title}
                  </h3>
                  <span className="text-xs font-mono text-[#8B5CF6] block mb-3">
                    {feat.subtitle}
                  </span>

                  <p className="text-xs text-[#A1A1AA] leading-relaxed">
                    {feat.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-[#252839]/60 flex items-center gap-1.5 text-[11px] text-emerald-400 font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Verified Standard</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
