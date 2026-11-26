import React from 'react';
import { 
  Compass, 
  Film, 
  Scissors, 
  Sparkles, 
  Send, 
  CheckCircle2
} from 'lucide-react';
import { soundFx } from '../utils/sound';

export const Workflow: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "DISCOVERY",
      subtitle: "Vision & Goals",
      desc: "Understanding your goals, audience, creative vision, and project requirements before any cut is made.",
      icon: Compass,
      accent: "#8B5CF6",
      details: ["Creative brief alignment", "Target audience analysis", "Reference video review"]
    },
    {
      number: "02",
      title: "PLANNING",
      subtitle: "Footage & Direction",
      desc: "Reviewing the footage and developing an effective editing direction, narrative outline, and audio structure.",
      icon: Film,
      accent: "#38BDF8",
      details: ["Footage logging & sorting", "Selecting selects & B-roll", "Music track selection"]
    },
    {
      number: "03",
      title: "EDITING",
      subtitle: "Pacing & Assembly",
      desc: "Transforming raw footage into an engaging visual story with professional pacing and creative execution.",
      icon: Scissors,
      accent: "#A78BFA",
      details: ["A-roll assembly & narrative", "Rhythm, pacing & match cuts", "Sound design & foley mixing"]
    },
    {
      number: "04",
      title: "REFINEMENT",
      subtitle: "Color & Polish",
      desc: "Applying feedback, refining details, color grading, motion graphics, and polishing the final video.",
      icon: Sparkles,
      accent: "#38BDF8",
      details: ["Client feedback iteration", "Cinematic color grading", "Titles, VFX & subtitle tuning"]
    },
    {
      number: "05",
      title: "DELIVERY",
      subtitle: "Broadcast Master",
      desc: "Exporting and delivering the finished project in the required format, optimized for your target platform.",
      icon: Send,
      accent: "#10B981",
      details: ["4K UHD Master render", "Platform aspect exports", "Archive project packaging"]
    }
  ];

  return (
    <section id="workflow" className="py-24 bg-[#08090D] relative border-t border-[#252839]/60">
      
      {/* Background Lighting */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[300px] bg-[#38BDF8]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151824] border border-[#252839] text-[#38BDF8] text-xs font-mono uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Proven Creative Process
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            FROM RAW FOOTAGE TO FINAL STORY.
          </h2>
          <p className="mt-4 text-[#A1A1AA] text-base sm:text-lg">
            A structured, collaborative post-production pipeline ensuring clear communication, creative clarity, and on-time delivery.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] mx-auto mt-4 rounded-full" />
        </div>

        {/* 5-Step Animated Timeline Grid */}
        <div className="relative">
          
          {/* Horizontal Connecting Guide Line (Desktop) */}
          <div className="hidden lg:block absolute top-14 left-12 right-12 h-[2px] bg-gradient-to-r from-[#8B5CF6]/20 via-[#38BDF8]/40 to-[#10B981]/30 -z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={idx}
                  className="group relative flex flex-col justify-between p-6 rounded-2xl bg-[#10121A] border border-[#252839] hover:border-[#8B5CF6]/60 transition-all duration-300 hover:-translate-y-1 glow-card"
                  onMouseEnter={() => soundFx.playClick()}
                >
                  <div>
                    {/* Top Step Milestone Node */}
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center p-[1px] shadow-lg transition-transform group-hover:scale-110"
                        style={{ background: `linear-gradient(135deg, ${step.accent}, #151824)` }}
                      >
                        <div className="w-full h-full bg-[#08090D] rounded-[11px] flex items-center justify-center">
                          <Icon className="w-5 h-5" style={{ color: step.accent }} />
                        </div>
                      </div>

                      <span className="font-mono text-xs font-bold text-[#A1A1AA] bg-[#151824] px-2.5 py-1 rounded-md border border-[#252839]">
                        STEP {step.number}
                      </span>
                    </div>

                    {/* Step Title & Subtitle */}
                    <h3 className="font-heading text-lg font-bold text-white mb-1 group-hover:text-[#38BDF8] transition-colors">
                      {step.title}
                    </h3>
                    <span className="text-xs font-mono text-[#8B5CF6] block mb-3">
                      {step.subtitle}
                    </span>

                    {/* Step Description */}
                    <p className="text-xs text-[#A1A1AA] leading-relaxed mb-4">
                      {step.desc}
                    </p>
                  </div>

                  {/* Micro Deliverable Bullets */}
                  <div className="pt-3 border-t border-[#252839]/60 space-y-1.5">
                    {step.details.map((item, dIdx) => (
                      <div key={dIdx} className="flex items-center gap-1.5 text-[11px] text-slate-300 font-mono">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
