import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  Sparkles, 
  ExternalLink 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { profileData } from '../data/profile';
import { soundFx } from '../utils/sound';

interface ContactProps {
  preselectedService?: string;
}

export const Contact: React.FC<ContactProps> = ({ preselectedService = '' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'YouTube Video Editing',
    budgetRange: '$500 - $1,500',
    details: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, projectType: preselectedService }));
    }
  }, [preselectedService]);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Full name is required';
    if (!formData.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Please provide a valid email address';
    }
    if (!formData.details.trim()) {
      errs.details = 'Please describe your project or footage details';
    } else if (formData.details.trim().length < 10) {
      errs.details = 'Please provide at least a few words describing your project';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundFx.playClick();

    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate reliable dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      soundFx.playWhoosh();

      // Confetti celebration
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#8B5CF6', '#38BDF8', '#FFFFFF']
        });
      } catch {
        // Ignore if confetti not supported
      }
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-[#10121A] relative border-t border-[#252839]/60">
      
      {/* Background Lighting */}
      <div className="absolute top-1/4 left-10 w-[500px] h-[500px] bg-[#8B5CF6]/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-[#38BDF8]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151824] border border-[#252839] text-[#38BDF8] text-xs font-mono uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Start A Conversation
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            LET'S CREATE SOMETHING GREAT.
          </h2>
          <p className="mt-4 text-[#A1A1AA] text-base sm:text-lg">
            Have an idea, a project, or raw footage waiting to become something amazing? I'd love to hear about it. Let's discuss your vision and bring it to life.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Direct Contact Details & Freelance Platforms (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="font-heading text-2xl font-bold text-white mb-4">
                Direct Contact Channels
              </h3>

              {/* Email Card */}
              <a
                href={`mailto:${profileData.email}`}
                onClick={() => soundFx.playClick()}
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#151824] border border-[#252839] hover:border-[#8B5CF6]/50 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#10121A] border border-[#252839] flex items-center justify-center text-[#8B5CF6] group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase text-[#A1A1AA] block">
                    Direct Email
                  </span>
                  <span className="text-sm font-semibold text-white group-hover:text-[#38BDF8] transition-colors">
                    {profileData.email}
                  </span>
                </div>
              </a>

              {/* WhatsApp Card */}
              <a
                href={profileData.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundFx.playClick()}
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#151824] border border-[#252839] hover:border-emerald-500/50 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#10121A] border border-[#252839] flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase text-[#A1A1AA] block">
                    WhatsApp (Fast Response)
                  </span>
                  <span className="text-sm font-semibold text-white group-hover:text-emerald-400 transition-colors">
                    {profileData.whatsapp}
                  </span>
                </div>
              </a>

              {/* Location Card */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#151824] border border-[#252839]">
                <div className="w-12 h-12 rounded-xl bg-[#10121A] border border-[#252839] flex items-center justify-center text-[#38BDF8]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase text-[#A1A1AA] block">
                    Current Location
                  </span>
                  <span className="text-sm font-semibold text-white">
                    {profileData.location}
                  </span>
                  <span className="text-xs text-[#A1A1AA] block">
                    Working with clients worldwide
                  </span>
                </div>
              </div>

              {/* Freelance & Social Badges */}
              <div className="pt-4">
                <span className="text-xs font-mono uppercase tracking-wider text-[#A1A1AA] block mb-3">
                  Marketplace Profiles & Socials:
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { name: 'Fiverr Profile', url: profileData.fiverrUrl, tag: 'Fiverr Pro' },
                    { name: 'Upwork Profile', url: profileData.upworkUrl, tag: 'Top Rated' },
                    { name: 'LinkedIn', url: profileData.linkedinUrl, tag: 'Professional' },
                    { name: 'Instagram', url: profileData.instagramUrl, tag: '@towfik_ahmmed' }
                  ].map((item, i) => (
                    <a
                      key={i}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => soundFx.playClick()}
                      className="p-3 rounded-xl bg-[#10121A] border border-[#252839] hover:border-[#8B5CF6]/40 flex items-center justify-between text-xs text-slate-300 hover:text-white transition-all group"
                    >
                      <span>{item.name}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#A1A1AA] group-hover:text-[#38BDF8]" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 rounded-xl bg-[#08090D] border border-[#252839] text-xs text-[#A1A1AA]">
              💡 <span className="text-white font-medium">Have raw files ready?</span> You can upload them to Google Drive, Dropbox, or WeTransfer and share the link in the message below.
            </div>
          </div>

          {/* Project Inquiry Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-[#151824] border border-[#252839] shadow-2xl relative glow-card">
              
              {submitted ? (
                <div className="py-12 text-center animate-fade-in space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-white">
                    Thank You, {formData.name}!
                  </h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    Your inquiry has been received. Towfik will review your project requirements and respond within 2-4 hours at <strong className="text-white">{formData.email}</strong>.
                  </p>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          projectType: 'YouTube Video Editing',
                          budgetRange: '$500 - $1,500',
                          details: ''
                        });
                      }}
                      className="px-6 py-2.5 rounded-xl bg-[#10121A] border border-[#252839] hover:border-[#8B5CF6] text-xs font-semibold text-white uppercase tracking-wider transition-all cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-2">
                        Full Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: '' });
                        }}
                        placeholder="e.g. Alex Miller"
                        className={`w-full px-4 py-3 rounded-xl bg-[#10121A] border text-white text-sm placeholder-[#A1A1AA]/50 focus:outline-none transition-all ${
                          errors.name
                            ? 'border-red-500 focus:border-red-400'
                            : 'border-[#252839] focus:border-[#8B5CF6]'
                        }`}
                      />
                      {errors.name && (
                        <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1 font-mono">
                          <AlertCircle className="w-3 h-3" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-2">
                        Email Address <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: '' });
                        }}
                        placeholder="e.g. alex@creatorstudio.com"
                        className={`w-full px-4 py-3 rounded-xl bg-[#10121A] border text-white text-sm placeholder-[#A1A1AA]/50 focus:outline-none transition-all ${
                          errors.email
                            ? 'border-red-500 focus:border-red-400'
                            : 'border-[#252839] focus:border-[#8B5CF6]'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1 font-mono">
                          <AlertCircle className="w-3 h-3" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Project Type & Budget Range Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-2">
                        Project Type
                      </label>
                      <select
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#10121A] border border-[#252839] text-white text-sm focus:outline-none focus:border-[#8B5CF6] transition-all cursor-pointer"
                      >
                        <option value="YouTube Video Editing">YouTube Video Editing</option>
                        <option value="Reels, Shorts & TikTok Editing">Reels, Shorts & TikTok Editing</option>
                        <option value="Cinematic Video Editing">Cinematic Video Editing</option>
                        <option value="Motion Graphics & Visual Effects">Motion Graphics & VFX</option>
                        <option value="Commercial & Promotional Videos">Commercial & Promo Videos</option>
                        <option value="Podcast & Talking-Head Editing">Podcast & Talking-Head</option>
                        <option value="Documentary & Storytelling">Documentary & Storytelling</option>
                        <option value="AI-Assisted Video Creation">AI Video Creation</option>
                        <option value="Custom Project Scope">Custom Project Scope</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-2">
                        Budget Range (USD)
                      </label>
                      <select
                        value={formData.budgetRange}
                        onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#10121A] border border-[#252839] text-white text-sm focus:outline-none focus:border-[#8B5CF6] transition-all cursor-pointer"
                      >
                        <option value="Under $200">Under $200 (Single Short/Reel)</option>
                        <option value="$200 - $500">$200 - $500 (Standard Video)</option>
                        <option value="$500 - $1,500">$500 - $1,500 (Multi-Video / Cinematic)</option>
                        <option value="$1,500 - $3,000+">$1,500 - $3,000+ (Monthly Retainer / Agency)</option>
                        <option value="Flexible / Let's Discuss">Flexible / Let's Discuss</option>
                      </select>
                    </div>
                  </div>

                  {/* Project Details Textarea */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-2">
                      Project Details & Footage Overview <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      rows={5}
                      value={formData.details}
                      onChange={(e) => {
                        setFormData({ ...formData, details: e.target.value });
                        if (errors.details) setErrors({ ...errors, details: '' });
                      }}
                      placeholder="Tell me about your footage, duration, target deadline, visual style references, or cloud storage links..."
                      className={`w-full px-4 py-3 rounded-xl bg-[#10121A] border text-white text-sm placeholder-[#A1A1AA]/50 focus:outline-none transition-all ${
                        errors.details
                          ? 'border-red-500 focus:border-red-400'
                          : 'border-[#252839] focus:border-[#8B5CF6]'
                      }`}
                    />
                    {errors.details && (
                      <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1 font-mono">
                        <AlertCircle className="w-3 h-3" />
                        {errors.details}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] text-white font-heading font-bold text-sm uppercase tracking-wider shadow-xl shadow-[#8B5CF6]/30 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>PROCESSING INQUIRY...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>SEND PROJECT INQUIRY</span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-between text-[11px] text-[#A1A1AA] font-mono">
                    <span>🔒 Privacy Guaranteed</span>
                    <span>⚡ Quick Direct Reply</span>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
