import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Skills } from './components/Skills';
import { Workflow } from './components/Workflow';
import { WhyChooseMe } from './components/WhyChooseMe';
import { Testimonials } from './components/Testimonials';
import { FinalCTA } from './components/FinalCTA';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [preselectedService, setPreselectedService] = useState<string>('');

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToPortfolio = () => {
    const el = document.getElementById('portfolio');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    scrollToContact();
  };

  const handleInquireProject = (projectTitle: string) => {
    setPreselectedService(`Inquiry: ${projectTitle}`);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#08090D] text-white selection:bg-[#8B5CF6]/30 selection:text-[#38BDF8]">
      {/* 01. Sticky Modern Navigation */}
      <Navbar onWorkTogetherClick={scrollToContact} />

      {/* 02. Cinematic Hero Section with Towfik's Portrait */}
      <Hero 
        onViewWorkClick={scrollToPortfolio}
        onHireMeClick={scrollToContact}
      />

      {/* 03. About Me */}
      <About onContactClick={scrollToContact} />

      {/* 04. Professional Services */}
      <Services onSelectService={handleSelectService} />

      {/* 05. Featured Portfolio & Video Modal Showcase */}
      <Portfolio onInquireProject={handleInquireProject} />

      {/* 06. Software & Technical Expertise */}
      <Skills />

      {/* 07. My Creative Workflow */}
      <Workflow />

      {/* 08. Why Work With Me */}
      <WhyChooseMe />

      {/* 09. Testimonials */}
      <Testimonials />

      {/* 10. Dramatic Final Call To Action */}
      <FinalCTA onStartProjectClick={scrollToContact} />

      {/* 11. Interactive Contact Section */}
      <Contact preselectedService={preselectedService} />

      {/* 12. Premium Footer */}
      <Footer />
    </div>
  );
};

export default App;
