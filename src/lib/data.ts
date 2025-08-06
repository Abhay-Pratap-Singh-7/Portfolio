import type { LucideIcon } from 'lucide-react';
import { Code } from 'lucide-react';
import { FigmaIcon } from '@/components/icons/FigmaIcon';
import type { ComponentType } from 'react';

export const personalData = {
  name: 'Abhay Pratap Singh',
  title: 'Software Developer & Tech Enthusiast',
  bio: `A versatile developer with a strong foundation in C++ and Python, I bridge the gap between system-level programming and front-end development. My proficiency in HTML and CSS, combined with a design-oriented approach using tools like Figma, allows me to craft efficient and visually appealing user experiences. I am passionate about solving complex problems and building robust applications from the ground up.`,
  image: '/portfolio.png',
  imageHint: 'professional portrait',
  contact: {
    email: 'abhaypratapsingh2993@gmail.com',
    phone: '+1 234 567 890',
  },
  socials: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
  },
};

export const skills: { name: string; icon: ComponentType<{ className?: string }> }[] = [
  { name: 'C++', icon: Code },
  { name: 'C', icon: Code },
  { name: 'Python', icon: Code },
  { name: 'HTML', icon: Code },
  { name: 'CSS', icon: Code },
  { name: 'Figma', icon: FigmaIcon },
];

export interface Project {
  id: number;
  title: string;
  category: 'Web App' | 'UI/UX' | 'Mobile App';
  shortDescription: string;
  longDescription: string;
  technologies: string[];
  mainImage: string;
  mainImageHint: string;
  images: string[];
  imageHints: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export const projects: Project[] = [];
