/**
 * Portfolio Content Configuration
 * ---------------------------------------------------------------------------
 * Replace placeholder images, bio details, and social links below when ready.
 * Local files placed in `public/images/...` can be referenced as `/images/...`.
 */

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface AboutHighlight {
  id: string;
  title: string;
  description: string;
  tag: string;
}

export interface InterestCardData {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  tag: string;
}

export interface SkillItem {
  id: string;
  name: string;
  domain: string;
  focusLabel: string;
  summary: string;
  segments: number; // Visual rhythm only — intentionally not a percentage
}

export type GalleryCategory = 'Photography' | 'Videography' | 'Creative Moments';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  meta: string;
  location: string;
  imageUrl: string;
  aspectClass: string;
  width: number;
  height: number;
  isPlaceholderNote: string;
}

export interface EducationMilestone {
  id: string;
  institution: string;
  course: string;
  year: string;
  location: string;
  status: string;
  highlights: string[];
}

export interface SocialLink {
  id: 'instagram' | 'github' | 'linkedin' | 'email';
  label: string;
  handle: string;
  href: string;
  description: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'interests', label: 'Interests', href: '#interests' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const PROFILE_INFO = {
  name: 'Sriharan',
  heroHeading: "HEY, I'M SRIHARAN.",
  subtitle: 'Cybersecurity Student | Photographer | Videographer',
  description: 'Curious mind. Creative vision. Always exploring something new.',
  location: 'Coimbatore, Tamil Nadu',
  institution: 'KPR Institute of Engineering and Technology',
  // Replace with your own portrait stored in `public/images/profile.jpg`
  profileImageUrl:
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=85',
  profileImageAlt:
    'Portrait photograph placeholder for Sriharan — replace with personal portrait',
  email: 'sriharan.contact@example.com',
};

export const ABOUT_COPY = {
  heading: 'A LITTLE ABOUT ME',
  description:
    "I'm Sriharan, a first-year Cybersecurity student at KPR Institute of Engineering and Technology. I'm passionate about photography, videography, and exploring new things. I love learning new technologies, discovering creative ideas, and capturing beautiful moments.",
};

export const ABOUT_HIGHLIGHTS: AboutHighlight[] = [
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    description: 'Exploring digital security and technology.',
    tag: '01 / Security & Systems',
  },
  {
    id: 'photography',
    title: 'Photography',
    description: 'Capturing moments and perspectives.',
    tag: '02 / Still Frames',
  },
  {
    id: 'videography',
    title: 'Videography',
    description: 'Turning moments into visual stories.',
    tag: '03 / Motion & Story',
  },
];

export const INTEREST_CARDS: InterestCardData[] = [
  {
    id: 'interest-photography',
    number: '01',
    title: 'Photography',
    subtitle: 'Light, Geometry & Human Perspective',
    description:
      'Framing quiet architecture, street compositions, and natural light with intentional minimalism and tonal balance.',
    imageUrl:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Minimalist camera lens capturing natural ambient light',
    tag: 'Visual Craft',
  },
  {
    id: 'interest-videography',
    number: '02',
    title: 'Videography',
    subtitle: 'Pacing, Sound & Visual Storytelling',
    description:
      'Translating everyday motion into cinematic sequences through thoughtful framing, colour grading, and atmospheric rhythm.',
    imageUrl:
      'https://images.unsplash.com/photo-1579567761406-4684ee0c75b6?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Cinematic filmmaking camera rig in dramatic studio lighting',
    tag: 'Motion Pictures',
  },
  {
    id: 'interest-exploring',
    number: '03',
    title: 'Exploring New Things',
    subtitle: 'Security Labs, Code & Creative Tech',
    description:
      'Diving into Linux environments, network architectures, Python automation, and emerging tools driven by relentless curiosity.',
    imageUrl:
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Abstract modern technology and cybersecurity architecture visualization',
    tag: 'Continuous Discovery',
  },
];

