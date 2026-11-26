export interface SoftwareTool {
  name: string;
  role: string;
  description: string;
  category: string;
  color: string;
  iconName: string;
  tag: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: string[];
  icon: string;
}

export const softwareTools: SoftwareTool[] = [
  {
    name: "Adobe Premiere Pro",
    role: "Industry Standard NLE",
    description: "Professional video editing, timeline management, narrative pacing, multi-track audio mastering, and broadcast delivery.",
    category: "Primary Editor",
    color: "#9999FF",
    iconName: "Film",
    tag: "Core Toolkit"
  },
  {
    name: "Adobe After Effects",
    role: "VFX & Motion Graphics",
    description: "Complex motion design, kinetic animated typography, camera tracking, visual effects, and cinematic titles.",
    category: "Visual Effects",
    color: "#CF9FFF",
    iconName: "Sparkles",
    tag: "Motion & FX"
  },
  {
    name: "CapCut",
    role: "Short-Form Social Specialist",
    description: "High-retention short-form video editing, automated & styled kinetic subtitles, trendy speed ramping, and social pacing.",
    category: "Social Content",
    color: "#00F2FE",
    iconName: "Smartphone",
    tag: "Reels & TikTok"
  },
  {
    name: "Google Flow",
    role: "AI Creative Video Suite",
    description: "AI-assisted creative video generation, frame interpolation, exploratory concept visualization, and generative visual post-production.",
    category: "AI Innovation",
    color: "#4285F4",
    iconName: "Cpu",
    tag: "Next-Gen AI"
  }
];

export const skillCategories: SkillCategory[] = [
  {
    title: "VIDEO EDITING",
    description: "The core foundation of pacing, emotional tension, and visual storytelling.",
    icon: "Scissors",
    skills: [
      "Precision Video Cutting",
      "Narrative & Storytelling Arc",
      "Emotional Pacing & Timing",
      "Seamless Match Transitions",
      "Multi-Track Timeline Architecture"
    ]
  },
  {
    title: "POST PRODUCTION",
    description: "Elevating raw capture into broadcast-grade visual and auditory fidelity.",
    icon: "Sliders",
    skills: [
      "Technical Color Correction",
      "Cinematic Film Look Color Grading",
      "Multi-Track Sound Design & Foley",
      "Dialogue Audio Enhancement & Denoise",
      "Loudness Normalization (LUFS)"
    ]
  },
  {
    title: "MOTION & GRAPHICS",
    description: "Visual flair and brand-aligned kinetic design that holds viewer attention.",
    icon: "Layers",
    skills: [
      "Kinetic Motion Graphics",
      "Custom Animated Titles & Lower Thirds",
      "Visual Effects (VFX) Integration",
      "Dynamic Text Animation",
      "Branded Transition Stingers"
    ]
  },
  {
    title: "SOCIAL CONTENT",
    description: "Engineered specifically for algorithmic reach and viewer retention on modern feeds.",
    icon: "Share2",
    skills: [
      "High-Retention Short-Form Editing",
      "Animated Kinetic Captions",
      "Multi-Platform Formatting (9:16, 1:1, 16:9)",
      "Instant 2-Second Hook Crafting",
      "Audience Engagement Optimization"
    ]
  }
];
