export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  deliverables: string[];
  icon: string;
  badge?: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: "youtube-editing",
    number: "01",
    title: "YouTube Video Editing",
    shortDesc: "Transform raw footage into engaging YouTube videos with professional storytelling, dynamic cuts, smooth transitions, sound design, and polished pacing.",
    deliverables: [
      "Long-form editing",
      "Storytelling & narrative flow",
      "Smooth modern transitions",
      "Audio enhancement & cleanup",
      "Color correction & grading",
      "Engaging captions & lower-thirds"
    ],
    icon: "Youtube",
    badge: "High Retention"
  },
  {
    id: "reels-shorts-tiktok",
    number: "02",
    title: "Reels, Shorts & TikTok Editing",
    shortDesc: "Create attention-grabbing vertical content designed for modern social media audiences with viral hooks and energetic pacing.",
    deliverables: [
      "Instagram Reels & Threads",
      "YouTube Shorts optimization",
      "TikTok vertical videos",
      "Kinetic animated captions",
      "Dynamic cuts & punch-ins",
      "9:16 mobile-first formatting"
    ],
    icon: "Smartphone",
    badge: "Viral Pacing"
  },
  {
    id: "cinematic-editing",
    number: "03",
    title: "Cinematic Video Editing",
    shortDesc: "Turn ordinary footage into visually captivating cinematic experiences through professional editing, color grading, and sound design.",
    deliverables: [
      "Cinematic narrative editing",
      "Film look color grading (LUTs / Log)",
      "Multi-layered sound design & foley",
      "Visual storytelling rhythm",
      "Smooth cinematic transitions"
    ],
    icon: "Film",
    badge: "Award Grade"
  },
  {
    id: "motion-graphics",
    number: "04",
    title: "Motion Graphics & Visual Effects",
    shortDesc: "Enhance your videos with creative motion graphics, animated titles, visual effects, and professional motion elements.",
    deliverables: [
      "Custom animated titles",
      "Motion graphics & branding assets",
      "Kinetic text animation",
      "Visual effects (VFX) integration",
      "Creative custom transitions"
    ],
    icon: "Sparkles",
    badge: "Creative FX"
  },
  {
    id: "commercial-promo",
    number: "05",
    title: "Commercial & Promotional Videos",
    shortDesc: "Create compelling promotional videos that present brands, products, and businesses professionally to drive conversions.",
    deliverables: [
      "Product advertisements",
      "Brand promotions & launch films",
      "Business profile videos",
      "Corporate promotional content",
      "High-converting social media ads"
    ],
    icon: "TrendingUp",
    badge: "ROI Focused"
  },
  {
    id: "podcast-editing",
    number: "06",
    title: "Podcast & Talking-Head Editing",
    shortDesc: "Transform recorded conversations into clean, engaging, and professionally edited video content with multi-cam precision.",
    deliverables: [
      "Multi-camera podcast switching",
      "Speaker tracking & framing",
      "Audio cleanup & hiss reduction",
      "B-roll insertion & graphics",
      "Short highlight reels for social"
    ],
    icon: "Mic",
    badge: "Crystal Audio"
  },
  {
    id: "documentary-storytelling",
    number: "07",
    title: "Documentary & Storytelling",
    shortDesc: "Bring stories to life through meaningful sequences, thoughtful pacing, cinematic visuals, and emotional storytelling.",
    deliverables: [
      "Documentary narrative editing",
      "Emotional story arc construction",
      "Footage organization & tagging",
      "Atmospheric soundscapes",
      "Cinematic presentation & pacing"
    ],
    icon: "BookOpen",
    badge: "Deep Emotion"
  },
  {
    id: "ai-video-creation",
    number: "08",
    title: "AI-Assisted Video Creation",
    shortDesc: "Explore creative AI-assisted video workflows using Google Flow and professional post-production techniques to push visual boundaries.",
    deliverables: [
      "AI-assisted generative visuals",
      "Creative concept prototyping",
      "Visual experimentation & stylization",
      "AI video refinement & upscaling",
      "Professional post-production integration"
    ],
    icon: "Bot",
    badge: "Next Gen"
  }
];
