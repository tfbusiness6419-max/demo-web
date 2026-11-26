export interface ProfileData {
  name: string;
  professionalTitle: string;
  tagline: string;
  location: string;
  displayLocation: string;
  availability: string;
  isAvailable: boolean;
  avatarUrl: string;
  email: string;
  whatsapp: string;
  whatsappUrl: string;
  fiverrUrl: string;
  upworkUrl: string;
  linkedinUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  bio: {
    hero: string;
    aboutHeadline: string;
    aboutParagraphs: string[];
    philosophy: string;
    values: string[];
  };
  stats: {
    label: string;
    value: string;
  }[];
}

export const profileData: ProfileData = {
  name: "Towfik Ahmmed",
  professionalTitle: "Professional Video Editor & Visual Storyteller",
  tagline: "Every Frame Tells a Story. Every Edit Makes It Powerful.",
  location: "Naogaon Sadar, Bangladesh",
  displayLocation: "Based in Bangladesh | Working Worldwide",
  availability: "AVAILABLE FOR PROJECTS",
  isAvailable: true,
  avatarUrl: "/assets/images/towfik-ahmmed.jpg",
  email: "mdtowfikahmmed@gmail.com",
  whatsapp: "+880 1303-686239",
  whatsappUrl: "https://wa.me/8801303686239?text=Hi%20Towfik,%20I%20am%20interested%20in%20discussing%20a%20video%20editing%20project.",
  fiverrUrl: "https://www.fiverr.com",
  upworkUrl: "https://www.upwork.com",
  linkedinUrl: "https://www.linkedin.com",
  instagramUrl: "https://www.instagram.com",
  youtubeUrl: "https://www.youtube.com",
  bio: {
    hero: "I'm a professional video editor transforming raw footage into engaging, cinematic, and professional visual experiences that capture attention and bring ideas to life.",
    aboutHeadline: "THE EDITOR BEHIND THE FRAME.",
    aboutParagraphs: [
      "I'm Towfik Ahmmed, a professional video editor passionate about transforming raw footage into compelling visual stories.",
      "I believe great video editing is more than simply cutting clips together. It's about storytelling, rhythm, emotion, sound, and visual consistency.",
      "From engaging social media videos and YouTube content to cinematic visuals, promotional videos, and creative storytelling, I focus on producing polished videos that connect with audiences and communicate ideas effectively.",
      "My goal is simple: to turn your ideas into videos worth watching."
    ],
    philosophy: "Every cut should advance the narrative, preserve viewer immersion, and elevate emotional impact through precise rhythm and intentional sound design.",
    values: [
      "Story-First Philosophy",
      "Pacing & Emotional Rhythm",
      "Surgical Audio & Sound Design",
      "Pixel-Perfect Color Grading",
      "Direct & Transparent Communication",
      "International Delivery Standards"
    ]
  },
  stats: [
    { label: "Target Market", value: "Worldwide" },
    { label: "Editing Standard", value: "4K UHD Master" },
    { label: "Turnaround", value: "Flexible & Fast" },
    { label: "Client Satisfaction", value: "100% Dedicated" }
  ]
};
