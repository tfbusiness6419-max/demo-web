import React, { useState, useEffect } from 'react';
import { Menu, X, Volume2, VolumeX, ArrowRight, Play } from 'lucide-react';
import { profileData } from '../data/profile';
import { soundFx } from '../utils/sound';

interface NavbarProps {
  onWorkTogetherClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onWorkTogetherClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Skills', href: '#skills' },
    { name: 'Workflow', href: '#workflow' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['home', 'about', 'services', 'portfolio', 'skills', 'workflow', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    const nextState = !soundEnabled;
    setSoundEnabled(nextState);
    soundFx.enabled = nextState;
    if (nextState) soundFx.playClick();
  };

  const handleNavClick = (href: string) => {
    soundFx.playClick();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'glass-nav py-3.5 shadow-2xl shadow-black/80'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Wordmark Logo */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#home');
              }}
              className="group flex items-center gap-2.5 focus:outline-none"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#38BDF8] flex items-center justify-center p-[1px] shadow-lg shadow-[#8B5CF6]/20 group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-[#08090D] rounded-[7px] flex items-center justify-center">
                  <Play className="w-3.5 h-3.5 text-[#38BDF8] fill-[#38BDF8] ml-0.5" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold tracking-wider text-base sm:text-lg text-white group-hover:text-[#38BDF8] transition-colors">
                  TOWFIK AHMMED
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#A1A1AA] -mt-1 font-mono">
                  Visual Storyteller
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 bg-[#10121A]/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#252839]/80">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`relative px-4 py-2 text-xs font-medium tracking-wide uppercase transition-colors rounded-full ${
                      isActive
                        ? 'text-white font-semibold'
                        : 'text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <span className="absolute inset-0 bg-gradient-to-r from-[#8B5CF6]/20 to-[#38BDF8]/20 border border-[#8B5CF6]/40 rounded-full -z-10 animate-fade-in" />
                    )}
                    {link.name}
                  </a>
                );
              })}
            </nav>

            {/* Actions: Sound Toggle + CTA (Desktop) */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                type="button"
                onClick={toggleSound}
                className="p-2.5 rounded-full text-[#A1A1AA] hover:text-white hover:bg-[#151824] border border-[#252839] transition-all"
                title={soundEnabled ? 'Disable sound fx' : 'Enable sound fx'}
                aria-label="Toggle Sound Effects"
              >
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-[#38BDF8]" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  soundFx.playWhoosh();
                  onWorkTogetherClick();
                }}
                className="relative group overflow-hidden px-5 py-2.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] text-white text-xs font-semibold uppercase tracking-wider shadow-lg shadow-[#8B5CF6]/25 hover:shadow-[#38BDF8]/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2"
              >
                <span className="relative z-10 flex items-center gap-1.5">
                  LET'S WORK TOGETHER
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
                <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              </button>
            </div>

            {/* Mobile / Tablet Menu Button (Visible on screens < 1024px) */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={toggleSound}
                className="p-2 rounded-lg text-[#A1A1AA] hover:text-white bg-[#151824] border border-[#252839]"
                aria-label="Toggle Sound Effects"
              >
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-[#38BDF8]" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-xl bg-[#151824] border border-[#252839] text-[#A1A1AA] hover:text-white focus:outline-none cursor-pointer"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed top-20 right-4 left-4 p-6 bg-[#10121A] border border-[#252839] rounded-2xl shadow-2xl flex flex-col gap-4 max-h-[85vh] overflow-y-auto">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`px-4 py-3 rounded-xl text-sm font-medium tracking-wide uppercase transition-all flex items-center justify-between ${
                      isActive
                        ? 'bg-gradient-to-r from-[#8B5CF6]/20 to-[#38BDF8]/10 text-white border border-[#8B5CF6]/30 font-semibold'
                        : 'text-[#A1A1AA] hover:bg-[#151824] hover:text-white'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="pt-2 border-t border-[#252839] flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  soundFx.playWhoosh();
                  onWorkTogetherClick();
                }}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#8B5CF6]/30"
              >
                LET'S WORK TOGETHER
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-center text-xs text-[#A1A1AA]">
                {profileData.displayLocation}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
