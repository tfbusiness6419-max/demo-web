import React from 'react';
import { 
  Sparkles, 
  Film, 
  Smartphone, 
  Cpu, 
  Scissors, 
  Sliders, 
  Layers, 
  Share2, 
  Check 
} from 'lucide-react';
import { softwareTools, skillCategories } from '../data/skills';

export const Skills: React.FC<SkillsProps> = () => {
  const getSoftwareIcon = (iconName: string, color: string) => {
    switch (iconName) {
      case 'Film':
        return <Film className="w-6 h-6" style={{ color }} />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6" style={{ color }} />;
      case 'Smartphone':
        return <Smartphone className="w-6 h-6" style={{ color }} />;
      case 'Cpu':
        return <Cpu className="w-6 h-6" style={{ color }} />;
      default:
        return <Film className="w-6 h-6" style={{ color }} />;
    }
  };

  const getCategoryIcon = (icon: string) => {
    switch (icon) {
      case 'Scissors':
        return <Scissors className="w-5 h-5 text-[#8B5CF6]" />;
      case 'Sliders':
        return <Sliders className="w-5 h-5 text-[#38BDF8]" />;
      case 'Layers':
        return <Layers className="w-5 h-5 text-[#A78BFA]" />;
      case 'Share2':
        return <Share2 className="w-5 h-5 text-emerald-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#8B5CF6]" />;
    }
  };

  return (
    <section id="skills" className="py-24 bg-[#10121A] relative border-t border-[#252839]/60">
      
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#8B5CF6]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151824] border border-[#252839] text-[#8B5CF6] text-xs font-mono uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Software & Technical Expertise
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            POWERED BY CREATIVITY. BUILT WITH THE RIGHT TOOLS.
          </h2>
          <p className="mt-4 text-[#A1A1AA] text-base sm:text-lg">
            Mastery of industry-standard non-linear editing software, motion graphics engines, and modern AI video tools.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] mx-auto mt-4 rounded-full" />
        </div>

        {/* 4 Software Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {softwareTools.map((tool, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#151824] border border-[#252839] hover:border-[#8B5CF6]/50 transition-all duration-300 hover:-translate-y-1 glow-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#10121A] border border-[#252839] flex items-center justify-center">
                    {getSoftwareIcon(tool.iconName, tool.color)}
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#10121A] border border-[#252839] text-[#38BDF8]">
                    {tool.tag}
                  </span>
                </div>

                <h3 className="font-heading text-lg font-bold text-white mb-1">
                  {tool.name}
                </h3>
                <span className="text-xs font-mono text-[#8B5CF6] block mb-3">
                  {tool.role}
                </span>

                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  {tool.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-[#252839]/60 flex items-center justify-between text-[11px] font-mono text-[#A1A1AA]">
                <span>Category</span>
                <span className="text-slate-300 font-semibold">{tool.category}</span>
              </div>
            </div>
          ))}
        </div>

        {/* 4 Skills Categories Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-[#08090D] border border-[#252839] hover:border-[#38BDF8]/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-[#151824] border border-[#252839]">
                    {getCategoryIcon(category.icon)}
                  </div>
                  <h4 className="font-heading text-sm font-bold tracking-wider text-white">
                    {category.title}
                  </h4>
                </div>

                <p className="text-xs text-[#A1A1AA] leading-relaxed mb-5">
                  {category.description}
                </p>

                <div className="space-y-2">
                  {category.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-2 text-xs text-slate-200">
                      <Check className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

interface SkillsProps {}
