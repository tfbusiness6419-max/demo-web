import React, { useState } from 'react';
import { 
  Quote, 
  Star, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  MessageSquare 
} from 'lucide-react';
import { testimonialsData } from '../data/testimonials';
import { soundFx } from '../utils/sound';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    soundFx.playClick();
    setCurrentIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    soundFx.playClick();
    setCurrentIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  const current = testimonialsData[currentIndex];

  return (
    <section className="py-24 bg-[#08090D] relative border-t border-[#252839]/60 overflow-hidden">
      
      {/* Background Lighting */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-[500px] h-[350px] bg-[#38BDF8]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151824] border border-[#252839] text-[#38BDF8] text-xs font-mono uppercase tracking-wider mb-4">
            <MessageSquare className="w-3.5 h-3.5" />
            Client Impressions
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            WORDS FROM CLIENTS.
          </h2>
          <p className="mt-4 text-[#A1A1AA] text-base sm:text-lg">
            Feedback from YouTube creators, marketing teams, and international founders.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] mx-auto mt-4 rounded-full" />
        </div>

        {/* Carousel Presentation */}
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-3xl bg-[#10121A] border border-[#252839] p-8 sm:p-12 shadow-2xl glow-card">
            
            {/* Top Row: Quote Icon + Platform Badge */}
            <div className="flex items-center justify-between mb-8">
              <div className="w-12 h-12 rounded-xl bg-[#151824] border border-[#252839] flex items-center justify-center text-[#8B5CF6]">
                <Quote className="w-6 h-6" />
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#151824] border border-[#252839] text-[#38BDF8] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  {current.platform}
                </span>
                <span className="text-[11px] font-mono text-[#A1A1AA] bg-[#08090D] px-2 py-1 rounded-md">
                  {currentIndex + 1} / {testimonialsData.length}
                </span>
              </div>
            </div>

            {/* Stars Rating */}
            <div className="flex items-center gap-1 mb-6">
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
              <span className="text-xs font-mono text-amber-400 ml-2 font-bold">5.0 / 5.0</span>
            </div>

            {/* Testimonial Quote */}
            <blockquote className="text-lg sm:text-2xl text-slate-100 font-heading leading-relaxed mb-8">
              "{current.feedback}"
            </blockquote>

            {/* Client Bio & Project Category */}
            <div className="pt-6 border-t border-[#252839] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#8B5CF6]/50 shadow-md"
                  loading="lazy"
                />
                <div>
                  <h4 className="font-heading font-bold text-white text-base">
                    {current.name}
                  </h4>
                  <p className="text-xs text-[#A1A1AA]">
                    {current.role}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] font-mono uppercase text-[#A1A1AA] block">
                  Project Delivered:
                </span>
                <span className="text-xs font-semibold text-[#38BDF8]">
                  {current.projectCategory}
                </span>
              </div>
            </div>

            {/* Carousel Nav Arrows */}
            <div className="flex items-center justify-center gap-4 mt-8 pt-6 border-t border-[#252839]/60">
              <button
                type="button"
                onClick={prevSlide}
                className="p-3 rounded-full bg-[#151824] hover:bg-[#252839] border border-[#252839] text-[#A1A1AA] hover:text-white transition-all cursor-pointer"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Dots */}
              <div className="flex items-center gap-2">
                {testimonialsData.map((_, dotIdx) => (
                  <button
                    key={dotIdx}
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      setCurrentIndex(dotIdx);
                    }}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      currentIndex === dotIdx
                        ? 'w-8 bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8]'
                        : 'w-2 bg-[#252839] hover:bg-[#38BDF8]/40'
                    }`}
                    aria-label={`Jump to slide ${dotIdx + 1}`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={nextSlide}
                className="p-3 rounded-full bg-[#151824] hover:bg-[#252839] border border-[#252839] text-[#A1A1AA] hover:text-white transition-all cursor-pointer"
                aria-label="Next Testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
