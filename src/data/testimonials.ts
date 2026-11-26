export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  projectCategory: string;
  feedback: string;
  rating: number;
  avatar: string;
  platform: 'Direct Client' | 'Upwork Client' | 'Fiverr Client';
}

export const testimonialsData: TestimonialItem[] = [
  {
    id: "testimonial-1",
    name: "Marcus Vance",
    role: "Tech YouTuber & Content Creator",
    projectCategory: "YouTube Video Editing",
    feedback: "Towfik took our raw footage and turned it into one of our highest-performing YouTube videos this quarter. His pacing, sound design, and kinetic graphics kept our audience retention at an all-time high.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    platform: "Direct Client"
  },
  {
    id: "testimonial-2",
    name: "Elena Rostova",
    role: "Creative Director, Lumina Media",
    projectCategory: "Cinematic Travel Film",
    feedback: "Exceptional attention to color grading and audio atmosphere. Towfik understands that editing is about feeling, not just cutting clips. Delivery was on schedule and communication was flawless.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
    platform: "Upwork Client"
  },
  {
    id: "testimonial-3",
    name: "David Chen",
    role: "Founder & Podcast Host",
    projectCategory: "Multi-Cam Podcast & Shorts",
    feedback: "Working with Towfik made our podcast workflow effortless. Not only did he deliver pristine multi-camera episodes, but the vertical shorts he extracted garnered thousands of views across TikTok and Reels.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    platform: "Fiverr Client"
  },
  {
    id: "testimonial-4",
    name: "Sarah Jenkins",
    role: "Brand Marketing Lead, Kinesis Apparel",
    projectCategory: "Commercial Promotional Ad",
    feedback: "Towfik produced an ad that immediately elevated our brand image. His sense of rhythm and modern sound transitions made the commercial feel like a premier studio production.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    platform: "Direct Client"
  }
];