export const SKILLS_LIST: SkillItem[] = [
  {
    id: 'python',
    name: 'Python Programming',
    domain: 'Engineering & Scripting',
    focusLabel: 'Active Practice',
    summary: 'Writing clean scripts, automation helpers, and foundational problem-solving logic.',
    segments: 5,
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity Fundamentals',
    domain: 'Digital Defense',
    focusLabel: 'Core Track',
    summary: 'Exploring threat landscapes, security principles, and safe systems thinking.',
    segments: 5,
  },
  {
    id: 'networking',
    name: 'Networking',
    domain: 'Infrastructure',
    focusLabel: 'Foundational Study',
    summary: 'Understanding TCP/IP layers, packet flow, routing concepts, and protocols.',
    segments: 4,
  },
  {
    id: 'linux',
    name: 'Linux Fundamentals',
    domain: 'Operating Systems',
    focusLabel: 'Daily Environment',
    summary: 'Shell navigation, permissions, process inspection, and command-line workflows.',
    segments: 4,
  },
  {
    id: 'photography-skill',
    name: 'Photography',
    domain: 'Visual Arts',
    focusLabel: 'Creative Craft',
    summary: 'Composition, natural lighting, monochrome contrast, and editorial framing.',
    segments: 5,
  },
  {
    id: 'video-editing',
    name: 'Video Editing',
    domain: 'Post-Production',
    focusLabel: 'Visual Storytelling',
    summary: 'Narrative pacing, clean cuts, sound layering, and subtle colour grading.',
    segments: 4,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Monochrome Geometry',
    category: 'Photography',
    caption: 'Architectural lines catching morning contrast across minimalist concrete surfaces.',
    meta: '35mm · f/2.8 · ISO 200',
    location: 'Coimbatore (Sample Frame)',
    imageUrl:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=85',
    aspectClass: 'aspect-[4/5]',
    width: 1000,
    height: 1250,
    isPlaceholderNote: 'Replace with your own architectural or street photograph.',
  },
  {
    id: 'gal-2',
    title: 'Golden Hour Motion',
    category: 'Videography',
    caption: 'A frame study in kinetic camera movement, warm atmospheric haze, and depth.',
    meta: '24fps · 1/50s · Cinema Profile',
    location: 'Outdoor Reel (Sample Frame)',
    imageUrl:
      'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1000&q=85',
    aspectClass: 'aspect-[16/11]',
    width: 1000,
    height: 688,
    isPlaceholderNote: 'Replace with a still from your videography reel.',
  },
  {
    id: 'gal-3',
    title: 'Quiet Horizon',
    category: 'Creative Moments',
    caption: 'Minimalist landscape exploring scale, silence, and silver-blue twilight tones.',
    meta: '50mm · f/4.0 · ISO 100',
    location: 'Western Ghats (Sample Frame)',
    imageUrl:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=85',
    aspectClass: 'aspect-[3/4]',
    width: 1000,
    height: 1333,
    isPlaceholderNote: 'Replace with your own travel or nature capture.',
  },
  {
    id: 'gal-4',
    title: 'Street Light & Shadow',
    category: 'Photography',
    caption: 'Candid geometry emerging where sharp afternoon sun cuts across quiet alleys.',
    meta: '28mm · f/2.0 · ISO 400',
    location: 'City Study (Sample Frame)',
    imageUrl:
      'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1000&q=85',
    aspectClass: 'aspect-[4/3]',
    width: 1000,
    height: 750,
    isPlaceholderNote: 'Replace with your own street photography.',
  },
  {
    id: 'gal-5',
    title: 'Behind the Lens',
    category: 'Videography',
    caption: 'Framing an evening sequence — balancing natural ambient light and crisp focus pulls.',
    meta: '24fps · 50mm Prime · Log',
    location: 'Production Set (Sample Frame)',
    imageUrl:
      'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1000&q=85',
    aspectClass: 'aspect-[4/5]',
    width: 1000,
    height: 1250,
    isPlaceholderNote: 'Replace with a behind-the-scenes or video frame.',
  },
  {
    id: 'gal-6',
    title: 'Curiosity in Focus',
    category: 'Creative Moments',
    caption: 'Late-night creative flow between terminal sessions, storyboards, and visual experiments.',
    meta: '35mm · f/1.8 · ISO 800',
    location: 'Studio Desk (Sample Frame)',
    imageUrl:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85',
    aspectClass: 'aspect-[16/10]',
    width: 1000,
    height: 625,
    isPlaceholderNote: 'Replace with your own workspace or creative moment.',
  },
];

export const EDUCATION_TIMELINE: EducationMilestone[] = [
  {
    id: 'kpriet',
    institution: 'KPR Institute of Engineering and Technology',
    course: 'B.E. Cybersecurity',
    year: 'First Year',
    location: 'Coimbatore, Tamil Nadu.',
    status: 'Current Chapter',
    highlights: [
      'Building strong foundations in programming, networking, and Linux systems.',
      'Exploring core cybersecurity principles alongside hands-on technical curiosity.',
      'Blending engineering discipline with creative photography and visual storytelling.',
    ],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@sriharan.visuals',
    href: 'https://instagram.com/your-handle',
    description: 'Photography frames, reels & daily visual stories',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/sriharan',
    href: 'https://github.com/your-username',
    description: 'Python scripts, cybersecurity labs & experiments',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/sriharan',
    href: 'https://linkedin.com/in/your-profile',
    description: 'Academic journey, milestones & connections',
  },
  {
    id: 'email',
    label: 'Email',
    handle: PROFILE_INFO.email,
    href: `mailto:${PROFILE_INFO.email}`,
    description: 'Collaborations, creative shoots & conversations',
  },
];
