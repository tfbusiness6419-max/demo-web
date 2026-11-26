export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  categorySlug: string;
  shortDesc: string;
  longDesc: string;
  duration: string;
  softwareUsed: string[];
  thumbnail: string;
  videoType: 'youtube' | 'vimeo' | 'mp4';
  videoUrl: string;
  aspectRatio: '16:9' | '9:16';
  featured?: boolean;
  clientType: string;
  keyHighlights: string[];
}

export const portfolioCategories = [
  { name: "All Projects", slug: "all" },
  { name: "YouTube Videos", slug: "youtube" },
  { name: "Social Media Reels", slug: "reels" },
  { name: "Cinematic Videos", slug: "cinematic" },
  { name: "Commercial Ads", slug: "commercial" },
  { name: "Motion Graphics", slug: "motion" },
  { name: "Podcast Videos", slug: "podcast" },
  { name: "AI Video Projects", slug: "ai" }
];

export const projectsData: ProjectItem[] = [
  {
    id: "cinematic-expedition-nordic",
    title: "Nordic Silence — Cinematic Travelogue",
    category: "Cinematic Videos",
    categorySlug: "cinematic",
    shortDesc: "A breathtaking visual journey across glacial landscapes featuring color grading, custom sound design, and pacing that highlights solitude.",
    longDesc: "Crafted from raw 10-bit Log footage filmed across Iceland and Norway. This project involved extensive primary and secondary color grading in Premiere Pro, sound layering of ambient glacial winds and orchestral swells, and match cuts that synchronize the environment's rhythm with the soundtrack.",
    duration: "03:45",
    softwareUsed: ["Adobe Premiere Pro", "Adobe After Effects"],
    thumbnail: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80",
    videoType: "youtube",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
    aspectRatio: "16:9",
    featured: true,
    clientType: "Documentary Filmmaker / Creator",
    keyHighlights: [
      "Custom Teal & Orange Nordic Log Color Grade",
      "Layered 7-track soundscape with natural foley",
      "Dynamic speed ramping & rhythmic cuts",
      "4K DCI master export for cinematic streaming"
    ]
  },
  {
    id: "youtube-tech-breakdown",
    title: "The Future of Spatial Computing — Tech Deep Dive",
    category: "YouTube Videos",
    categorySlug: "youtube",
    shortDesc: "High-retention tech analysis video with kinetic text, custom lower-thirds, sound effects, and B-roll integration.",
    longDesc: "Designed to keep YouTube viewers engaged past the critical 3-minute mark. Employs zoom punches, tactile sound design on every UI interaction, custom After Effects animated callouts, and multi-cam A/B roll switching to maintain high retention.",
    duration: "11:20",
    softwareUsed: ["Adobe Premiere Pro", "Adobe After Effects"],
    thumbnail: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80",
    videoType: "youtube",
    videoUrl: "https://www.youtube.com/embed/ysz5S6PUM-U?autoplay=1",
    aspectRatio: "16:9",
    clientType: "YouTube Tech Creator (500K+ Subs)",
    keyHighlights: [
      "Maintained 64% average view duration across 11 mins",
      "Custom holographic UI graphic overlays",
      "Rapid sound design cues and whoosh transitions",
      "Audience engagement markers and chapters"
    ]
  },
  {
    id: "reels-fitness-viral",
    title: "Relentless Discipline — High-Energy Social Reel",
    category: "Social Media Reels",
    categorySlug: "reels",
    shortDesc: "Punchy, fast-paced 9:16 vertical reel optimized for Instagram and TikTok with synchronized beats and kinetic captions.",
    longDesc: "An explosive short-form edit built for immediate viewer hook in the first 1.5 seconds. Uses motion-tracked animated captions, glitch transitions, beat drops, and vertical framing specifically optimized for Instagram Reels and TikTok discovery algorithms.",
    duration: "00:45",
    softwareUsed: ["CapCut", "Adobe Premiere Pro"],
    thumbnail: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80",
    videoType: "youtube",
    videoUrl: "https://www.youtube.com/embed/LXb3EKWsInQ?autoplay=1",
    aspectRatio: "9:16",
    clientType: "Fitness Influencer & Lifestyle Brand",
    keyHighlights: [
      "First 2-second visual hook with motion punch",
      "Bold word-by-word kinetic captions with color pop",
      "Sub-bass drops synced to lifting reps",
      "Seamless infinite loop ending"
    ]
  },
  {
    id: "commercial-aurora-watch",
    title: "Chronos Timepiece — Luxury Product Commercial",
    category: "Commercial Ads",
    categorySlug: "commercial",
    shortDesc: "Sleek, high-contrast commercial showcasing precision craftsmanship with lighting transitions and refined audio mastering.",
    longDesc: "A high-end 30-second commercial created for a boutique watch manufacturer. Focused on micro-details, macro lens movements, lens flare enhancements in After Effects, and deep ticking sound design that elevates the feeling of luxury.",
    duration: "00:30",
    softwareUsed: ["Adobe Premiere Pro", "Adobe After Effects"],
    thumbnail: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80",
    videoType: "youtube",
    videoUrl: "https://www.youtube.com/embed/jNQXAC9IVRw?autoplay=1",
    aspectRatio: "16:9",
    clientType: "Direct-to-Consumer Luxury Brand",
    keyHighlights: [
      "Macro shot speed-ramping with subtle motion blur",
      "Commercial loudness normalization (-14 LUFS)",
      "Vibrant specular lighting and particle enhancements",
      "Clear call-to-action title card animation"
    ]
  },
  {
    id: "motion-cyber-title-sequence",
    title: "Apex Media — 3D Kinetic Brand Reveal",
    category: "Motion Graphics",
    categorySlug: "motion",
    shortDesc: "Futuristic animated intro and lower thirds package featuring neon typography, geometric distortions, and particle dynamics.",
    longDesc: "A full broadcast graphics toolkit including animated intro sequence, custom transition stingers, animated social bugs, and lower-third graphic assets configured for rapid deployment across multi-episode channel productions.",
    duration: "00:20",
    softwareUsed: ["Adobe After Effects"],
    thumbnail: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=80",
    videoType: "youtube",
    videoUrl: "https://www.youtube.com/embed/L_LUpnjgPso?autoplay=1",
    aspectRatio: "16:9",
    clientType: "Digital Media Agency",
    keyHighlights: [
      "Modular After Effects template structure",
      "Cyberpunk aesthetic with chromatic aberration",
      "Snappy velocity curves and zero-lag motion",
      "Alpha channel ProRes 4444 delivery"
    ]
  },
  {
    id: "podcast-founders-dialogue",
    title: "The Architecture of Scale — Multi-Cam Podcast",
    category: "Podcast Videos",
    categorySlug: "podcast",
    shortDesc: "Polished multi-camera studio interview edit with dynamic angle switching, background noise cleanup, and key topic chapter markers.",
    longDesc: "Raw multi-camera 3-angle recording transformed into an engaging 45-minute episode. Included de-reverb and vocal EQ processing, intelligent speaker cuts, topic lower-thirds, and extraction of 4 viral vertical clips for social teasers.",
    duration: "45:10",
    softwareUsed: ["Adobe Premiere Pro"],
    thumbnail: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=1200&q=80",
    videoType: "youtube",
    videoUrl: "https://www.youtube.com/embed/kJQP7kiw5Fk?autoplay=1",
    aspectRatio: "16:9",
    clientType: "Venture Capital & Tech Podcast",
    keyHighlights: [
      "Multi-cam auto-aligned waveform synchronization",
      "Noise isolation and master dialogue leveling",
      "Engaging B-roll overlay during conceptual explanations",
      "Exported 4 high-traction shorts with animated text"
    ]
  },
  {
    id: "ai-synth-dreamscape",
    title: "Neural Odyssey — AI Assisted World Generation",
    category: "AI Video Projects",
    categorySlug: "ai",
    shortDesc: "Experimental visual piece merging Google Flow generative visuals with precision post-production, optical flow, and sound sculpting.",
    longDesc: "Explores the frontier of AI-assisted video workflows. Generative visual layers generated via Google Flow were composited, re-timed with optical flow interpolation in Premiere Pro, color balanced, and treated with grain textures to create a cohesive otherworldly aesthetic.",
    duration: "02:15",
    softwareUsed: ["Google Flow", "Adobe Premiere Pro", "Adobe After Effects"],
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    videoType: "youtube",
    videoUrl: "https://www.youtube.com/embed/fJ9rUzIMcZQ?autoplay=1",
    aspectRatio: "16:9",
    clientType: "Creative Studio / Art Collective",
    keyHighlights: [
      "Hybrid workflow combining Google Flow and After Effects",
      "Frame-by-frame artifact smoothing and enhancement",
      "Surreal soundscapes crafted with synthetic resonators",
      "Cinema widescreen 2.39:1 aspect framing"
    ]
  },
  {
    id: "reels-lifestyle-creator",
    title: "Tokyo In 60 Seconds — Street Food & Neon",
    category: "Social Media Reels",
    categorySlug: "reels",
    shortDesc: "Fast-paced culinary exploration video featuring sound design, whip pans, and punchy caption animations for TikTok.",
    longDesc: "Created for a travel content creator visiting Tokyo. Every sizzle, knife chop, and street ambience cue was reconstructed in audio post-production, resulting in high sensory engagement and viral shares across TikTok and YouTube Shorts.",
    duration: "01:00",
    softwareUsed: ["CapCut", "Adobe Premiere Pro"],
    thumbnail: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80",
    videoType: "youtube",
    videoUrl: "https://www.youtube.com/embed/oHg5SJYRHA0?autoplay=1",
    aspectRatio: "9:16",
    clientType: "Travel & Food Content Creator",
    keyHighlights: [
      "ASMR foley design on food preparation shots",
      "Seamless speed-ramped whip transitions",
      "Optimized for high repeat-play rate",
      "Bold neon typography matching Tokyo's aesthetic"
    ]
  }
];
